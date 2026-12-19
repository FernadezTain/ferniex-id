'use strict';
const el=id=>document.getElementById(id);
const demo=new URLSearchParams(location.search).get('demo')==='1';
const initData=new URLSearchParams(location.hash.slice(1)).get('tgWebAppData');
if(location.hash) history.replaceState(null,'',location.pathname+location.search);
let state;
function access(){
  if(!state.active) return 'Нет активной подписки.';
  return state.until ? 'Доступ до '+new Date(state.until).toLocaleDateString('ru-RU',{dateStyle:'long'}).replace(/\sг\.$/,'') : 'Бессрочная подписка.';
}
function draw(){
  el('details').hidden=false;
  el('stop').hidden=!state.enabled;
  el('flag').textContent=state.enabled?'Включено':'Выключено';
  el('flag').classList.toggle('on',state.enabled);
  el('period').textContent=access()+(state.enabled?' · '+state.rub+' ₽ за '+state.months+' мес.':'');
  el('cards').replaceChildren();
  if(!state.cards.length) el('cards').textContent='Нет привязанных карт';
  for(const card of state.cards){
    const row=document.createElement('div'), label=document.createElement('div'), note=document.createElement('small'), remove=document.createElement('button');
    row.className='card';
    label.textContent=card.brand+' •••• '+card.last4;
    note.textContent=state.enabled && state.card===card.id?'Карта для автопродления':'Сохранённая карта';
    label.append(note);
    remove.textContent='Отвязать карту';
    remove.className='danger';
    remove.onclick=()=>ask(card);
    row.append(label,remove);
    el('cards').append(row);
  }
}
async function run(action,card){
  el('retry').hidden=true;
  el('details').inert=true;
  let failure='Сервис временно недоступен. Попробуйте обновить данные.';
  let retry=true;
  try {
    if(demo){
      if(action==='list') state={active:true,until:new Date(Date.now()+30*86400000),months:1,rub:49,enabled:true,card:'sample',cards:[{id:'sample',brand:'Мир',last4:'4242'}]};
      if(action==='remove') state.cards=[];
      if(action!=='list') state.enabled=false;
    }else{
      el('notice').textContent='Проверяем состояние подписки…';
      const response=await fetch('/api/qwant-plus',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',credentials:'omit',
        body:JSON.stringify({action,card:card?.id,initData}),signal:AbortSignal.timeout(20000)});
      if(!response.ok){
        const code=(await response.json().catch(()=>null))?.error;
        if(code==='BOT_PROOF'){
          failure='Telegram не подтвердил вход или срок сеанса истёк. Закройте мини-приложение и запустите его заново из профиля @QwantPlusBot.';
          retry=false;
        }else if(code==='BOT_CONFIG'||code==='SHOP_CONFIG'){
          failure='На сервере не завершена настройка '+(code==='BOT_CONFIG'?'бота':'магазина')+'. Обратитесь в поддержку.';
        }else if(response.status===404 || (response.status===400&&!code)){
          failure='Сайт не распознал запрос управления подпиской. Возможно, на сервере установлена старая версия API.';
        }else if(code==='BAD_REQUEST'){
          failure='Сайт не принял формат запроса. Обратитесь в поддержку.';
        }
        throw Error();
      }
      const next=await response.json();
      if(!Array.isArray(next.cards)||typeof next.enabled!=='boolean'||(action==='remove'&&next.cards.some(c=>c.id===card.id))||(action==='disable'&&next.enabled)) throw Error();
      state=next;
    }
    el('notice').textContent=action==='list'?(demo?'Тестовая карта. Реальных списаний нет.':''):
      (card?'Карта отвязана. ':'Подписка отменена. ')+(state.enabled?'Автопродление по другой карте продолжится.':'Автопродление выключено.');
    draw();
  } catch {
    el('notice').textContent=(action==='list'?'':'Результат операции не подтверждён. ')+failure;
    el('details').hidden=true;
    el('retry').hidden=!retry;
  } finally {el('details').inert=false}
}
function ask(card){
  const stops=state.enabled&&(!card||card.id===state.card);
  el('title').textContent=(demo?'Демо · ':'')+(card?'Отвязать карту?':'Отменить подписку?');
  el('impact').textContent=(card?card.brand+' •••• '+card.last4+' будет удалена из Qwant Plus. ':'')+
    (stops?'Автопродление отключится. ':state.enabled?'Автопродление по другой карте продолжится. ':'')+access()+
    (state.last==='processing'?' Уже начатый платёж может завершиться.':'');
  el('accept').textContent=card?'Отвязать карту':'Отменить подписку';
  el('accept').onclick=()=>{el('question').close();void run(card?'remove':'disable',card)};
  el('question').showModal();
}
el('retry').onclick=()=>void run('list');
el('back').onclick=()=>el('question').close();
el('stop').onclick=()=>ask();
if(demo){
  el('badge').hidden=false;
  el('home').href='?demo=1';
  el('home').textContent='Начать демо заново';
}
if(demo||initData) void run('list');
else el('login').hidden=false;
