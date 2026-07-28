import { NextResponse } from 'next/server';
import Stripe from 'stripe';

export async function POST(req) {
  try {
    const { planId, email } = await req.json();
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    if (!stripeSecretKey) {
      // Simulation Mode
      console.log('Stripe API Key missing, running in simulation mode');
      const origin = req.headers.get('origin') || 'http://localhost:3000';
      return NextResponse.json({
        url: `${origin}/?session_id=mock_session_${Date.now()}&plan=${planId}&simulated=true`
      });
    }

    const stripe = new Stripe(stripeSecretKey);

    // Determine the product details based on planId
    let unitAmount = 999; // $9.99 for B2C
    let productName = 'Student Premium';
    if (planId === 'b2b') {
      unitAmount = 9900; // $99.00 for B2B
      productName = 'Employer Pro';
    }

    const origin = req.headers.get('origin') || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      customer_email: email || undefined,
      line_items: [
        {
          price_data: {
            currency: 'cad',
            recurring: { interval: 'month' },
            product_data: {
              name: productName,
              description: `Stujo ${productName} Subscription`,
            },
            unit_amount: unitAmount,
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/?session_id={CHECKOUT_SESSION_ID}&plan=${planId}`,
      cancel_url: `${origin}/`,
    });

    return NextResponse.json({ url: session.url });

  } catch (error) {
    console.error('Stripe Checkout Error:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
