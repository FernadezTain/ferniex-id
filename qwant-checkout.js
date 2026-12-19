import { randomBytes } from 'node:crypto';

const base = 'https://effsgmyfkjfquherpsqm.supabase.co/functions/v1/qwant-plus/';
export default async function checkout(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Qwant-Version','2');
  if (req.method==='GET') return res.status(200).json({service:'qwant-plus',management:true,version:2});
  const badRequest=()=>res.status(400).json({error:'BAD_REQUEST'});
  if (req.method!=='POST' || req.headers['content-type']?.split(';')[0].trim().toLowerCase()!=='application/json') return badRequest();
  let body;
  try {
    body=req.body;
    if (body==null) {
      let size=0;
      const chunks=[];
      for await (const chunk of req) {
        size+=Buffer.byteLength(chunk);
        if (size>65536) return badRequest();
        chunks.push(Buffer.from(chunk));
      }
      body=Buffer.concat(chunks);
    }
    if (Buffer.isBuffer(body)) body=body.toString('utf8');
    if (typeof body==='string') body=JSON.parse(body);
  } catch { return badRequest(); }
  if (!body || typeof body!=='object' || Array.isArray(body)) return badRequest();
  const {action, account, months, payment} = body;
  let data, endpoint=action;
  if (action === 'create' && typeof account === 'string' && /^[1-9]\d{0,17}$/.test(account) && [1,3,6,12].includes(months)) {
    data = {account, months, customer:randomBytes(32).toString('hex')};
  } else if (action === 'status' && typeof payment === 'string' && /^[a-f0-9-]{16,64}$/i.test(payment)) {
    data = {payment};
  } else if (['list','disable','remove'].includes(action)) {
    const {initData,card}=body;
    if (typeof initData!=='string' || initData.length>16000 || (action==='remove' &&
        (typeof card!=='string'|| !/^[0-9a-f-]{36}$/i.test(card)))) return badRequest();
    // The Edge Function verifies Telegram's signature, freshness and owner before access.
    let uid;
    try { uid=JSON.parse(new URLSearchParams(initData).get('user')).id; }
    catch { return res.status(403).json({error:'BOT_PROOF'}); }
    if (!Number.isSafeInteger(uid)||uid<=0) return res.status(403).json({error:'BOT_PROOF'});
    endpoint='manage';
    data={action,initData,account:String(uid),card:action==='remove'?card:undefined};
  } else return badRequest();
  try {
    const response = await fetch(base + endpoint, {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data),
      redirect:'error', signal:AbortSignal.timeout(20000)
    });
    if (!response.ok) {
      if (endpoint!=='manage') return res.status(502).json({});
      const reason=(await response.json().catch(()=>null))?.reason;
      if (reason==='BOT_PROOF' || response.status===403) return res.status(403).json({error:'BOT_PROOF'});
      const error=['BOT_CONFIG','SHOP_CONFIG'].includes(reason)?reason:'UPSTREAM';
      return res.status(502).json({error});
    }
    const result = await response.json();
    if (endpoint==='manage') {
      const {active,until,enabled,months,rub,card,cards,last}=result;
      return res.json({active,until,enabled,months,rub,card,last,cards:cards.map(({id,brand,last4})=>({id,brand,last4}))});
    }
    if (action === 'status') return res.json({status:result.status});
    return res.json({token:result.token, payment:result.payment, rub:result.rub, test:result.test});
  } catch { return res.status(503).json({}); }
}
