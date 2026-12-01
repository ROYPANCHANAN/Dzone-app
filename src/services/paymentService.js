import config from '../config'
import http from './api'

// ------------------------------------------------------------------
// Payment service. Razorpay-ready:
//  - Orders are created on the backend (never in the browser).
//  - Signatures are verified on the backend.
//  - Secret keys are never used here — only the PUBLIC key id.
// In mock mode (default) the flow is simulated so the app is usable
// without a backend / live Razorpay account.
// ------------------------------------------------------------------

export function computeAmounts(price) {
  const { advancePercentage } = config.payment
  const full = Number(price)
  const advance = Math.round((full * advancePercentage) / 100)
  return { full, advance, advancePercentage }
}

export function getPaymentModes() {
  const modes = [
    { id: 'advance', label: `Advance payment (${config.payment.advancePercentage}%)` },
    { id: 'full', label: 'Full payment' },
  ]
  if (config.payment.allowCashAtSalon) {
    modes.push({ id: 'cash', label: 'Cash at salon' })
  }
  return modes
}

function loadRazorpayScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve(true)
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => resolve(true)
    script.onerror = () => reject(new Error('Could not load Razorpay checkout'))
    document.body.appendChild(script)
  })
}

async function createOrderOnBackend(amount, currency) {
  if (config.api.useMockPayment) {
    // Simulated order — replace with a real backend endpoint in production.
    return { success: true, orderId: `order_${Date.now()}`, amount, currency }
  }
  const { data } = await http.post('/payments/create-order', {
    amount,
    currency,
  })
  return data
}

async function verifySignatureOnBackend(payload) {
  if (config.api.useMockPayment) {
    return { success: true, verified: true }
  }
  const { data } = await http.post('/payments/verify', payload)
  return data
}

export async function payWithRazorpay({ amount, name, email, phone, bookingId }) {
  const currency = config.payment.currency
  const order = await createOrderOnBackend(amount, currency)
  if (!order?.success || !order.orderId) {
    throw new Error('Could not create a payment order')
  }

  if (config.api.useMockPayment) {
    // Demo flow — no real money moves. A real checkout opens when the
    // Razorpay key is configured and mock mode is disabled.
    const verification = await verifySignatureOnBackend({ orderId: order.orderId })
    return {
      success: verification.success,
      paymentId: `pay_${Date.now()}`,
      orderId: order.orderId,
      signature: 'demo_signature',
      demo: true,
    }
  }

  await loadRazorpayScript()

  return new Promise((resolve, reject) => {
    const options = {
      key: config.payment.razorpayKeyId,
      amount: amount * 100, // Razorpay expects paise
      currency,
      name: config.salon.name,
      description: `Booking ${bookingId || ''}`.trim(),
      order_id: order.orderId,
      prefill: { name, email, contact: phone },
      theme: { color: '#E98BA9' },
      handler: async (response) => {
        try {
          const verification = await verifySignatureOnBackend(response)
          if (!verification.success) {
            return reject(new Error('Payment could not be verified'))
          }
          resolve({ success: true, ...response })
        } catch (err) {
          reject(err)
        }
      },
      modal: {
        ondismiss: () => reject(new Error('Payment was cancelled')),
      },
    }

    const rzp = new window.Razorpay(options)
    rzp.on('payment.failed', (response) =>
      reject(new Error(response?.error?.description || 'Payment failed'))
    )
    rzp.open()
  })
}
