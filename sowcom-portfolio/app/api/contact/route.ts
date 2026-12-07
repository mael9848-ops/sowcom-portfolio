import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, projectType, message } = body;

    // Validate inputs
    if (!name || !email || !projectType || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Prepare email content
    const emailContent = `
Nouveau message de contact depuis SOWCOM Portfolio:

Nom: ${name}
Email: ${email}
Entreprise: ${company || 'N/A'}
Type de projet: ${projectType}

Message:
${message}

---
Répondre directement à: ${email}
    `.trim();

    // Log the message (since we can't send actual emails without env setup)
    console.log('Contact form submission:', { name, email, company, projectType });
    console.log('Email content:', emailContent);

    // Return success response
    return NextResponse.json(
      { success: true, message: 'Merci pour votre message !' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
