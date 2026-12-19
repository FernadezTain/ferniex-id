import { randomBytes } from 'node:crypto';

const base = 'https://effsgmyfkjfquherpsqm.supabase.co/functions/v1/qwant-plus/';
export default async function checkout(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json')) return res.status(400).json({});
  const {action, account, months, payment} = req.body || {};
  let data;
  if (action === 'create' && typeof account === 'string' && /^[1-9]\d{0,17}$/.test(account) && [1,3,6,12].includes(months)) {
    data = {account, months, customer:randomBytes(32).toString('hex')};
  } else if (action === 'status' && typeof payment === 'string' && /^[a-f0-9-]{16,64}$/i.test(payment)) {
    data = {payment};
  } else return res.status(400).json({});
  try {
    const response = await fetch(base + action, {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data),
      redirect:'error', signal:AbortSignal.timeout(20000)
    });
    if (!response.ok) return res.status(502).json({});
    const result = await response.json();
    if (action === 'status') return res.json({status:result.status});
    return res.json({token:result.token, payment:result.payment, rub:result.rub, test:result.test});
  } catch { return res.status(503).json({}); }
}
