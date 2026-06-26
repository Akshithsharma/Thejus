export interface EmailPayload {
  to: string[];
  subject: string;
  html: string;
}

export async function sendEmail(payload: EmailPayload): Promise<{ success: boolean; message: string; method: 'resend' | 'simulated' }> {
  const apiKey = process.env.RESEND_API_KEY;

  if (apiKey && apiKey !== 'MY_RESEND_API_KEY' && apiKey.trim() !== '') {
    try {
      console.log(`Attempting to send real email via Resend to: ${payload.to.join(', ')}`);
      
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          from: 'Thejus School Registry <onboarding@resend.dev>', // Resend free tier sending domain
          to: payload.to,
          subject: payload.subject,
          html: payload.html
        })
      });

      const resData = await response.json();

      if (response.ok) {
        console.log('Email sent successfully via Resend API. Response ID:', resData.id);
        return {
          success: true,
          message: `Successfully delivered to ${payload.to.length} recipient(s). ID: ${resData.id}`,
          method: 'resend'
        };
      } else {
        throw new Error(resData.message || JSON.stringify(resData));
      }
    } catch (err: any) {
      console.error('Error sending email through Resend API:', err.message);
      return {
        success: false,
        message: `Resend error: ${err.message}. Retrying via simulation...`,
        method: 'simulated'
      };
    }
  }

  // Simulated fallback mode with clear console print and status logging
  console.log('--------------------------------------------------');
  console.log('📧 SIMULATED BROADCAST DISPATCH (No API Key)');
  console.log(`TO:      ${payload.to.join(', ')}`);
  console.log(`SUBJECT: ${payload.subject}`);
  console.log(`HTML CONTENT:`);
  console.log(payload.html);
  console.log('--------------------------------------------------');

  return {
    success: true,
    message: `Simulated transmission to ${payload.to.length} parent(s) succeeded (Draft Preview mode).`,
    method: 'simulated'
  };
}
