import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { tierId, amountCents, operator } = await request.json();
    if (!amountCents || amountCents < 100) {
      return NextResponse.json({ error: 'Montant invalide (minimum 100 FCFA)' }, { status: 400 });
    }
    const label = tierId || 'don';
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || request.headers.get('origin') || '';

    const opParam = operator ? `&operator=${encodeURIComponent(operator)}` : '';
    const redirectUrl = `${baseUrl}/mobile-money/checkout?tier=${encodeURIComponent(label)}&amount=${amountCents}${opParam}`;

    return NextResponse.json({ url: redirectUrl }, { status: 200 });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Erreur de traitement' }, { status: 500 });
  }
}
