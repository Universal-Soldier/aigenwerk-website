import { NextRequest, NextResponse } from 'next/server'
import sgMail from '@sendgrid/mail'

// Configure SendGrid
if (!process.env.SENDGRID_API_KEY) {
  throw new Error('SENDGRID_API_KEY environment variable is not set')
}

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

export async function POST(request: NextRequest) {
  try {
    // Validate request
    if (request.method !== 'POST') {
      return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
    }

    const body = await request.json()
    const { name, email, companyName, companySize, location, interests, message, privacy } = body

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, Email, and Message are required' },
        { status: 400 }
      )
    }

    if (!privacy) {
      return NextResponse.json(
        { error: 'Privacy agreement is required' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Send confirmation email to user
    const userEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0D5677;">Vielen Dank für Ihre Anfrage!</h2>
        <p>Lieber ${name},</p>
        <p>wir haben Ihre Nachricht erhalten und werden uns in Kürze bei Ihnen melden.</p>

        <div style="background-color: #F9FAFB; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #0D5677; margin-top: 0;">Ihre Daten:</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${companyName ? `<p><strong>Firma:</strong> ${companyName}</p>` : ''}
          ${companySize ? `<p><strong>Firmengröße:</strong> ${companySize}</p>` : ''}
          ${location ? `<p><strong>Ort/Region:</strong> ${location}</p>` : ''}
          ${interests && interests.length > 0 ? `<p><strong>Interessen:</strong> ${interests.join(', ')}</p>` : ''}
        </div>

        <p>Bei Fragen können Sie uns jederzeit kontaktieren:</p>
        <p>
          <strong>Telefon:</strong> +49 176 63422583<br>
          <strong>Website:</strong> https://aigenwerk.com
        </p>

        <p style="color: #666; font-size: 12px; margin-top: 30px;">
          Dies ist eine automatische Bestätigungsemail. Bitte antworten Sie auf diese Email oder nutzen Sie die obigen Kontaktdaten.
        </p>
      </div>
    `

    // Send confirmation email to user
    await sgMail.send({
      to: email,
      from: process.env.SMTP_FROM || 'noreply@aigenwerk.com',
      subject: 'Bestätigung: Ihre Anfrage bei Aigenwerk erhalten',
      html: userEmailHtml,
    })

    // Send notification email to admin
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0D5677;">Neue Kontaktanfrage von der Website</h2>

        <div style="background-color: #F9FAFB; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${companyName ? `<p><strong>Firma:</strong> ${companyName}</p>` : ''}
          ${companySize ? `<p><strong>Firmengröße:</strong> ${companySize}</p>` : ''}
          ${location ? `<p><strong>Ort/Region:</strong> ${location}</p>` : ''}
          ${interests && interests.length > 0 ? `<p><strong>Interessen:</strong> ${interests.join(', ')}</p>` : ''}

          <h3 style="color: #0D5677; margin-top: 20px;">Nachricht:</h3>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>

        <p style="color: #666; font-size: 12px; margin-top: 30px;">
          Zeitstempel: ${new Date().toLocaleString('de-DE')}
        </p>
      </div>
    `

    // Send notification to admin at info@aigenwerk.com
    await sgMail.send({
      to: process.env.ADMIN_EMAIL || 'info@aigenwerk.com',
      from: process.env.SMTP_FROM || 'noreply@aigenwerk.com',
      subject: `Neue Kontaktanfrage: ${name}`,
      html: adminEmailHtml,
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Your message has been sent successfully. We will contact you shortly.',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    )
  }
}
