import apiServerClient from '@/lib/apiServerClient';

export const initializeRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const handlePayment = async (painting, onSuccess, onFailure) => {
  const res = await initializeRazorpay();
  
  if (!res) {
    onFailure('Razorpay SDK failed to load. Please check your internet connection.');
    return;
  }

  try {
    const response = await apiServerClient.fetch('/razorpay/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: painting.price,
        currency: 'INR',
        description: painting.title,
        // Included for compatibility with the existing backend route
        paintingTitle: painting.title,
        paintingId: painting.id
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to create order');
    }

    const data = await response.json();

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_dummy',
      amount: data.amount,
      currency: data.currency || 'INR',
      name: 'A Canvas in Time',
      description: painting.title,
      order_id: data.orderId,
      handler: async function (response) {
        try {
          const verifyResponse = await apiServerClient.fetch('/razorpay/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature
            })
          });

          if (!verifyResponse.ok) {
            throw new Error('Payment verification failed');
          }

          const verifyData = await verifyResponse.json();
          
          if (verifyData.success) {
            onSuccess(verifyData);
          } else {
            onFailure(verifyData.message || 'Payment verification failed');
          }
        } catch (error) {
          onFailure(error.message);
        }
      },
      prefill: {
        name: '',
        email: '',
        contact: ''
      },
      theme: {
        color: '#262626'
      }
    };

    const paymentObject = new window.Razorpay(options);
    
    paymentObject.on('payment.failed', function (response) {
      onFailure(response.error.description || 'Payment failed');
    });
    
    paymentObject.open();
  } catch (error) {
    console.error('Payment error:', error);
    onFailure(error.message);
  }
};