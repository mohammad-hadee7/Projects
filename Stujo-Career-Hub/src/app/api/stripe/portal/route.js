import { NextResponse } from 'next/server';
import Stripe from 'stripe';

export async function POST(req) {
  try {
    const { sessionId } = await req.json();
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    if (!stripeSecretKey) {
      // Simulation Mode
      console.log('Stripe API Key missing, running in simulation mode');
      const origin = req.headers.get('origin') || 'http://localhost:3000';
      return NextResponse.json({
        url: `${origin}/?portal_simulated=true`
      });
    }

    const stripe = new Stripe(stripeSecretKey);

    // Retrieve the checkout session to get the customer ID
    const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId);

    const origin = req.headers.get('origin') || 'http://localhost:3000';

    // Create billing portal session
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: checkoutSession.customer,
      return_url: `${origin}/`,
    });

    return NextResponse.json({ url: portalSession.url });

  } catch (error) {
    console.error('Stripe Portal Error:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to create portal session' },
      { status: 500 }
    );
  }
}
