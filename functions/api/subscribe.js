// Cloudflare Pages Function — POST /api/subscribe
// Shared backend: the same Google Sheet and Resend as shopify-fee-calc
// the source column says which site the address came from

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function onRequestPost({ request, env }) {
  try {
    const { email, source } = await request.json();

    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return json({ error: 'Invalid email' }, 400);
    }

    const results = await Promise.allSettled([
      saveToSheet(email, source, false, env),
      sendConfirmationEmail(email, source, env),
    ]);

    if (results[0].status === 'rejected') console.error('subscriber NOT saved to the sheet:', String(results[0].reason));
    const failed = results.filter(r => r.status === 'rejected');
    if (failed.length === results.length) {
      console.error('All operations failed:', failed.map(f => f.reason));
      return json({ error: 'Internal error' }, 500);
    }

    return json({ success: true }, 200);
  } catch (err) {
    console.error('subscribe error:', err);
    return json({ error: 'Bad request' }, 400);
  }
}

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
}

// Subscribers go to a Google Sheet ("TrafficJet site subscribers") through a hidden Google Form:
// one POST adds one row, and no key is needed. Columns: time, email, source, newsletter.
const SHEET_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSevgcd_AVSW_wtkC2V3a_g3XWcHZMuvETRmyuRL-i7puEp1TQ/formResponse';
const SHEET_FIELDS = { email: 'entry.970197845', source: 'entry.671045262', newsletter: 'entry.1347251051' };

async function saveToSheet(email, source, newsletter, env) {
  const body = new URLSearchParams({
    [SHEET_FIELDS.email]: email,
    [SHEET_FIELDS.source]: `commission-calc.com | ${source || 'unknown'}`,
    [SHEET_FIELDS.newsletter]: newsletter ? 'yes' : 'no',
  });
  const res = await fetch(env.SHEET_FORM_URL || SHEET_FORM, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!res.ok) throw new Error(`Sheet ${res.status}`);
}

async function sendConfirmationEmail(email, source, env) {
  if (!env.RESEND_API_KEY) return;

  const toolNames = {
    'commission-calculator': 'Commission Calculator',
    'mortgage-calculator': 'Mortgage Calculator',
    'home-affordability': 'Home Affordability Calculator',
    'rent-vs-buy': 'Rent vs Buy Calculator',
  };
  const toolName = toolNames[source] || 'Real Estate Calculator';

  const html = `<!DOCTYPE html><html><body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#111">
<h2 style="margin:0 0 8px;font-size:20px">Your results are saved ✓</h2>
<p style="color:#555;margin:0 0 16px">Thanks for using our <strong>${toolName}</strong>. Bookmark <a href="https://commission-calc.com" style="color:#4f46e5">commission-calc.com</a> to return any time.</p>
<p style="color:#555;margin:0 0 16px">Explore our other free calculators:</p>
<ul style="color:#555;padding-left:20px;margin:0 0 24px">
  <li style="margin-bottom:8px"><a href="https://commission-calc.com/mortgage-calculator/" style="color:#4f46e5">Mortgage Calculator</a> — full PITI with amortization table</li>
  <li style="margin-bottom:8px"><a href="https://commission-calc.com/home-affordability-calculator/" style="color:#4f46e5">Home Affordability</a> — how much house can you afford?</li>
  <li style="margin-bottom:8px"><a href="https://commission-calc.com/rent-vs-buy-calculator/" style="color:#4f46e5">Rent vs Buy</a> — break-even year + 30-year wealth comparison</li>
</ul>
<p style="color:#999;font-size:12px;border-top:1px solid #eee;padding-top:16px;margin:0">
  You submitted your email via ${toolName} at commission-calc.com.
</p>
</body></html>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'CommissionCalc <hello@shopify-fee-calc.com>',
      to: email,
      subject: `Your ${toolName} results — commission-calc.com`,
      html,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
