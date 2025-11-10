import sgMail from '@sendgrid/mail'

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
}

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
}

export interface EmailData {
  to: string
  subject: string
  html: string
  text?: string
}

export const sendEmail = async (data: EmailData): Promise<boolean> => {
  try {
    if (!process.env.SENDGRID_API_KEY) {
      console.warn('SendGrid API key not configured, skipping email send')
      return false
    }

    const msg = {
      to: data.to,
      from: {
        email: process.env.SENDGRID_FROM_EMAIL || 'noreply@techverse2026.pk',
        name: 'Techverse 2026'
      },
      subject: data.subject,
      html: data.html,
      text: data.text,
    }

    await sgMail.send(msg)
    console.log(`Email sent successfully to ${data.to}`)
    return true
  } catch (error) {
    console.error('Error sending email:', error)
    return false
  }
}

export const sendRegistrationConfirmation = async (
  email: string,
  fullName: string,
  registrationId: string,
  moduleName: string
): Promise<boolean> => {
  const subject = 'Registration Confirmed - Techverse 2026'
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Registration Confirmed</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Registration Confirmed!</h1>
          <p>Welcome to Techverse 2026</p>
        </div>
        <div class="content">
          <h2>Hello ${fullName}!</h2>
          <p>Thank you for registering for <strong>Techverse 2026</strong>. Your registration has been successfully submitted and is pending payment verification.</p>

          <div style="background: white; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3>Registration Details:</h3>
            <p><strong>Registration ID:</strong> ${registrationId}</p>
            <p><strong>Module:</strong> ${moduleName}</p>
            <p><strong>Status:</strong> Pending Payment Verification</p>
          </div>

          <p><strong>Next Steps:</strong></p>
          <ol>
            <li>Complete your payment using the details provided during registration</li>
            <li>Upload your payment receipt in your dashboard</li>
            <li>Wait for payment verification (usually within 24-48 hours)</li>
            <li>Once approved, you'll receive a confirmation email with your participation details</li>
          </ol>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard" class="button">
              View Dashboard
            </a>
          </div>

          <p>If you have any questions, please contact us at <a href="mailto:info@techverse2026.pk">info@techverse2026.pk</a></p>
        </div>
        <div class="footer">
          <p>Techverse 2026 - Pakistan's Premier Technology Event</p>
          <p>This email was sent to ${email}</p>
        </div>
      </div>
    </body>
    </html>
  `

  return await sendEmail({ to: email, subject, html })
}

export const sendPaymentApproved = async (
  email: string,
  fullName: string,
  registrationId: string,
  moduleName: string
): Promise<boolean> => {
  const subject = 'Payment Approved - Techverse 2026'
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Payment Approved</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; background: #28a745; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ Payment Approved!</h1>
          <p>Your registration is now confirmed</p>
        </div>
        <div class="content">
          <h2>Congratulations ${fullName}!</h2>
          <p>Great news! Your payment has been verified and your registration for <strong>Techverse 2026</strong> is now fully confirmed.</p>

          <div style="background: white; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3>Registration Details:</h3>
            <p><strong>Registration ID:</strong> ${registrationId}</p>
            <p><strong>Module:</strong> ${moduleName}</p>
            <p><strong>Status:</strong> ✅ Approved</p>
          </div>

          <p><strong>What's Next:</strong></p>
          <ul>
            <li>You can now access all event resources and updates</li>
            <li>Check your dashboard for important announcements</li>
            <li>Prepare for the event on January 9, 2026</li>
            <li>Your certificate will be available after the event</li>
          </ul>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard" class="button">
              Access Dashboard
            </a>
          </div>

          <p>We look forward to seeing you at Techverse 2026!</p>
          <p>For any questions, contact us at <a href="mailto:info@techverse2026.pk">info@techverse2026.pk</a></p>
        </div>
        <div class="footer">
          <p>Techverse 2026 - Pakistan's Premier Technology Event</p>
          <p>This email was sent to ${email}</p>
        </div>
      </div>
    </body>
    </html>
  `

  return await sendEmail({ to: email, subject, html })
}

export const sendPaymentRejected = async (
  email: string,
  fullName: string,
  registrationId: string,
  moduleName: string,
  reason: string
): Promise<boolean> => {
  const subject = 'Payment Verification Issue - Techverse 2026'
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Payment Issue</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #dc3545 0%, #fd7e14 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; background: #dc3545; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>⚠️ Payment Verification Issue</h1>
          <p>Action required for your registration</p>
        </div>
        <div class="content">
          <h2>Hello ${fullName},</h2>
          <p>We encountered an issue while verifying your payment for <strong>Techverse 2026</strong>.</p>

          <div style="background: white; padding: 20px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #dc3545;">
            <h3>Registration Details:</h3>
            <p><strong>Registration ID:</strong> ${registrationId}</p>
            <p><strong>Module:</strong> ${moduleName}</p>
            <p><strong>Issue:</strong> ${reason}</p>
          </div>

          <p><strong>To resolve this:</strong></p>
          <ol>
            <li>Check your payment was made to the correct account</li>
            <li>Ensure the payment receipt is clear and legible</li>
            <li>Re-upload your payment receipt if needed</li>
            <li>Contact us if you need assistance</li>
          </ol>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard" class="button">
              Update Payment
            </a>
          </div>

          <p>If you believe this is an error or need help, please contact us at <a href="mailto:info@techverse2026.pk">info@techverse2026.pk</a></p>
        </div>
        <div class="footer">
          <p>Techverse 2026 - Pakistan's Premier Technology Event</p>
          <p>This email was sent to ${email}</p>
        </div>
      </div>
    </body>
    </html>
  `

  return await sendEmail({ to: email, subject, html })
}

export const sendCertificateReady = async (
  email: string,
  fullName: string,
  registrationId: string,
  certificateUrl: string
): Promise<boolean> => {
  const subject = 'Your Certificate is Ready - Techverse 2026'
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Certificate Ready</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #6f42c1 0%, #e83e8c 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; background: #6f42c1; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🏆 Certificate Ready!</h1>
          <p>Your Techverse 2026 participation certificate</p>
        </div>
        <div class="content">
          <h2>Congratulations ${fullName}!</h2>
          <p>Your participation certificate for <strong>Techverse 2026</strong> is now ready for download.</p>

          <div style="background: white; padding: 20px; border-radius: 5px; margin: 20px 0; text-align: center;">
            <h3>🎓 Your Certificate</h3>
            <p>Registration ID: ${registrationId}</p>
            <div style="margin: 20px 0;">
              <a href="${certificateUrl}" class="button" style="margin-right: 10px;">
                Download Certificate
              </a>
              <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard" class="button">
                View Dashboard
              </a>
            </div>
          </div>

          <p>Thank you for being part of Techverse 2026! Your participation helped make this event a success.</p>

          <p>Share your achievement on social media and tag us @techverse2026</p>

          <p>For any questions, contact us at <a href="mailto:info@techverse2026.pk">info@techverse2026.pk</a></p>
        </div>
        <div class="footer">
          <p>Techverse 2026 - Pakistan's Premier Technology Event</p>
          <p>This email was sent to ${email}</p>
        </div>
      </div>
    </body>
    </html>
  `

  return await sendEmail({ to: email, subject, html })
}