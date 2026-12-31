const FORMS_ENDPOINT = 'https://product.uxdlabtech.com/api/v1/forms/contact';
const SITE_KEY = 'buildpropilot';

/**
 * Forwards a form enquiry to the BuildProPilot email notification endpoint.
 */
export async function sendFormNotification({ name, email, message }) {
  const res = await fetch(FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Site-Key': SITE_KEY,
    },
    body: JSON.stringify({
      name: String(name || '').trim(),
      email: String(email || '').trim(),
      message: String(message || '').trim(),
      pageUrl: typeof window !== 'undefined' ? window.location.href : 'https://buildpropilot.com/',
    }),
  });

  if (!res.ok) {
    throw new Error(`Notification request failed (${res.status})`);
  }

  return res;
}
