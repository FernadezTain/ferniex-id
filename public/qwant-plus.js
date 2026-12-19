'use strict';
const el = id => document.getElementById(id);
const args = new URLSearchParams(location.hash.slice(1));
const returning = location.search === '?result=1';
const plans = new Map([[1,['1 месяц',49]],[3,['3 месяца',199]],[6,['6 месяцев',299]],[12,['1 год',599]]]);
const key = 'qwant-plus-checkout';
if (!returning) history.replaceState(null,'',location.pathname);
let months, payment, checking=false;
const notices = {
  succeeded:'Оплата подтверждена. Вернитесь в QwantGram и откройте раздел Qwant Plus.',
  canceled:'Платёж отменён. Подписка не изменилась.',
  refunded:'Платёж возвращён.',
  test:'Тестовый платёж прошёл. Подписка не изменилась.'
};
async function request(action,fields){
  const res=await fetch('/api/qwant-plus',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({action,...fields}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(25000)});
  if (!res.ok) throw Error();
  return res.json();
}
function pending(){
  el('status').textContent='Подтверждения пока нет. Если деньги списаны, не платите повторно. Проверьте статус здесь или в QwantGram.';
  el('refresh').hidden=!payment;
}
async function check(){
  if (checking || !payment) return;
  checking=true;
  el('refresh').disabled=true;
  el('status').textContent='Проверяем платёж…';
  try {
    const {status}=await request('status',{payment});
    if (!Object.hasOwn(notices,status)) return pending();
    el('status').textContent=notices[status];
    el('refresh').hidden=true;
    el('widget').replaceChildren();
  } catch { pending(); }
  finally { checking=false; el('refresh').disabled=false; }
}
el('refresh').onclick=check;
function choose(n){
  months=n;
  for (const b of el('plans').children) b.setAttribute('aria-pressed',String(Number(b.value)===n));
  el('pay').textContent='Оплатить '+plans.get(n)[1]+' ₽';
  el('pay').disabled=false;
}
if (returning) {
  el('order').hidden=true;
  try { payment=sessionStorage.getItem(key); } catch {}
  if (payment) void check(); else pending();
} else {
  const account=args.get('account') || '';
  if (/^[1-9]\d{0,17}$/.test(account)) {
    el('account').value=account;
    el('account').readOnly=true;
  }
  for(const [n,[label,rub]] of plans){
    const button=document.createElement('button');
    button.type='button';
    button.value=n;
    const title=document.createElement('span');
    title.textContent=label;
    button.append(title,rub+' ₽');
    button.onclick=()=>choose(n);
    el('plans').append(button);
  }
  choose(plans.has(Number(args.get('months')))?Number(args.get('months')):1);
}
el('order').onsubmit=async event=>{
  event.preventDefault();
  if (el('pay').disabled || el('order').hidden) return;
  const account=el('account').value;
  el('pay').disabled=true;
  el('order').inert=true;
  el('status').textContent='Открываем форму ЮKassa…';
  try {
    if (!window.YooMoneyCheckoutWidget) await new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.onload=resolve;
      script.onerror=reject;
      script.src='https://yookassa.ru/checkout-widget/v1/checkout-widget.js';
      document.head.append(script);
    });
    const data=await request('create',{account,months});
    if (!data.token || !data.payment || data.rub!==plans.get(months)[1]) throw Error();
    payment=data.payment;
    try { sessionStorage.setItem(key,payment); } catch { throw Error(); }
    el('order').hidden=true;
    el('status').textContent=(data.test?'Тестовый платёж · ':'')+'Telegram ID '+account+' · '+plans.get(months)[0]+' · '+data.rub+' ₽';
    const checkout=new window.YooMoneyCheckoutWidget({
      confirmation_token:data.token, return_url:location.origin+location.pathname+'?result=1',
      customization:{colors:{control_primary:'#7854da'}},error_callback:pending
    });
    await checkout.render('widget');
  } catch {
    el('status').textContent='Не удалось открыть форму ЮKassa. Проверьте подключение и доступность оплаты.';
    if (!el('order').hidden) {
      el('order').inert=false;
      el('pay').disabled=false;
    } else el('refresh').hidden=false;
  }
};