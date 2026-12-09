<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<title>FernieID</title>
<meta name="design-credit" content="Unslop by Damir Sokolovsky (@heydamir), CC BY 4.0 — https://github.com/heydamir/unslop">
<script src="https://telegram.org/js/telegram-web-app.js?64"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.2/anime.min.js" defer></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{
  --app-safe-top:max(env(safe-area-inset-top, 0px),var(--tg-safe-area-inset-top, 0px),var(--tg-content-safe-area-inset-top, 0px));
  --app-safe-right:max(env(safe-area-inset-right, 0px),var(--tg-safe-area-inset-right, 0px),var(--tg-content-safe-area-inset-right, 0px));
  --app-safe-bottom:max(env(safe-area-inset-bottom, 0px),var(--tg-safe-area-inset-bottom, 0px),var(--tg-content-safe-area-inset-bottom, 0px));
  --app-safe-left:max(env(safe-area-inset-left, 0px),var(--tg-safe-area-inset-left, 0px),var(--tg-content-safe-area-inset-left, 0px));
  --bg:#f6f5f1;
  --page-bg:#f6f5f1;
  --card-bg:#fffefa;
  --card-glow-color:#e7e4dc;
  --card:var(--card-bg);
  --ink:#242320;
  --muted:#65635e;
  --field:#f2f1ec;
  --field-border:#e4e2db;
  --blob-pink:#b64f3f;
  --blob-sage:#7a8a74;
  --accent:#b64f3f;
  --accent-contrast:#ffffff;
  --red:#b6403a;
  --green:#347353;
  --amber:#92651f;
  --line:#e8e6e0;
  --ink-contrast:#ffffff;
  --radius-card:16px;
  --radius-field:10px;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{height:100%;}
body{
  min-height:100%;
  min-height:100dvh;
  min-height:var(--tg-viewport-stable-height,100dvh);
  font-family:'Instrument Sans',sans-serif;
  background:var(--bg);
  color:var(--ink);
  -webkit-font-smoothing:antialiased;
  overflow-x:clip;
}

.page{display:none;position:relative;z-index:1;}
.page.active{display:flex;}

/* ============ AUTH ============ */
#auth-page{min-height:100vh;min-height:var(--tg-viewport-stable-height,100dvh);align-items:center;justify-content:center;padding:2rem 1.25rem;width:100%;}
.auth-wrap{width:100%;max-width:420px;}
.auth-card{background:var(--card);border-radius:var(--radius-card);padding:2.75rem 2.5rem;box-shadow:0 30px 60px -20px rgba(60,40,20,0.18);animation:fadeUp .45s ease both;}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
.auth-title{font-family:'Syne',sans-serif;font-weight:800;font-size:1.9rem;letter-spacing:-.5px;margin-bottom:.6rem;}
.auth-subtitle{color:var(--muted);font-size:.94rem;line-height:1.5;margin-bottom:1.9rem;}
.field{margin-bottom:1.15rem;}
.field-label{display:block;font-size:.68rem;font-weight:700;letter-spacing:1.1px;text-transform:uppercase;color:var(--muted);margin-bottom:.45rem;}
.field-input-wrap{position:relative;}
.field-input{width:100%;padding:13px 16px;background:var(--field);border:1px solid var(--field-border);border-radius:var(--radius-field);font-family:'Inter',sans-serif;font-size:.92rem;color:var(--ink);outline:none;transition:border-color .18s, box-shadow .18s, background .18s;}
.field-input::placeholder{color:#b6ac9f;}
.field-input:focus{border-color:color-mix(in srgb, var(--ink) 35%, var(--field-border));background:var(--field);box-shadow:0 0 0 3px color-mix(in srgb, var(--ink) 16%, transparent);}
.field-input[type="password"]{padding-right:44px;}
.login-otp{display:block;}
.login-otp-digit{width:100%;min-width:0;padding:13px 16px;text-align:center;font-family:'Syne',sans-serif;font-size:1.05rem;font-weight:800;letter-spacing:.65em;text-indent:.65em;}
.login-otp-digit::placeholder{color:color-mix(in srgb,var(--muted) 55%,transparent);opacity:1;}
.login-otp-digit:focus{border-color:var(--ink);}
@media(max-width:420px){.login-otp-digit{padding:12px 16px;font-size:.98rem;}}
.eye-btn{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:30px;height:30px;display:flex;align-items:center;justify-content:center;background:none;border:none;cursor:pointer;color:var(--muted);border-radius:8px;transition:color .15s, background .15s;-webkit-tap-highlight-color:transparent;}
.eye-btn:hover{color:var(--ink);background:rgba(0,0,0,0.04);}
.field-input-wrap .eye-btn:active{transform:translateY(-50%) scale(.96);}
.eye-btn[aria-pressed="true"]{color:var(--accent);}
.eye-btn:focus-visible{outline:2px solid color-mix(in srgb,var(--accent) 45%,transparent);outline-offset:1px;}
.forgot-row{display:flex;justify-content:flex-end;margin-top:-.55rem;margin-bottom:1.35rem;}
.forgot-link{font-size:.78rem;color:var(--muted);text-decoration:none;font-weight:500;transition:color .18s;}
.forgot-link:hover{color:var(--ink);text-decoration:underline;}
.form-msg{font-size:.8rem;color:var(--red);min-height:1.1rem;margin:-.4rem 0 .8rem;}
.submit-btn{width:100%;padding:15px;background:var(--ink);color:var(--ink-contrast);border:none;border-radius:999px;font-family:'Inter',sans-serif;font-size:.94rem;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:transform .15s, opacity .15s, background .15s;}
.submit-btn:hover{opacity:.92;}
.submit-btn:active{transform:scale(.98);}
.submit-btn:disabled{opacity:.55;cursor:default;transform:none;}
.legal-consent{margin:.75rem 0 0;color:var(--muted);font-size:.72rem;line-height:1.55;text-align:center;}
.legal-consent a{color:var(--ink);font-weight:600;text-underline-offset:2px;}
.switch-row{text-align:center;margin-top:1.6rem;font-size:.86rem;color:var(--muted);}
.switch-link{color:var(--ink);font-weight:700;text-decoration:none;cursor:pointer;}
.switch-link:hover{text-decoration:underline;}
.form-section{display:none;flex-direction:column;animation:fadeUp .3s ease both;}
.form-section.active{display:flex;}
.autologin-box{text-align:center;padding:.5rem 0 .25rem;}
.spinner{width:34px;height:34px;border-radius:50%;border:3px solid var(--field-border);border-top-color:var(--ink);margin:0 auto 1.4rem;animation:spin .8s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}
@media(max-width:420px){.auth-card{padding:2.1rem 1.5rem;border-radius:22px;}.auth-title{font-size:1.6rem;}}

/* ============ DASHBOARD ============ */
#dash-page{min-height:100vh;min-height:var(--tg-viewport-stable-height,100dvh);width:100%;align-items:flex-start;justify-content:center;padding:1.75rem 1.5rem;gap:1.5rem;}
.dash-shell{width:100%;max-width:1180px;display:flex;gap:1.5rem;align-items:flex-start;}

/* --- sidebar --- */
.sidebar{width:250px;flex-shrink:0;display:flex;flex-direction:column;gap:1.25rem;position:sticky;top:1.75rem;}
.brand{font-family:'Syne',sans-serif;font-weight:800;font-size:1.15rem;letter-spacing:-.3px;padding:0 .35rem;display:flex;align-items:center;gap:8px;}
.brand-dot{width:8px;height:8px;border-radius:50%;background:var(--ink);}

.profile-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:.85rem .95rem;display:flex;align-items:center;gap:.75rem;cursor:pointer;transition:box-shadow .18s, transform .15s;box-shadow:0 8px 20px -14px rgba(60,40,20,.35);}
.profile-card:hover{box-shadow:0 14px 26px -14px rgba(60,40,20,.4);}
.profile-card:active{transform:scale(.99);}
.profile-avatar{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#e9a49e,#e4bfa0);display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:800;color:#fff;font-size:1.05rem;flex-shrink:0;background-size:cover;background-position:center;}
.profile-meta{min-width:0;}
.profile-name{font-weight:700;font-size:.92rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.profile-sub{font-size:.76rem;color:var(--muted);margin-top:1px;}

.nav-group{display:flex;flex-direction:column;gap:.35rem;}
.nav-group-label{font-size:.65rem;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:var(--muted);padding:0 .5rem;margin:.4rem 0 .1rem;}
.nav-block{display:flex;align-items:center;gap:.65rem;padding:.7rem .85rem;border-radius:16px;background:var(--card);border:1px solid var(--line);cursor:pointer;font-size:.86rem;font-weight:600;color:var(--ink);transition:background .16s, border-color .16s, transform .38s cubic-bezier(.22,1,.36,1);will-change:transform;}
.nav-block:hover{border-color:#e2d3bc;}
.nav-block.active{background:var(--ink);color:var(--ink-contrast);border-color:var(--ink);}
.nav-block.sub{padding:.6rem .85rem .6rem 1.5rem;font-size:.8rem;}
.nav-block .nav-ico{width:20px;flex-shrink:0;display:flex;align-items:center;justify-content:center;}
.nav-block .nav-badge{margin-left:auto;font-size:.66rem;font-weight:700;padding:2px 7px;border-radius:100px;background:rgba(0,0,0,0.06);color:var(--muted);}
.nav-block.active .nav-badge{background:color-mix(in srgb, var(--ink-contrast) 18%, transparent);color:var(--ink-contrast);}

/* ---- CSS-иконки (без эмодзи) ---- */
.cico{width:16px;height:16px;position:relative;flex-shrink:0;display:inline-block;color:inherit;}
.cico::before,.cico::after{content:'';position:absolute;box-sizing:border-box;}

.cico-home::before{left:1px;top:0;width:0;height:0;border-left:7px solid transparent;border-right:7px solid transparent;border-bottom:6px solid currentColor;}
.cico-home::after{left:3px;top:5px;width:10px;height:9px;background:currentColor;border-radius:0 0 2px 2px;}

.cico-spark::before{left:7px;top:0;width:2px;height:16px;background:currentColor;border-radius:2px;}
.cico-spark::after{left:0;top:7px;width:16px;height:2px;background:currentColor;border-radius:2px;}

.cico-bars::before{left:2px;bottom:0;width:4px;height:9px;background:currentColor;border-radius:1px;}
.cico-bars::after{left:9px;bottom:0;width:4px;height:14px;background:currentColor;border-radius:1px;}

.cico-joystick::before{left:2px;bottom:0;width:12px;height:5px;background:currentColor;border-radius:3px;}
.cico-joystick::after{left:6px;top:1px;width:4px;height:9px;background:currentColor;border-radius:2px 2px 0 0;box-shadow:0 -3px 0 -1px currentColor;}

.cico-globe{border:2px solid currentColor;border-radius:50%;background:transparent;}
.cico-globe::before{left:6px;top:0;width:2px;height:16px;background:currentColor;border-radius:2px;}
.cico-globe::after{left:0;top:6px;width:16px;height:2px;background:currentColor;border-radius:2px;}

.cico-mobile{border:2px solid currentColor;border-radius:4px;left:3px;top:0;width:10px;height:16px;background:transparent;}
.cico-mobile::before{left:7px;top:12.5px;width:2px;height:2px;border-radius:50%;background:currentColor;}

.cico-bot::before{left:2px;top:4px;width:12px;height:10px;border:2px solid currentColor;border-radius:4px;background:transparent;}
.cico-bot::after{left:6px;top:0;width:4px;height:4px;background:currentColor;box-shadow:-5px 8px 0 -2.5px currentColor,5px 8px 0 -2.5px currentColor;border-radius:50%;}

.cico-gear{border:2px solid currentColor;border-radius:50%;background:transparent;}
.cico-gear::before{left:4px;top:4px;width:4px;height:4px;border-radius:50%;background:currentColor;}
.cico-gear::after{left:6.5px;top:-2.5px;width:3px;height:3px;background:currentColor;border-radius:1px;
  box-shadow:0 17px 0 0 currentColor, 9.5px 6.5px 0 0 currentColor, -9.5px 6.5px 0 0 currentColor;}

.cico-cards::before{left:0;top:2px;width:11px;height:13px;border:2px solid currentColor;border-radius:3px;background:var(--card);}
.cico-cards::after{left:5px;top:0;width:11px;height:13px;border:2px solid currentColor;border-radius:3px;background:var(--card);}

/* Социализация: два человека */
.cico-people::before{left:2px;top:1px;width:5px;height:5px;border-radius:50%;background:currentColor;box-shadow:8px 0 0 0 currentColor;}
.cico-people::after{left:1px;bottom:0;width:7px;height:6px;border-radius:4px 4px 1px 1px;background:currentColor;box-shadow:8px 0 0 0 currentColor;}
/* Развлечения и финансы: грань-кристалл с монетой */
.cico-fun::before{left:1px;top:1px;width:14px;height:14px;border:2px solid currentColor;border-radius:4px;transform:rotate(45deg) scale(.82);background:transparent;}
.cico-fun::after{left:5px;top:5px;width:6px;height:6px;border-radius:50%;background:currentColor;}

.cico-shield{background:currentColor;clip-path:polygon(50% 0%,100% 20%,100% 55%,50% 100%,0% 55%,0% 20%);}

.cico-key::before{left:0;top:2px;width:8px;height:8px;border:2px solid currentColor;border-radius:50%;}
.cico-key::after{left:6px;top:6px;width:10px;height:2px;background:currentColor;box-shadow:2px 2px 0 0 currentColor;}

.cico-crown{background:currentColor;clip-path:polygon(0% 100%,0% 42%,25% 65%,50% 22%,75% 65%,100% 42%,100% 100%);}

.cico-logout::before{left:0;top:3px;width:9px;height:10px;border:2px solid currentColor;border-right:none;border-radius:4px 0 0 4px;}
.cico-logout::after{left:4px;top:7px;width:11px;height:2px;background:currentColor;}

.cico-warn{background:currentColor;clip-path:polygon(50% 5%,95% 92%,5% 92%);}
.cico-warn::before{left:47%;top:38%;width:2px;height:5px;background:var(--card);}
.cico-warn::after{left:47%;top:70%;width:2px;height:2px;border-radius:50%;background:var(--card);}

.cico-link::before{left:0;top:5px;width:8px;height:8px;border:2px solid currentColor;border-radius:50%;}
.cico-link::after{left:7px;top:5px;width:8px;height:8px;border:2px solid currentColor;border-radius:50%;}

.cico-check::before{left:1px;top:8px;width:2px;height:6px;background:currentColor;transform:rotate(45deg);border-radius:1px;}
.cico-check::after{left:4px;top:3px;width:2px;height:11px;background:currentColor;transform:rotate(-45deg);border-radius:1px;}

.cico-cross::before{left:2px;top:7px;width:12px;height:2px;background:currentColor;transform:rotate(45deg);border-radius:1px;}
.cico-cross::after{left:2px;top:7px;width:12px;height:2px;background:currentColor;transform:rotate(-45deg);border-radius:1px;}

.cico-mail::before{left:0;top:2px;width:16px;height:11px;border:2px solid currentColor;border-radius:2px;background:var(--card);}
.cico-mail::after{left:2px;top:3px;width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:6px solid currentColor;}

.cico-doc::before{left:2px;top:0;width:12px;height:16px;border:2px solid currentColor;border-radius:2px;background:var(--card);}
.cico-doc::after{left:5px;top:5px;width:6px;height:2px;background:currentColor;box-shadow:0 4px 0 0 currentColor, 0 8px 0 0 currentColor;}

.cico-list::before{left:0;top:2px;width:3px;height:3px;border-radius:50%;background:currentColor;box-shadow:0 5px 0 0 currentColor, 0 10px 0 0 currentColor;}
.cico-list::after{left:6px;top:1px;width:10px;height:2px;background:currentColor;box-shadow:0 5px 0 0 currentColor, 0 10px 0 0 currentColor;}

.cico-pencil{transform:rotate(45deg);}
.cico-pencil::before{left:5px;top:-1px;width:6px;height:10px;border-radius:1.5px 1.5px 0 0;background:linear-gradient(to bottom, rgba(255,255,255,.5) 0 22%, currentColor 22% 100%);}
.cico-pencil::after{left:5px;top:9px;width:0;height:0;border-left:3px solid transparent;border-right:3px solid transparent;border-top:6px solid currentColor;}

.cico-heart::before{content:'';position:absolute;inset:0;background:currentColor;clip-path:polygon(50% 15%, 61% 4%, 75% 0%, 87% 4%, 95% 13%, 100% 25%, 100% 35%, 92% 52%, 78% 68%, 50% 90%, 22% 68%, 8% 52%, 0% 35%, 0% 25%, 5% 13%, 13% 4%, 25% 0%, 39% 4%);}

.cico-eye::before{left:0;top:3px;width:16px;height:10px;border:2px solid currentColor;border-radius:50%;background:transparent;}
.cico-eye::after{left:6px;top:6px;width:4px;height:4px;border-radius:50%;background:currentColor;}

.cico-search::before{left:0;top:0;width:10px;height:10px;border:2px solid currentColor;border-radius:50%;background:transparent;}
.cico-search::after{left:9px;top:9px;width:7px;height:2px;background:currentColor;border-radius:1px;transform:rotate(45deg);transform-origin:0 50%;}

.cico-plus::before{left:7px;top:1px;width:2px;height:14px;background:currentColor;border-radius:2px;}
.cico-plus::after{left:1px;top:7px;width:14px;height:2px;background:currentColor;border-radius:2px;}

.cico-user::before{left:5px;top:0;width:6px;height:6px;border-radius:50%;background:currentColor;}
.cico-user::after{left:2px;top:7px;width:12px;height:9px;background:currentColor;border-radius:8px 8px 0 0;}

.cico-dots::before{left:1px;top:7px;width:3px;height:3px;border-radius:50%;background:currentColor;box-shadow:6px 0 0 0 currentColor, 12px 0 0 0 currentColor;}

/* инлайн-иконка рядом с текстом (заголовки, статусы) */
.ic{display:inline-block;vertical-align:-3px;margin-right:7px;}

/* крупная иконка для пустых состояний */
.empty-box .emoji-ico{width:16px;height:16px;margin:0 auto .7rem;transform:scale(1.9);color:var(--muted);}

/* --- content --- */
.content{flex:1;min-width:0;}
.mobile-content-back{display:none;}
.dash-section{display:none;flex-direction:column;gap:1.1rem;animation:fadeUp .25s ease both;}
.dash-section.active{display:flex;}

.api-outage-card{position:relative;isolation:isolate;display:flex;align-items:center;gap:1.15rem;min-height:142px;padding:1.35rem 1.55rem;overflow:hidden;border:1px solid rgba(178,104,63,.2);border-radius:22px;background:linear-gradient(112deg,#fff8ed 0%,#f7e8dc 36%,#ece9dc 68%,#f4e4e0 100%);background-size:220% 220%;box-shadow:0 18px 42px -32px rgba(119,71,46,.55);animation:apiOutageGradient 16s ease-in-out infinite,apiOutageEnter .55s cubic-bezier(.2,.75,.25,1) both;}
.api-outage-card::before,.api-outage-card::after{content:'';position:absolute;z-index:-1;pointer-events:none;border-radius:50%;}
.api-outage-card::before{width:250px;height:250px;top:-175px;right:7%;background:rgba(245,174,130,.44);filter:blur(22px);animation:apiOutageOrb 8s ease-in-out infinite alternate;}
.api-outage-card::after{width:210px;height:210px;right:24%;bottom:-178px;background:rgba(183,202,161,.42);filter:blur(22px);animation:apiOutageOrb 10s ease-in-out -3s infinite alternate-reverse;}
.api-outage-icon{position:relative;display:grid;place-items:center;width:54px;height:54px;flex:0 0 54px;border:1px solid rgba(173,102,65,.18);border-radius:18px;background:linear-gradient(145deg,rgba(255,255,255,.9),rgba(255,238,222,.76));color:#a44f36;box-shadow:0 8px 22px -14px rgba(129,64,43,.7);animation:apiOutageFloat 4s ease-in-out infinite;}
.api-outage-icon::after{content:'';position:absolute;inset:-5px;border:1px solid rgba(183,106,69,.22);border-radius:22px;animation:apiOutageRing 3.4s ease-out infinite;}
.api-outage-icon svg{width:25px;height:25px;}
.api-outage-copy{position:relative;z-index:1;min-width:0;}
.api-outage-label{display:flex;align-items:center;gap:.48rem;margin-bottom:.42rem;color:#9b6047;font-size:.65rem;font-weight:800;letter-spacing:.13em;text-transform:uppercase;}
.api-outage-dot{position:relative;width:8px;height:8px;flex:0 0 8px;border-radius:50%;background:#d47a52;box-shadow:0 0 0 4px rgba(212,122,82,.13);}
.api-outage-dot::after{content:'';position:absolute;inset:-4px;border:1px solid rgba(212,122,82,.5);border-radius:50%;animation:apiOutagePulse 2s ease-out infinite;}
.api-outage-title{color:#35241f;font-family:'Syne',sans-serif;font-size:clamp(1.05rem,2.1vw,1.35rem);font-weight:800;letter-spacing:-.035em;line-height:1.2;}
.api-outage-description{max-width:740px;margin-top:.42rem;color:#68564e;font-size:.81rem;line-height:1.55;}
.api-outage-chip{position:relative;z-index:1;display:inline-flex;align-items:center;gap:.42rem;flex:0 0 auto;margin-left:auto;padding:.58rem .78rem;border:1px solid rgba(164,95,64,.15);border-radius:999px;background:rgba(255,255,255,.57);color:#81523e;font-size:.68rem;font-weight:700;white-space:nowrap;backdrop-filter:blur(8px);}
.api-outage-chip span{font-size:.9rem;animation:apiOutageWrench 5s ease-in-out infinite;}
@keyframes apiOutageGradient{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}
@keyframes apiOutageEnter{from{opacity:0;transform:translateY(12px) scale(.985);filter:blur(5px);}to{opacity:1;transform:translateY(0) scale(1);filter:blur(0);}}
@keyframes apiOutageOrb{from{transform:translate3d(-12px,5px,0) scale(.88);opacity:.58;}to{transform:translate3d(18px,15px,0) scale(1.15);opacity:.95;}}
@keyframes apiOutageFloat{0%,100%{transform:translateY(0) rotate(-2deg);}50%{transform:translateY(-4px) rotate(2deg);}}
@keyframes apiOutageRing{0%{opacity:.6;transform:scale(.88);}80%,100%{opacity:0;transform:scale(1.3);}}
@keyframes apiOutagePulse{0%{opacity:.8;transform:scale(.7);}100%{opacity:0;transform:scale(1.8);}}
@keyframes apiOutageWrench{0%,84%,100%{transform:rotate(0);}88%{transform:rotate(-18deg);}92%{transform:rotate(14deg);}96%{transform:rotate(-8deg);}}
@media(max-width:620px){.api-outage-card{align-items:flex-start;gap:.9rem;padding:1.05rem;border-radius:18px;}.api-outage-icon{width:46px;height:46px;flex-basis:46px;border-radius:15px;}.api-outage-icon::after{border-radius:19px;}.api-outage-icon svg{width:22px;height:22px;}.api-outage-label{font-size:.58rem;letter-spacing:.1em;}.api-outage-description{font-size:.76rem;}.api-outage-chip{position:absolute;right:.85rem;top:.85rem;padding:.42rem .58rem;font-size:.61rem;}.api-outage-copy{padding-top:2.1rem;}}
@media(prefers-reduced-motion:reduce){.api-outage-card,.api-outage-card::before,.api-outage-card::after,.api-outage-icon,.api-outage-icon::after,.api-outage-dot::after,.api-outage-chip span{animation:none;}}

.panel{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:1.6rem 1.75rem;}
.panel-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:1.1rem;gap:1rem;flex-wrap:wrap;}
.panel-title{font-family:'Syne',sans-serif;font-weight:800;font-size:1.1rem;letter-spacing:-.3px;display:flex;align-items:center;}
.panel-sub{color:var(--muted);font-size:.85rem;margin-top:2px;}
.pill{font-size:.66rem;font-weight:700;letter-spacing:.8px;text-transform:uppercase;padding:5px 11px;border-radius:100px;background:var(--field);border:1px solid var(--field-border);color:#8a7a63;}
.pill-green{background:#e9f6ec;border-color:#cfe9d5;color:var(--green);}
.pill-red{background:#fbeceb;border-color:#f3d3d1;color:var(--red);}
.pill-amber{background:#fbf1e0;border-color:#f0deb6;color:var(--amber);}

.grid2{display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;}
@media(max-width:720px){.grid2,.grid3{grid-template-columns:1fr;}}

/* --- dashboard welcome + subscription --- */
.hero-panel{position:relative;isolation:isolate;overflow:visible;background:var(--card-bg);border-color:color-mix(in srgb,var(--ink) 10%,var(--line));}
.hero-panel::before{content:'';position:absolute;inset:-40px;z-index:-1;pointer-events:none;background:radial-gradient(circle,var(--card-glow-color),transparent 70%);filter:blur(40px);opacity:.32;}
.hero-accent{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;}
.hero-accent::before,.hero-accent::after{content:'';position:absolute;border-radius:50%;filter:blur(4px);animation:heroGlow 10s ease-in-out infinite alternate;}
.hero-accent::before{width:310px;height:310px;background:color-mix(in srgb,var(--blob-pink) 72%,transparent);opacity:.22;top:-190px;right:-85px;}
.hero-accent::after{width:250px;height:250px;background:color-mix(in srgb,var(--blob-sage) 75%,transparent);opacity:.2;bottom:-185px;left:-85px;animation-delay:-4s;}
.hero-panel>*{position:relative;z-index:1;}
.hero-avatar{width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#e9a49e,#e4bfa0);display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:800;color:#fff;font-size:1.25rem;flex-shrink:0;background-size:cover;background-position:center;}
.hero-top{display:flex;align-items:center;gap:.9rem;margin-bottom:1.3rem;}
.hero-panel .hero-greet{color:color-mix(in srgb,var(--ink) 62%,var(--muted));font-size:.78rem;font-weight:700;text-transform:uppercase;letter-spacing:.6px;margin-bottom:.15rem;}
.hero-panel .hero-name{color:var(--ink);font-family:'Syne',sans-serif;font-weight:800;font-size:1.3rem;letter-spacing:-.4px;}
.hero-panel #ovRolePill{background:color-mix(in srgb,var(--card-bg) 72%,transparent);border-color:color-mix(in srgb,var(--ink) 14%,var(--line));color:var(--ink);}
.overview-subscription{position:relative;display:flex;align-items:center;justify-content:space-between;gap:1rem;overflow:hidden;margin:0 0 .9rem;padding:1.25rem 1.35rem;border:1px solid rgba(83,62,49,.14);border-radius:20px;background:linear-gradient(115deg,#f3d6c9,#e5e8d5,#f1d8c7,#f3d6c9);background-size:240% 240%;animation:overviewSubscriptionFlow 13s ease-in-out infinite;cursor:pointer;transition:transform .2s,box-shadow .2s;}
.overview-subscription[data-tier="plus"]{background-image:linear-gradient(115deg,#f6d3bd,#f3e4bd,#efc9c0,#f6d3bd);border-color:#e9c2ac;}
.overview-subscription[data-tier="pro"]{background-image:linear-gradient(115deg,#c9d0fa,#ead2f1,#c2e0eb,#c9d0fa);border-color:#c6c9e8;}
.overview-subscription[data-tier="none"]{background-image:linear-gradient(115deg,#f2dfd2,#ecebd8,#dce8dc,#f2dfd2);}
.overview-subscription[data-tier="unknown"]{background-image:linear-gradient(115deg,#eee9e4,#e2e4df,#eee9e4);}
.overview-subscription:focus-visible{outline:3px solid color-mix(in srgb,var(--ink) 35%,transparent);outline-offset:3px;}
.overview-subscription:hover{transform:translateY(-2px);box-shadow:0 16px 30px -22px rgba(0,0,0,.4);}
.overview-subscription::after{content:'';position:absolute;width:170px;height:170px;top:-105px;right:20%;border-radius:50%;background:rgba(255,255,255,.35);filter:blur(3px);pointer-events:none;}
.overview-subscription-copy,.overview-subscription-action{position:relative;z-index:1;}
.overview-subscription-kicker{display:flex;align-items:center;gap:.4rem;color:#62514b;font-size:.67rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;}
.overview-subscription-title{margin-top:.4rem;color:#241a1c;font-family:'Syne',sans-serif;font-size:clamp(1.2rem,2.6vw,1.8rem);font-weight:800;letter-spacing:-.055em;line-height:1.12;}
.overview-subscription-desc{margin-top:.3rem;color:#514440;font-size:.78rem;line-height:1.45;}
.overview-subscription-action{display:grid;place-items:center;width:44px;height:44px;flex:0 0 44px;border:1px solid rgba(46,34,30,.14);border-radius:14px;background:rgba(255,255,255,.62);color:#30231f;font-size:1.35rem;}
.overview-account-grid{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;padding:.7rem;border:1px solid rgba(73,57,47,.13);border-radius:17px;background:rgba(255,255,255,.58);}
.overview-account-item{min-width:0;padding:.72rem .85rem;border:1px solid rgba(73,57,47,.1);border-radius:12px;background:rgba(255,255,255,.74);}
.overview-account-label{display:flex;align-items:center;gap:.4rem;color:#71655e;font-size:.68rem;font-weight:700;letter-spacing:.03em;}
.overview-account-value{display:flex;align-items:center;gap:.4rem;min-width:0;margin-top:.38rem;color:#241a1c;font-family:'Syne',sans-serif;font-size:1rem;font-weight:800;overflow-wrap:anywhere;}
.overview-account-value .cico{width:14px;height:14px;}
@keyframes overviewSubscriptionFlow{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}
@keyframes heroGlow{0%{transform:translate3d(-10px,5px,0) scale(.94);}100%{transform:translate3d(18px,-12px,0) scale(1.08);}}
@media(max-width:560px){.hero-top{display:grid;grid-template-columns:54px minmax(0,1fr);column-gap:.9rem;row-gap:.45rem;}.hero-top>div:nth-child(2){min-width:0;}.hero-panel #ovRolePill{grid-column:2;justify-self:start;max-width:100%;margin-left:0!important;overflow:hidden;padding:5px 8px;font-size:.56rem;letter-spacing:.35px;text-overflow:ellipsis;white-space:nowrap;}.overview-subscription{align-items:flex-start;padding:1rem;border-radius:17px;}.overview-subscription-action{width:38px;height:38px;flex-basis:38px;}.overview-subscription-action .cico{width:15px;height:15px;color:currentColor;}.overview-account-grid{gap:.45rem;padding:.5rem;border-radius:14px;}.overview-account-item{padding:.7rem .65rem;}.overview-account-value{font-size:.85rem;}}
@media(prefers-reduced-motion:reduce){.hero-accent::before,.hero-accent::after,.overview-subscription{animation:none;}}

/* --- красивая CTA-кнопка на переход по внешней ссылке --- */
.link-cta{display:inline-flex;align-items:center;gap:9px;padding:13px 22px;border-radius:999px;background:var(--ink);color:var(--ink-contrast);font-weight:700;font-size:.9rem;text-decoration:none;transition:opacity .15s, transform .15s;}
.link-cta:hover{opacity:.9;}
.link-cta:active{transform:scale(.98);}
.link-cta svg{flex-shrink:0;}

.stat-box{background:var(--field);border:1px solid var(--field-border);border-radius:16px;padding:1rem 1.1rem;}
.stat-box .stat-label{display:flex;align-items:center;}
.stat-label{font-size:.72rem;color:var(--muted);font-weight:600;margin-bottom:.35rem;}
.stat-value{font-family:'Syne',sans-serif;font-weight:800;font-size:1.35rem;}

.row-line{display:flex;align-items:center;justify-content:space-between;padding:.85rem 0;border-bottom:1px solid var(--line);gap:1rem;}
.row-line:last-child{border-bottom:none;}
.row-label{font-size:.85rem;color:var(--muted);}
.row-value{font-size:.88rem;font-weight:600;text-align:right;display:flex;align-items:center;justify-content:flex-end;}

.btn{padding:11px 18px;border-radius:100px;border:none;font-family:'Inter',sans-serif;font-size:.84rem;font-weight:700;cursor:pointer;transition:opacity .15s, transform .1s;}
.btn:active{transform:scale(.98);}
.btn-dark{background:var(--ink);color:var(--ink-contrast);}
.btn-dark:hover{opacity:.9;}
.btn-outline{background:none;border:1px solid var(--field-border);color:var(--ink);}
.btn-outline:hover{border-color:color-mix(in srgb, var(--ink) 35%, var(--field-border));background:var(--field);}
.btn-danger{background:none;border:1px solid #f3d3d1;color:var(--red);}
.btn-danger:hover{background:#fbeceb;}
.btn-danger-solid{background:var(--red);color:#fff;}
.btn-danger-solid:hover{opacity:.9;}
.btn-sm{padding:8px 14px;font-size:.76rem;}
.btn:disabled{opacity:.5;cursor:default;}
button:not(:disabled){transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .24s ease,filter .2s ease;}
button:not(:disabled):active{transform:scale(.975);}
button:focus-visible{outline:3px solid color-mix(in srgb,var(--ink) 25%,transparent);outline-offset:3px;}
@media(hover:hover) and (pointer:fine){button:not(:disabled):hover{filter:brightness(1.055);}}

/* --- красивый пикер типа приложения (вместо select) --- */
.type-picker{display:grid;grid-template-columns:repeat(5,1fr);gap:.5rem;}
@media(max-width:420px){.type-picker{grid-template-columns:repeat(3,1fr);}}
.type-option{display:flex;flex-direction:column;align-items:center;gap:.45rem;padding:.75rem .3rem;border-radius:14px;border:1px solid var(--field-border);background:var(--field);cursor:pointer;transition:transform .18s cubic-bezier(.22,1,.36,1), border-color .18s, background .18s;}
.type-option .type-icon{display:grid;place-items:center;width:28px;height:28px;color:var(--muted);transition:color .22s,filter .22s;}
.type-icon svg{width:24px;height:24px;overflow:visible;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.type-icon svg .icon-draw{transition:transform .35s cubic-bezier(.2,1.4,.4,1);transform-box:fill-box;transform-origin:center;}
.type-icon svg .icon-fill{fill:currentColor;stroke:none;transform-box:fill-box;transform-origin:center;transition:transform .35s cubic-bezier(.2,1.4,.4,1);}
.type-option-label{font-size:.66rem;font-weight:700;color:var(--muted);transition:color .18s;}
.type-option:hover{z-index:1;border-color:color-mix(in srgb,var(--blob-pink) 55%,var(--ink));background:color-mix(in srgb,var(--field) 78%,var(--blob-pink));transform:translateY(-4px) scale(1.035);box-shadow:0 10px 22px -17px color-mix(in srgb,var(--ink) 70%,transparent);}
.type-option:hover .type-icon{color:var(--ink);filter:drop-shadow(0 3px 4px color-mix(in srgb,var(--blob-pink) 55%,transparent));}
.type-option:hover .type-icon svg .icon-draw{transform:rotate(-5deg) scale(1.04);}
.type-option:hover .type-icon svg .icon-fill{transform:translateY(-2px) scale(1.18) rotate(-8deg);}
.type-option.active{background:var(--ink);border-color:var(--ink);transform:translateY(-2px) scale(1.03);}
.type-option.active .type-icon,.type-option.active .type-option-label{color:var(--ink-contrast);}
.type-option.active .type-icon svg .icon-fill{transform:scale(1.12);}
.type-option:focus-visible{outline:2px solid color-mix(in srgb,var(--blob-pink) 75%,var(--ink));outline-offset:3px;}
.type-option:active,.type-option.active:active{transform:translateY(0) scale(.96);transition-duration:.08s;}
.type-picker:has(.type-option.active) .type-option.active:hover{transform:translateY(-5px) scale(1.06);box-shadow:0 13px 24px -16px color-mix(in srgb,var(--ink) 78%,transparent);}
.api-key-app-icon{display:inline-grid;place-items:center;width:19px;height:19px;flex:0 0 19px;margin-right:2px;color:var(--muted);transition:color .2s,transform .28s cubic-bezier(.2,1.5,.4,1),filter .2s;}
.api-key-app-icon svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;overflow:visible;}
.key-list-card:hover .api-key-app-icon,.api-key-detail-view .key-card-top:hover .api-key-app-icon{color:var(--ink);transform:translateY(-2px) rotate(-8deg) scale(1.14);filter:drop-shadow(0 2px 3px color-mix(in srgb,var(--blob-pink) 65%,transparent));}
.api-key-modal .modal-title{display:flex;align-items:center;gap:.65rem;margin-bottom:.35rem;font-size:1.3rem;}
.api-key-modal .modal-title-icon{display:grid;place-items:center;width:38px;height:38px;border:1px solid color-mix(in srgb,var(--blob-pink) 30%,var(--line));border-radius:13px;background:linear-gradient(145deg,color-mix(in srgb,var(--blob-pink) 20%,var(--card)),color-mix(in srgb,var(--blob-sage) 28%,var(--card)));color:var(--ink);}
.api-key-modal .modal-title-icon svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.api-key-modal .modal-title-icon svg{overflow:visible;}
.api-key-modal .panel-sub{margin-bottom:1.15rem!important;}
.api-key-modal .modal-actions .btn{position:relative;overflow:hidden;min-height:44px;transition:transform .24s cubic-bezier(.2,1.4,.4,1),box-shadow .24s,background .2s,border-color .2s;}
.api-key-modal .modal-actions .btn::after{position:absolute;top:-80%;left:-45%;width:35%;height:260%;content:'';background:linear-gradient(90deg,transparent,rgba(255,255,255,.24),transparent);transform:translateX(-180%) rotate(18deg);transition:transform .55s cubic-bezier(.2,.8,.2,1);pointer-events:none;}
.api-key-modal .modal-actions .btn:hover{transform:translateY(-3px) scale(1.025);box-shadow:0 11px 22px -15px color-mix(in srgb,var(--ink) 76%,transparent);}
.api-key-modal .modal-actions .btn:hover::after{transform:translateX(480%) rotate(18deg);}
.api-key-modal .modal-actions .btn:active{transform:translateY(0) scale(.97);transition-duration:.08s;}
.api-key-modal .modal-actions .btn-dark:hover{background:color-mix(in srgb,var(--ink) 83%,var(--blob-pink));}
.api-key-modal .modal-actions .btn-outline:hover{border-color:color-mix(in srgb,var(--ink) 30%,var(--line));}
.api-key-modal .type-option{animation:apiTypeTileIn .42s cubic-bezier(.2,1.3,.35,1) both;}
.api-key-modal .type-option:nth-child(2){animation-delay:.035s;}.api-key-modal .type-option:nth-child(3){animation-delay:.07s;}.api-key-modal .type-option:nth-child(4){animation-delay:.105s;}.api-key-modal .type-option:nth-child(5){animation-delay:.14s;}
@keyframes apiTypeTileIn{from{opacity:0;transform:translateY(12px) scale(.9);}to{opacity:1;transform:translateY(0) scale(1);}}
@media(prefers-reduced-motion:reduce){.api-key-modal .type-option,.api-key-modal .modal-actions .btn,.type-icon,.type-icon svg .icon-draw,.type-icon svg .icon-fill,.api-key-app-icon{animation:none!important;transition:none!important;}}

/* --- модалка подтверждения (замена window.confirm) --- */
.modal-overlay.confirm-active{isolation:isolate;overflow:hidden;}
.modal-overlay.confirm-active::before{content:'';position:absolute;inset:-35%;z-index:0;pointer-events:none;background:radial-gradient(ellipse at 22% 34%,rgba(226,86,79,.28),transparent 38%),radial-gradient(ellipse at 76% 63%,rgba(233,164,158,.3),transparent 40%),radial-gradient(ellipse at 55% 12%,rgba(201,138,43,.17),transparent 34%);filter:blur(24px);animation:confirmAurora 9s ease-in-out infinite alternate;}
.modal-overlay.confirm-active::after{content:'';position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 28%,rgba(24,20,16,.17) 100%);animation:confirmBackdropPulse 4.8s ease-in-out infinite;}
.modal-overlay.confirm-active .modal-box{animation:confirmCardIn .42s cubic-bezier(.2,1.25,.4,1) both;}
.confirm-ico{position:relative;isolation:isolate;width:58px;height:58px;border-radius:19px;background:linear-gradient(135deg,#fff3f1,#fbeceb,#fff5e8);background-size:200% 200%;color:var(--red);display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;box-shadow:0 12px 26px -15px rgba(226,86,79,.62);animation:confirmIconGlow 5s ease-in-out infinite;}
.confirm-ico::before{content:'';position:absolute;inset:-7px;z-index:-1;border:1px solid rgba(226,86,79,.34);border-radius:24px;animation:confirmRing 2.3s cubic-bezier(.2,.7,.3,1) infinite;}
.confirm-ico::after{content:'';position:absolute;inset:-15px;z-index:-2;border:1px solid rgba(226,86,79,.16);border-radius:30px;animation:confirmRing 2.3s .55s cubic-bezier(.2,.7,.3,1) infinite;}
.confirm-ico .cico{width:25px;height:25px;filter:drop-shadow(0 4px 5px rgba(175,48,42,.24));animation:confirmWarning 2.7s ease-in-out infinite;}
.confirm-ico .cico-warn{clip-path:polygon(50% 3%,98% 94%,2% 94%);}
.confirm-ico .cico-warn::before{left:47%;top:38%;width:2px;height:6px;background:#fff;}
.confirm-ico .cico-warn::after{left:47%;top:72%;width:2px;height:2px;background:#fff;}
.confirm-desc{text-align:center;color:var(--muted);font-size:.86rem;line-height:1.55;margin:.4rem 0 1.4rem;}
.confirm-active .modal-title{animation:confirmTextIn .34s .08s both;}
.confirm-active .confirm-desc{animation:confirmTextIn .34s .14s both;}
.confirm-active .modal-actions{animation:confirmTextIn .34s .2s both;}
@keyframes confirmAurora{0%{transform:translate3d(-3%,1%,0) rotate(0deg) scale(.96);}50%{transform:translate3d(3%,-2%,0) rotate(8deg) scale(1.04);}100%{transform:translate3d(-1%,3%,0) rotate(-6deg) scale(1.08);}}
@keyframes confirmBackdropPulse{0%,100%{opacity:.55;}50%{opacity:1;}}
@keyframes confirmCardIn{from{opacity:0;transform:translateY(20px) scale(.94);}to{opacity:1;transform:translateY(0) scale(1);}}
@keyframes confirmIconGlow{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}
@keyframes confirmRing{0%{opacity:.7;transform:scale(.84);}80%,100%{opacity:0;transform:scale(1.32);}}
@keyframes confirmWarning{0%,100%{transform:translateY(0) rotate(0) scale(1);}18%{transform:translateY(-2px) rotate(-5deg) scale(1.08);}36%{transform:translateY(0) rotate(5deg) scale(1.08);}54%{transform:translateY(-1px) rotate(-3deg) scale(1.04);}72%{transform:translateY(0) rotate(0) scale(1);}}
@keyframes confirmTextIn{from{opacity:0;transform:translateY(7px);}to{opacity:1;transform:translateY(0);}}

/* --- анимация появления строк лога --- */
@keyframes logRowIn{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:translateY(0);}}
.log-row{opacity:0;animation:logRowIn .38s cubic-bezier(.22,1,.36,1) forwards;}

.empty-box{text-align:center;padding:2.4rem 1rem;color:var(--muted);}
.empty-box .title{font-weight:700;color:var(--ink);margin-bottom:.3rem;font-size:.95rem;}
.empty-box .desc{font-size:.83rem;line-height:1.5;}

.subscription-empty-state{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;text-align:center;padding:2.2rem 1rem 0.5rem;}
.subscription-empty-state .plus-emoji{width:72px;height:72px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2rem;background:linear-gradient(135deg,#fff4d7,#f9d9d1);border:1px solid #f3d4b8;box-shadow:0 15px 35px -18px rgba(255,128,66,.45);}
.subscription-empty-state .plus-title{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(1.7rem, 3vw, 2.4rem);letter-spacing:-.06em;line-height:1.05;}
.subscription-empty-state .plus-desc{max-width:560px;color:var(--muted);font-size:.9rem;line-height:1.6;}
.subscription-toolbar{display:flex;flex-wrap:wrap;justify-content:center;gap:.7rem;margin-top:.4rem;}
.subscription-status-card{--status-accent:#87918d;position:relative;isolation:isolate;display:grid;grid-template-columns:72px minmax(0,1fr) auto;align-items:center;gap:1.1rem;min-height:150px;overflow:hidden;padding:1.35rem 1.5rem;border:1px solid color-mix(in srgb,var(--status-accent) 24%,var(--line));border-radius:24px;background:linear-gradient(130deg,color-mix(in srgb,var(--card) 90%,white),var(--card));box-shadow:0 16px 38px -30px rgba(24,20,16,.52);transform:translateZ(0);transition:transform .38s cubic-bezier(.22,1,.36,1),box-shadow .38s ease,border-color .3s ease;animation:subscriptionCardEnter .58s cubic-bezier(.22,1,.36,1) both;}
.subscription-status-card::before{position:absolute;inset:0;z-index:-1;content:'';background:radial-gradient(circle at var(--pointer-x,82%) var(--pointer-y,18%),color-mix(in srgb,var(--status-accent) 28%,transparent),transparent 38%),radial-gradient(ellipse at 8% 110%,color-mix(in srgb,var(--status-accent) 17%,transparent),transparent 48%);opacity:.8;transition:opacity .35s ease;pointer-events:none;}
.subscription-status-card::after{position:absolute;top:-65%;left:-65%;z-index:0;width:42%;height:230%;content:'';background:linear-gradient(90deg,transparent,rgba(255,255,255,.62),transparent);opacity:0;transform:rotate(18deg);pointer-events:none;}
.subscription-status-card.none{--status-accent:#87918d;}
.subscription-status-card.plus{--status-accent:#cf8950;background:linear-gradient(125deg,#fffaf2 0%,#fff0df 54%,#fbe4dc 100%);}
.subscription-status-card.pro{--status-accent:#7968d8;background:linear-gradient(125deg,#f6f2ff 0%,#e9e3ff 52%,#e0edff 100%);}
.subscription-status-card:hover{transform:translateY(-4px) scale(1.006);border-color:color-mix(in srgb,var(--status-accent) 48%,var(--line));box-shadow:0 24px 48px -28px color-mix(in srgb,var(--status-accent) 48%,transparent),0 0 0 1px rgba(255,255,255,.6) inset;}
.subscription-status-card:hover::before{opacity:1;}
.subscription-status-card:hover::after{opacity:1;animation:subscriptionStatusShine .9s cubic-bezier(.18,.67,.3,1) both;}
.subscription-status-orb{position:relative;isolation:isolate;display:grid;place-items:center;width:68px;height:68px;border:1px solid rgba(255,255,255,.76);border-radius:50%;background:radial-gradient(circle at 29% 23%,rgba(255,255,255,.98) 0 4%,transparent 25%),linear-gradient(145deg,color-mix(in srgb,var(--status-accent) 22%,white),var(--status-accent) 58%,color-mix(in srgb,var(--status-accent) 55%,#5574d8));box-shadow:0 13px 28px -14px color-mix(in srgb,var(--status-accent) 86%,transparent),inset 0 1px 0 rgba(255,255,255,.8);animation:subscriptionOrbFloat 5.2s ease-in-out infinite;}
.subscription-status-orb::before{position:absolute;inset:-7px;border:1px solid color-mix(in srgb,var(--status-accent) 38%,transparent);border-radius:50%;content:'';animation:subscriptionOrbOrbit 9s linear infinite;}
.subscription-status-orb::after{position:absolute;inset:8px;border:1px solid rgba(255,255,255,.3);border-radius:50%;content:'';}
.subscription-status-orb-symbol{position:relative;z-index:1;color:#fff;text-shadow:0 2px 10px color-mix(in srgb,var(--status-accent) 75%,transparent);font-size:1.7rem;font-weight:800;}
.subscription-status-copy{min-width:0;}
.subscription-status-eyebrow{display:flex;align-items:center;gap:.45rem;color:color-mix(in srgb,var(--status-accent) 82%,#302842);font-size:.62rem;font-weight:800;letter-spacing:.13em;text-transform:uppercase;}
.subscription-status-dot{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:var(--status-accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--status-accent) 15%,transparent);animation:subscriptionStatusPulse 2s ease-in-out infinite;}
.subscription-status-title{margin-top:.38rem;color:#211b29;font-family:'Syne',sans-serif;font-size:clamp(1.05rem,2vw,1.42rem);font-weight:800;letter-spacing:-.045em;line-height:1.15;}
.subscription-status-desc{max-width:620px;margin-top:.4rem;color:rgba(42,36,48,.72);font-size:.8rem;line-height:1.55;}
.subscription-status-badge{display:inline-flex;align-items:center;justify-content:center;gap:.4rem;padding:.52rem .72rem;border:1px solid color-mix(in srgb,var(--status-accent) 24%,transparent);border-radius:999px;background:rgba(255,255,255,.58);box-shadow:0 6px 18px -14px color-mix(in srgb,var(--status-accent) 70%,transparent);color:color-mix(in srgb,var(--status-accent) 78%,#25202b);font-size:.62rem;font-weight:800;letter-spacing:.07em;white-space:nowrap;}
.subscription-status-badge-icon{display:grid;place-items:center;width:17px;height:17px;border-radius:50%;background:color-mix(in srgb,var(--status-accent) 14%,white);font-size:.72rem;}
.subscription-actions-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:.75rem;margin-top:.85rem;}
.subscription-action-card{display:flex;min-width:0;flex-direction:column;align-items:flex-start;gap:.45rem;padding:1rem;border:1px solid var(--line);border-radius:16px;background:var(--card);}
.subscription-action-card h3{font-family:'Syne',sans-serif;font-size:.88rem;font-weight:800;}
.subscription-action-card p{flex:1;color:var(--muted);font-size:.75rem;line-height:1.5;}
.subscription-action-card .btn{width:100%;margin-top:.25rem;}
.subscription-button-icon,.subscription-button-arrow{display:none;}
@media (hover:hover) and (pointer:fine) and (min-width:901px){
  .subscription-management-card{position:relative;isolation:isolate;overflow:hidden;transform:translateZ(0);transition:transform .45s cubic-bezier(.22,1,.36,1),border-color .35s ease,box-shadow .45s ease,background-color .35s ease;}
  .subscription-management-card::before{position:absolute;inset:-65%;z-index:0;border-radius:50%;content:'';background:radial-gradient(ellipse at 35% 45%,rgba(170,157,255,.17),transparent 48%),radial-gradient(ellipse at 72% 58%,rgba(255,195,220,.16),transparent 46%);opacity:0;transform:scale(.75) rotate(-12deg);transition:opacity .4s ease;pointer-events:none;}
  .subscription-management-card::after{position:absolute;top:0;left:-75%;z-index:0;width:55%;height:1px;content:'';background:linear-gradient(90deg,transparent,rgba(255,255,255,.9),transparent);opacity:0;pointer-events:none;}
  .subscription-management-card>*{position:relative;z-index:1;}
  .subscription-management-card:hover,.subscription-management-card:focus-within{transform:translateY(-5px) scale(1.012);border-color:color-mix(in srgb,var(--ink) 20%,var(--line));box-shadow:0 18px 38px -25px rgba(28,20,42,.42),0 0 0 1px rgba(255,255,255,.3) inset;}
  .subscription-management-card:hover::before,.subscription-management-card:focus-within::before{opacity:1;animation:subscriptionCardAura 6s ease-in-out infinite alternate;}
  .subscription-management-card:hover::after,.subscription-management-card:focus-within::after{opacity:1;animation:subscriptionCardGlint 1.1s cubic-bezier(.2,.7,.3,1) both;}
  .subscription-management-card h3{transition:transform .35s cubic-bezier(.22,1,.36,1),color .3s ease;}
  .subscription-management-card:hover h3,.subscription-management-card:focus-within h3{transform:translateX(3px);}
  .subscription-action-card .subscription-interactive-button{position:relative;isolation:isolate;display:flex;align-items:center;justify-content:center;gap:.55rem;overflow:hidden;border:1px solid transparent;transform:translateZ(0);transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s ease,color .25s ease,background .35s ease,border-color .35s ease;}
  .subscription-action-card .subscription-interactive-button::before{position:absolute;inset:-40% auto -40% -55%;z-index:1;width:38%;content:'';background:linear-gradient(105deg,transparent,rgba(255,255,255,.7),transparent);transform:translateX(-220%) rotate(14deg);}
  .subscription-action-card .subscription-interactive-button::after{position:absolute;inset:0;z-index:0;border-radius:inherit;content:'';opacity:0;transition:opacity .35s ease;}
  .subscription-button-icon,.subscription-button-arrow{position:relative;z-index:2;display:inline-grid;place-items:center;flex:0 0 auto;}
  .subscription-button-icon{font-size:1rem;}
  .subscription-button-arrow{font-size:1rem;opacity:.65;transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .25s ease;}
  .subscription-profile-button{background:linear-gradient(var(--card),var(--card)) padding-box,linear-gradient(115deg,#a9a2ff,#ffc7de,#9ee5e2,#a9a2ff) border-box;background-size:100% 100%,260% 100%;animation:subscriptionButtonBorderFlow 8s linear infinite;}
  .subscription-profile-button::after{background:radial-gradient(ellipse at 50% 130%,rgba(172,157,255,.4),transparent 68%);}
  .subscription-cancel-button{background:linear-gradient(var(--card),var(--card)) padding-box,linear-gradient(115deg,#ffb2a9,#ff7181,#ffc3ab,#ff7181) border-box;background-size:100% 100%,240% 100%;animation:subscriptionButtonBorderFlow 7s linear infinite reverse;}
  .subscription-cancel-button::after{background:radial-gradient(ellipse at 50% 130%,rgba(226,86,79,.26),transparent 68%);}
  .subscription-interactive-button:hover{transform:translateY(-3px) scale(1.025);}
  .subscription-profile-button:hover{color:#51458e;box-shadow:0 12px 28px -17px rgba(133,111,239,.72),0 0 0 4px rgba(173,158,255,.13);}
  .subscription-cancel-button:hover{color:#b8333d;background-color:#fff7f5;box-shadow:0 12px 28px -17px rgba(226,86,79,.58),0 0 0 4px rgba(226,86,79,.09);}
  .subscription-interactive-button:hover::before,.subscription-interactive-button:focus-visible::before{animation:subscriptionButtonShine .85s cubic-bezier(.18,.67,.3,1) both;}
  .subscription-interactive-button:hover::after,.subscription-interactive-button:focus-visible::after{opacity:1;}
  .subscription-interactive-button:hover .subscription-button-icon{animation:subscriptionButtonIconPop .55s cubic-bezier(.2,1.5,.4,1) both;}
  .subscription-interactive-button:hover .subscription-button-arrow{transform:translateX(4px) rotate(-8deg);opacity:1;}
  .subscription-cancel-button:hover .subscription-button-icon{animation:subscriptionButtonWarning .55s ease both;}
  .subscription-interactive-button:active{transform:translateY(0) scale(.97);}
  .subscription-interactive-button:focus-visible{outline:3px solid color-mix(in srgb,var(--ink) 28%,transparent);outline-offset:4px;}
}
@keyframes subscriptionCardAura{from{transform:scale(.85) rotate(-12deg);}to{transform:scale(1.15) rotate(10deg);}}
@keyframes subscriptionCardGlint{to{left:135%;}}
@keyframes subscriptionButtonBorderFlow{to{background-position:0 0,260% 0;}}
@keyframes subscriptionButtonShine{to{transform:translateX(570%) rotate(14deg);}}
@keyframes subscriptionButtonIconPop{45%{transform:translateY(-4px) rotate(-12deg) scale(1.25);}100%{transform:translateY(0) rotate(0) scale(1);}}
@keyframes subscriptionButtonWarning{35%{transform:rotate(-14deg) scale(1.22);}70%{transform:rotate(10deg) scale(1.12);}100%{transform:rotate(0) scale(1);}}
@media(prefers-reduced-motion:reduce){.subscription-management-card,.subscription-management-card::before,.subscription-management-card::after,.subscription-management-card h3,.subscription-profile-button,.subscription-cancel-button,.subscription-action-card .subscription-interactive-button::before,.subscription-action-card .subscription-interactive-button::after,.subscription-interactive-button .subscription-button-icon,.subscription-interactive-button .subscription-button-arrow{animation:none!important;transition:none!important;}}
.subscription-subview{animation:subscriptionViewIn .28s cubic-bezier(.2,.8,.2,1) both;}
.subscription-subview[hidden]{display:none;}
.subscription-back{display:inline-flex;align-items:center;gap:.45rem;margin-bottom:1rem;padding:.65rem .9rem;border:1px solid var(--field-border);border-radius:999px;background:var(--field);color:var(--ink);font:700 .8rem Inter,sans-serif;cursor:pointer;}
.subscription-bg-tabs{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;margin-bottom:1rem;padding:4px;border:1px solid var(--field-border);border-radius:999px;background:var(--field);}
.subscription-bg-slider{position:absolute;top:4px;bottom:4px;left:4px;width:0;border-radius:999px;background:var(--ink);transition:transform .34s cubic-bezier(.22,1,.36,1),width .34s cubic-bezier(.22,1,.36,1);}
.subscription-bg-tab{position:relative;z-index:1;min-width:0;padding:.62rem .45rem;border:0;border-radius:999px;background:transparent;color:var(--muted);font:700 .76rem Inter,sans-serif;cursor:pointer;transition:color .2s;}
.subscription-bg-tab.active{color:var(--ink-contrast);}
.subscription-bg-body{min-height:170px;transition:opacity .18s,transform .18s;}
.subscription-bg-body.is-switching{opacity:0;transform:translateY(7px);}
.subscription-bg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:.8rem;}
.subscription-bg-item{min-width:0;overflow:hidden;border:1px solid var(--field-border);border-radius:16px;background:var(--field);animation:subscriptionViewIn .3s both;}
.subscription-bg-image{display:block;width:100%;height:150px;object-fit:cover;background:var(--card);}
.subscription-bg-item-body{padding:.75rem;}
.subscription-bg-name{overflow:hidden;font-size:.84rem;font-weight:800;text-overflow:ellipsis;white-space:nowrap;}
.subscription-bg-meta{margin-top:.25rem;overflow:hidden;color:var(--muted);font-size:.7rem;text-overflow:ellipsis;white-space:nowrap;}
.subscription-bg-actions{display:flex;gap:.4rem;margin-top:.65rem;}
.subscription-bg-actions .btn{min-width:0;flex:1;padding:8px 9px;font-size:.72rem;white-space:normal;}
.subscription-bg-moderate{width:100%;margin-top:.55rem;padding:8px 10px;border:1px solid #f0deb6;border-radius:10px;background:#fbf1e0;color:#8a5b17;font:800 .72rem Inter,sans-serif;cursor:pointer;}
.subscription-bg-moderate:hover{background:#f7e7c7;}
.profile-bg-mod-preview{display:block;width:100%;max-height:240px;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--field-border);border-radius:14px;background:var(--field);margin-bottom:.9rem;}
.profile-bg-mod-meta{margin:-.55rem 0 .85rem;color:var(--muted);font-size:.75rem;line-height:1.5;}
.subscription-bg-toolbar{display:flex;justify-content:flex-end;margin:-.15rem 0 .75rem;}
.subscription-bg-add{display:inline-flex;align-items:center;gap:.45rem;padding:.65rem .95rem;border:1px solid color-mix(in srgb,var(--ink) 16%,var(--line));border-radius:12px;background:var(--ink);color:var(--ink-contrast);font:700 .78rem Inter,sans-serif;cursor:pointer;box-shadow:0 8px 18px -13px rgba(0,0,0,.45);transition:transform .18s,opacity .18s,box-shadow .18s;}
.subscription-bg-add:hover{opacity:.92;transform:translateY(-1px);box-shadow:0 11px 20px -13px rgba(0,0,0,.48);}
.subscription-bg-add:active{transform:scale(.98);}
.subscription-bg-add[hidden]{display:none;}
.profile-bg-file-input{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;clip-path:inset(50%);}
.profile-bg-file-picker{display:flex;align-items:center;gap:.8rem;width:100%;padding:.8rem;border:1px dashed var(--field-border);border-radius:14px;background:var(--field);cursor:pointer;transition:border-color .18s,background .18s,transform .18s;}
.profile-bg-file-picker:hover,.profile-bg-file-picker:focus-within{border-color:color-mix(in srgb,var(--ink) 38%,var(--field-border));background:color-mix(in srgb,var(--field) 65%,var(--card));}
.profile-bg-file-picker.is-dragging{border-color:var(--ink);border-style:solid;background:color-mix(in srgb,var(--field) 45%,var(--card));box-shadow:0 0 0 4px color-mix(in srgb,var(--ink) 9%,transparent);}
.profile-bg-file-picker:active{transform:scale(.995);}
.profile-bg-file-icon{display:grid;place-items:center;width:42px;height:42px;flex:0 0 42px;border:1px solid var(--field-border);border-radius:12px;background:var(--card);color:var(--ink);font-size:1.1rem;}
.profile-bg-file-copy{min-width:0;flex:1;}
.profile-bg-file-title{font-size:.8rem;font-weight:800;color:var(--ink);}
.profile-bg-file-name{display:block;overflow:hidden;margin-top:.2rem;color:var(--muted);font-size:.7rem;text-overflow:ellipsis;white-space:nowrap;}
.profile-bg-file-choose{flex:0 0 auto;padding:.5rem .65rem;border:1px solid var(--field-border);border-radius:9px;background:var(--card);color:var(--ink);font-size:.68rem;font-weight:800;}
.profile-bg-file-input:focus-visible+.profile-bg-file-picker{outline:3px solid color-mix(in srgb,var(--ink) 22%,transparent);outline-offset:2px;}
.profile-bg-preview{display:none;position:relative;overflow:hidden;margin-top:.65rem;border:1px solid var(--field-border);border-radius:14px;background:var(--field);animation:subscriptionViewIn .24s ease both;}
.profile-bg-preview.visible{display:block;}
.profile-bg-preview img{display:block;width:100%;max-height:220px;aspect-ratio:16/7;object-fit:cover;}
.profile-bg-preview-label{position:absolute;right:.55rem;bottom:.55rem;padding:.35rem .55rem;border:1px solid rgba(255,255,255,.25);border-radius:999px;background:rgba(20,18,16,.68);color:#fff;font-size:.62rem;font-weight:800;backdrop-filter:blur(8px);}
.subscription-bg-skeleton{min-height:228px;overflow:hidden;border:1px solid var(--field-border);border-radius:16px;background:linear-gradient(100deg,var(--field) 20%,color-mix(in srgb,var(--card) 72%,var(--field)) 42%,var(--field) 64%);background-size:220% 100%;animation:subscriptionShimmer 1.35s ease-in-out infinite;}
.subscription-bg-loading{display:flex;align-items:center;justify-content:center;gap:.65rem;padding:1.1rem;color:var(--muted);font-size:.8rem;}
.subscription-bg-spinner{width:18px;height:18px;border:2px solid var(--field-border);border-top-color:var(--ink);border-radius:50%;animation:spin .7s linear infinite;}
.subscription-result{display:flex;flex-direction:column;align-items:center;gap:.7rem;padding:1.2rem .4rem;text-align:center;}
.subscription-result-emoji{font-size:2.4rem;line-height:1;animation:subscriptionEmojiPop .7s cubic-bezier(.2,1.7,.4,1) both;}
.subscription-result-title{font-family:'Syne',sans-serif;font-size:1.1rem;font-weight:800;}
.subscription-result-copy{max-width:360px;color:var(--muted);font-size:.82rem;line-height:1.55;}
@keyframes subscriptionCardEnter{from{opacity:0;transform:translateY(12px) scale(.985);}to{opacity:1;transform:translateY(0) scale(1);}}
@keyframes subscriptionStatusShine{to{left:135%;}}
@keyframes subscriptionOrbFloat{0%,100%{transform:translateY(0) rotate(-5deg);}50%{transform:translateY(-5px) rotate(5deg);}}
@keyframes subscriptionOrbOrbit{to{transform:rotate(360deg);}}
@keyframes subscriptionStatusPulse{0%,100%{box-shadow:0 0 0 4px color-mix(in srgb,var(--status-accent) 14%,transparent);}50%{box-shadow:0 0 0 7px color-mix(in srgb,var(--status-accent) 5%,transparent);}}
@keyframes subscriptionViewIn{from{opacity:0;transform:translateY(9px);}to{opacity:1;transform:translateY(0);}}
@keyframes subscriptionShimmer{to{background-position:-220% 0;}}
@keyframes subscriptionEmojiPop{0%{opacity:0;transform:scale(.25) rotate(-24deg);}65%{opacity:1;transform:scale(1.22) rotate(7deg);}100%{transform:scale(1) rotate(0);}}
@media(max-width:560px){.subscription-status-card{grid-template-columns:50px minmax(0,1fr);gap:.8rem;min-height:0;padding:1rem;border-radius:19px;}.subscription-status-orb{width:48px;height:48px;}.subscription-status-orb::before{inset:-5px;}.subscription-status-orb-symbol{font-size:1.3rem;}.subscription-status-title{font-size:1rem;}.subscription-status-desc{font-size:.74rem;}.subscription-status-badge{grid-column:2;justify-self:start;margin-top:-.1rem;padding:.42rem .62rem;font-size:.58rem;}}
@media(max-width:440px){.subscription-bg-grid{grid-template-columns:1fr;}.subscription-bg-image{height:180px;}.subscription-bg-tab{font-size:.7rem;padding-inline:.2rem;}.subscription-action-card{padding:.9rem;}}
@media(prefers-reduced-motion:reduce){.subscription-status-card,.subscription-status-card::after,.subscription-status-orb,.subscription-status-orb::before,.subscription-status-dot,.subscription-bg-skeleton,.subscription-bg-spinner,.subscription-result-emoji{animation:none!important;}.subscription-status-card,.subscription-status-card::before,.subscription-status-card::after,.subscription-status-orb,.subscription-status-orb::before,.subscription-bg-slider,.subscription-bg-body{transition:none!important;}}
@media(prefers-reduced-motion:reduce){.modal-overlay.confirm-active::before,.modal-overlay.confirm-active::after,.confirm-active .modal-box,.confirm-ico,.confirm-ico::before,.confirm-ico::after,.confirm-ico .cico,.confirm-active .modal-title,.confirm-active .confirm-desc,.confirm-active .modal-actions,.author-modal-banner,.author-modal-identity .author-modal-avatar,.author-modal-name,.author-modal-actions .btn{animation:none;}}
.plus-action{padding:13px 18px;border:none;border-radius:999px;background:linear-gradient(120deg,#e2914f,#e2564f);color:#fff;font-family:'Inter',sans-serif;font-size:.9rem;font-weight:800;cursor:pointer;box-shadow:0 15px 28px -16px rgba(226,86,79,.5);transition:transform .16s ease, opacity .2s ease, box-shadow .2s ease;}
.plus-action:hover{opacity:.96;transform:translateY(-1px);box-shadow:0 18px 30px -16px rgba(226,86,79,.55);}
.plus-action.secondary{background:var(--field);border:1px solid var(--field-border);color:var(--ink);box-shadow:none;}
.plus-action.secondary:hover{background:var(--card);}

.loader{color:var(--muted);font-size:.85rem;padding:1rem 0;}

.game-card{display:flex;align-items:center;gap:.9rem;padding:1rem 1.1rem;border-radius:16px;background:var(--field);border:1px solid var(--field-border);}
.game-ico{width:42px;height:42px;border-radius:12px;background:var(--card);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--ink);}
.game-ico .cico{transform:scale(1.6);}
.game-name{font-weight:700;font-size:.9rem;}
.game-profiles{font-size:.78rem;color:var(--muted);margin-top:2px;}

.item-card{display:flex;align-items:center;gap:.8rem;padding:.85rem 1rem;border-radius:14px;background:var(--field);border:1px solid var(--field-border);}
.item-ico{width:34px;height:34px;border-radius:9px;background:var(--card);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--ink);}
.item-ico .cico{transform:scale(1.25);}

.token-box{display:flex;align-items:center;gap:.6rem;padding:.9rem 1rem;background:var(--field);border:1px dashed var(--field-border);border-radius:14px;font-family:monospace;font-size:1.15rem;font-weight:700;letter-spacing:2px;justify-content:center;}

.ticket-chip{display:inline-flex;align-items:center;padding:6px 13px;border-radius:100px;background:var(--field);border:1px solid var(--field-border);font-size:.78rem;font-weight:700;cursor:pointer;color:var(--ink);transition:border-color .15s, background .15s;}
.ticket-chip:hover{border-color:color-mix(in srgb, var(--ink) 35%, var(--field-border));background:var(--field);}

.timeline{display:flex;flex-direction:column;}
.timeline-item{position:relative;padding-left:20px;padding-bottom:1rem;}
.timeline-item:last-child{padding-bottom:0;}
.timeline-item::before{content:'';position:absolute;left:2px;top:4px;width:8px;height:8px;border-radius:50%;background:var(--ink);}
.timeline-item::after{content:'';position:absolute;left:5.5px;top:12px;bottom:-2px;width:2px;background:var(--line);}
.timeline-item:last-child::after{display:none;}
.timeline-date{font-size:.72rem;color:var(--muted);margin-bottom:2px;}
.timeline-text{font-size:.85rem;font-weight:600;}
.timeline-actions{display:flex;gap:.4rem;margin-top:.35rem;}
.timeline-mini-btn{font-size:.68rem;font-weight:700;padding:4px 9px;border-radius:8px;border:1px solid var(--field-border);background:var(--field);color:var(--ink);cursor:pointer;}
.timeline-mini-btn:hover{border-color:color-mix(in srgb, var(--ink) 35%, var(--field-border));}
.timeline-mini-btn.danger{color:var(--red);border-color:#f3d3d1;}
.timeline-mini-btn.danger:hover{background:#fbeceb;}

.admin-table{width:100%;border-collapse:collapse;font-size:.84rem;}
.section-divider{height:1px;background:var(--line);margin:1.5rem 0;}
.admin-table th{text-align:left;font-size:.68rem;text-transform:uppercase;letter-spacing:.6px;color:var(--muted);padding:.6rem .5rem;border-bottom:1px solid var(--line);}
.admin-table td{padding:.65rem .5rem;border-bottom:1px solid var(--line);}
.admin-table tr:last-child td{border-bottom:none;}
.admin-user-row{cursor:pointer;transition:background .15s;}
.admin-user-row:hover{background:color-mix(in srgb,var(--field) 65%,transparent);}
.admin-user-id{color:var(--muted);font-size:.72rem;}
.admin-user-edit{display:flex;align-items:center;gap:.45rem;}
.admin-user-edit .field-input{min-width:0;}
.admin-user-pencil{display:grid;place-items:center;width:31px;height:31px;flex:0 0 31px;border:1px solid var(--field-border);border-radius:9px;background:var(--field);color:var(--ink);cursor:pointer;}
.admin-user-telegram-pill{display:inline-flex;align-items:center;gap:.4rem;max-width:100%;padding:.35rem .55rem;border:1px solid var(--field-border);border-radius:999px;background:var(--field);font-size:.75rem;font-weight:700;}
.admin-user-telegram-remove{display:grid;place-items:center;width:19px;height:19px;border:0;border-radius:50%;background:color-mix(in srgb,var(--red) 12%,var(--field));color:var(--red);font-size:.9rem;line-height:1;cursor:pointer;}
.admin-user-modal-fields{display:flex;flex-direction:column;gap:1rem;}
.admin-user-modal-field{display:flex;flex-direction:column;gap:.4rem;}
.admin-user-modal-label{color:var(--muted);font-size:.68rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;}
.admin-user-modal-id{font-size:.92rem;font-weight:700;}
.admin-user-select{width:100%;min-height:44px;padding:.65rem .8rem;border:1px solid var(--field-border);border-radius:12px;background:var(--field);color:var(--ink);font:600 .85rem Inter,sans-serif;}
.admin-user-modal-actions{display:flex;gap:.6rem;margin-top:1.25rem;}
.admin-user-modal-actions .btn{flex:1;}

/* --- красивый тонкий скроллбар вместо системного --- */
.scroll-area{overflow-y:auto;overflow-x:hidden;}
.scroll-area,
.modal-box,
body{
  scrollbar-width:thin;
  scrollbar-color:var(--muted) transparent;
}
.scroll-area::-webkit-scrollbar,
.modal-box::-webkit-scrollbar,
body::-webkit-scrollbar{
  width:7px;height:7px;
}
.scroll-area::-webkit-scrollbar-track,
.modal-box::-webkit-scrollbar-track,
body::-webkit-scrollbar-track{
  background:transparent;
}
.scroll-area::-webkit-scrollbar-thumb,
.modal-box::-webkit-scrollbar-thumb,
body::-webkit-scrollbar-thumb{
  background-color:var(--field-border);
  border-radius:100px;
  border:1px solid transparent;
  background-clip:padding-box;
}
.scroll-area:hover::-webkit-scrollbar-thumb,
.modal-box:hover::-webkit-scrollbar-thumb,
body:hover::-webkit-scrollbar-thumb{
  background-color:var(--muted);
}

/* --- tabs --- */
.tabs{position:relative;display:flex;gap:.4rem;background:var(--field);border:1px solid var(--field-border);padding:4px;border-radius:100px;margin-bottom:1.1rem;width:fit-content;}
.tabs-slider{position:absolute;top:4px;bottom:4px;left:4px;width:0;border-radius:100px;background:var(--ink);transition:transform .32s cubic-bezier(.65,0,.35,1), width .32s cubic-bezier(.65,0,.35,1);z-index:0;}
.tab-btn{position:relative;z-index:1;padding:8px 16px;border-radius:100px;border:none;background:none;font-family:'Inter',sans-serif;font-size:.8rem;font-weight:700;color:var(--muted);cursor:pointer;transition:color .2s .05s;}
.tab-btn.active{background:none;color:var(--ink-contrast);}
.udg-tabs{margin-bottom:1.5rem;}
.udgtab-panel{display:none;}
.udgtab-panel.active{display:block;animation:fadeUp .24s ease both;}
.udgtab-panel[hidden]{display:none;}
.udg-balance-card{position:relative;display:flex;align-items:center;justify-content:space-between;min-height:164px;overflow:hidden;padding:1.5rem 1.7rem;border:1px solid color-mix(in srgb,var(--blob-pink) 35%,var(--line));border-radius:22px;background:linear-gradient(120deg,color-mix(in srgb,var(--blob-pink) 27%,var(--card)),color-mix(in srgb,var(--blob-sage) 34%,var(--card)));}
.udg-balance-card::after{content:'';position:absolute;width:220px;height:220px;right:44px;top:-145px;border-radius:50%;background:color-mix(in srgb,var(--blob-pink) 34%,transparent);filter:blur(3px);}
.udg-balance-copy,.udg-coin-mark{position:relative;z-index:1;}
.udg-state-kicker{display:block;font-size:.65rem;font-weight:800;letter-spacing:1.4px;color:var(--muted);}
.udg-balance-label{margin-top:.5rem;font-family:'Syne',sans-serif;font-size:1rem;font-weight:700;}
.udg-balance-value{margin-top:.2rem;font-family:'Syne',sans-serif;font-size:clamp(1.8rem,4vw,2.5rem);font-weight:800;letter-spacing:-1.5px;line-height:1.15;}
.udg-coin-mark{display:grid;place-items:center;width:72px;height:72px;border:1px solid color-mix(in srgb,var(--amber) 35%,transparent);border-radius:50%;background:linear-gradient(145deg,#ffe3a2,#e9a44f);box-shadow:0 12px 26px -15px rgba(135,82,20,.55);color:#fff;font-family:'Syne',sans-serif;font-size:1.8rem;font-weight:800;}
.udg-inventory-head{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin:1.8rem 0 .8rem;}
.udg-inventory-state,.udg-workspace-state{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:210px;padding:1.5rem;text-align:center;border:1px dashed var(--field-border);border-radius:18px;background:color-mix(in srgb,var(--field) 62%,transparent);}
.udg-inventory-icon,.udg-state-mark{display:grid;place-items:center;width:48px;height:48px;margin-bottom:.85rem;border:1px solid var(--field-border);border-radius:15px;background:var(--card);color:var(--muted);}
.udg-inventory-icon .cico{transform:scale(1.4);}
.udg-state-mark{font-family:'Syne',sans-serif;font-size:1.45rem;font-weight:800;}
.udg-workspace-state .udg-state-kicker{margin-bottom:.55rem;}
.udg-workspace-state .title,.udg-inventory-state .title{font-weight:800;color:var(--ink);font-size:.98rem;}
.udg-workspace-state .desc,.udg-inventory-state .desc{max-width:380px;margin-top:.35rem;font-size:.84rem;line-height:1.55;color:var(--muted);}
.udg-exchange-shell{padding:1.1rem 0 .2rem;}
.udg-exchange-head{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;}
.udg-exchange-brand{display:flex;align-items:center;gap:.9rem;}
.udg-exchange-name{margin-top:.3rem;font-size:1.05rem;font-weight:700;color:var(--ink);}
.udg-exchange-pill{display:inline-flex;align-items:center;gap:.4rem;padding:.32rem .75rem;border-radius:999px;background:color-mix(in srgb,var(--sage) 20%,var(--card));color:var(--success);font-weight:700;font-size:.72rem;border:1px solid color-mix(in srgb,var(--sage) 45%,var(--line));}
.udg-exchange-price{margin-top:1.1rem;font-family:'Syne',sans-serif;font-size:clamp(2rem,4vw,3.1rem);font-weight:800;letter-spacing:-1.6px;line-height:1.15;color:var(--ink);}
.udg-exchange-meta{margin-top:.4rem;color:var(--muted);font-size:.95rem;}
.udg-exchange-meta .up{color:var(--success);}
.udg-exchange-meta .down{color:var(--danger);}
.udg-exchange-actions{display:flex;gap:.65rem;flex-wrap:wrap;margin-top:1rem;}
.udg-exchange-actions .btn{min-width:130px;}
.btn-exchange-buy{background:linear-gradient(135deg,#138c58,#29bd78);color:#fff;box-shadow:0 9px 20px -13px rgba(18,145,88,.8);}
.btn-exchange-buy:hover{filter:brightness(1.06);}
.btn-exchange-sell{background:linear-gradient(135deg,#d83e50,#f06470);color:#fff;box-shadow:0 9px 20px -13px rgba(220,65,82,.75);}
.btn-exchange-sell:hover{filter:brightness(1.06);}
.exchange-trade-input-wrap{position:relative;margin-top:.1rem;}
.exchange-trade-input{height:58px;padding:0 64px 0 16px;border-radius:15px;background:color-mix(in srgb,var(--field) 88%,var(--card));font-family:'Syne',sans-serif;font-size:1.2rem;font-weight:700;letter-spacing:.02em;transition:border-color .18s,box-shadow .18s,background .18s;}
.exchange-trade-input:focus{border-color:color-mix(in srgb,var(--ink) 42%,var(--field-border));background:var(--card);box-shadow:0 0 0 4px color-mix(in srgb,var(--ink) 10%,transparent);}
.exchange-trade-input::-webkit-inner-spin-button,.exchange-trade-input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0;}
.exchange-trade-input{-moz-appearance:textfield;appearance:textfield;}
.exchange-trade-unit{position:absolute;top:50%;right:12px;transform:translateY(-50%);padding:.38rem .58rem;border:1px solid var(--field-border);border-radius:9px;background:var(--card);color:var(--muted);font-size:.72rem;font-weight:800;pointer-events:none;}
.exchange-trade-preview{margin-top:.8rem;padding:.85rem 1rem;border:1px solid var(--field-border);border-radius:14px;background:var(--field);color:var(--muted);font-size:.84rem;line-height:1.7;}
.exchange-trade-preview b{color:var(--ink);font-weight:800;}
.udg-exchange-fee{margin-top:.65rem;color:var(--muted);font-size:.76rem;}
.udg-chart-panel{margin-top:1.25rem;border:1px solid var(--field-border);border-radius:18px;background:linear-gradient(180deg,color-mix(in srgb,var(--card) 92%,transparent),color-mix(in srgb,var(--field) 82%,transparent));overflow:hidden;}
.udg-chart{position:relative;height:300px;padding:.65rem .1rem .2rem;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:var(--field-border) transparent;}
.udg-chart-hint{margin:.45rem .25rem 0;color:var(--muted);font-size:.72rem;}
.udg-chart svg{display:block;width:100%;height:100%;}
.udg-chart-tooltip{display:none;position:absolute;z-index:3;width:max-content;max-width:min(230px,calc(100% - 16px));padding:.75rem .85rem;border:1px solid color-mix(in srgb,var(--ink) 12%,var(--line));border-radius:14px;background:color-mix(in srgb,var(--card) 94%,transparent);box-shadow:0 14px 32px -16px rgba(0,0,0,.6);backdrop-filter:blur(12px);pointer-events:none;}
.udg-chart-tooltip.active{display:block;animation:fadeUp .14s ease both;}
.udg-chart-tooltip-time{color:var(--muted);font-size:.67rem;font-weight:700;}
.udg-chart-tooltip-course{margin-top:.25rem;font-family:'Syne',sans-serif;font-size:1.05rem;font-weight:800;letter-spacing:-.03em;}
.udg-chart-tooltip-change{display:inline-flex;align-items:center;gap:.25rem;margin-top:.25rem;padding:.2rem .45rem;border-radius:999px;font-size:.68rem;font-weight:800;}
.udg-chart-tooltip-change.up{background:#e9f6ec;color:var(--green);}
.udg-chart-tooltip-change.down{background:#fbeceb;color:var(--red);}
.udg-chart-tooltip-change.flat{background:var(--field);color:var(--muted);}
.udg-chart-tooltip-ohlc{display:grid;grid-template-columns:1fr 1fr;gap:.25rem .8rem;margin-top:.55rem;padding-top:.5rem;border-top:1px solid var(--line);color:var(--muted);font-size:.65rem;}
.udg-chart-tooltip-ohlc b{color:var(--ink);font-weight:800;}
.udg-chart-grid line{stroke:color-mix(in srgb,var(--line) 90%,transparent);stroke-width:1;}
.udg-chart-label{fill:var(--muted);font:10px Inter,sans-serif;}
.udg-chart-current{stroke:var(--muted);stroke-width:1;stroke-dasharray:4 5;opacity:.6;}
.udg-candle-wick{stroke:currentColor;stroke-width:1.7;stroke-dasharray:1;stroke-dashoffset:1;animation:udgCandleReveal .32s ease-out var(--delay) both;}
.udg-candle-body{fill:currentColor;opacity:0;transform-box:fill-box;transform-origin:center bottom;animation:udgCandleBody .3s cubic-bezier(.2,.8,.2,1) var(--delay) both;}
.udg-candle.up{color:#42bd76;}
.udg-candle.down{color:#ef5264;}
.udg-chart-line{fill:none;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:udgLineReveal 1.1s ease-out .12s forwards;}
.udg-chart-fill{fill:url(#udgChartFill);opacity:0;animation:udgAreaReveal .45s ease-out .15s forwards;}
.udg-chart-price-bg{fill:var(--card);stroke:var(--field-border);}
.udg-chart-price{fill:var(--ink);font:700 11px Inter,sans-serif;}
.udg-chart-axis{fill:var(--muted);font:10px Inter,sans-serif;}
.udg-chart-segment-highlight{stroke-width:3.5;stroke-linecap:round;filter:drop-shadow(0 0 4px currentColor);pointer-events:none;}
.udg-chart-hover-line{stroke:var(--ink);stroke-width:1;stroke-dasharray:3 4;opacity:.55;pointer-events:none;}
.udg-chart-hover-dot{stroke:var(--card);stroke-width:2;pointer-events:none;}
.udg-chart-interaction{fill:transparent;pointer-events:all;cursor:crosshair;}
.udg-candle.is-active{filter:drop-shadow(0 0 5px currentColor);}
@keyframes udgCandleReveal{from{stroke-dashoffset:1;}to{stroke-dashoffset:0;}}
@keyframes udgCandleBody{from{opacity:0;transform:scaleY(.08);}to{opacity:1;transform:scaleY(1);}}
@keyframes udgLineReveal{to{stroke-dashoffset:0;}}
@keyframes udgAreaReveal{to{opacity:.17;}}
@media(prefers-reduced-motion:reduce){.udg-candle-wick,.udg-candle-body,.udg-chart-line,.udg-chart-fill{animation-duration:.01ms;animation-delay:0ms;}}
.udg-exchange-footer{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-top:1rem;color:var(--muted);font-size:.78rem;letter-spacing:.02em;}
.udg-recent-trades{position:relative;contain:paint;margin-top:1.15rem;padding:1rem;border:1px solid color-mix(in srgb,var(--field-border) 80%,transparent);border-radius:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--card) 90%,transparent),color-mix(in srgb,var(--field) 78%,transparent));overflow:hidden;isolation:isolate;}
.udg-recent-trades::before{position:absolute;z-index:0;inset:0;width:100%;height:100%;border-radius:inherit;background:radial-gradient(ellipse at 18% 0%,color-mix(in srgb,var(--sage) 18%,transparent),transparent 62%);content:"";animation:udgTradesAura 8s ease-in-out infinite alternate;pointer-events:none;}
.udg-recent-trades>*{position:relative;z-index:1;}
.udg-recent-trades-head{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:.65rem;}
.udg-recent-trades-head h3{margin:.22rem 0 0;color:var(--ink);font-family:'Syne',sans-serif;font-size:1.05rem;letter-spacing:-.025em;}
.udg-trades-live{display:inline-flex;align-items:center;gap:.4rem;padding:.34rem .58rem;border:1px solid color-mix(in srgb,var(--success) 24%,var(--line));border-radius:999px;background:color-mix(in srgb,var(--success) 7%,var(--card));color:var(--success);font-size:.62rem;font-weight:900;letter-spacing:.12em;}
.udg-trades-live i{width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 0 0 color-mix(in srgb,var(--success) 40%,transparent);animation:udgTradesPulse 1.8s ease-out infinite;}
.udg-recent-trades-list{display:grid;gap:.42rem;}
.udg-trade-row{display:grid;grid-template-columns:36px minmax(0,1fr) auto;align-items:center;gap:.7rem;min-height:58px;padding:.55rem .65rem;border:1px solid color-mix(in srgb,var(--line) 80%,transparent);border-radius:14px;background:color-mix(in srgb,var(--card) 74%,transparent);transition:background .25s,border-color .25s,box-shadow .25s;}
.udg-trade-row:hover{border-color:color-mix(in srgb,var(--ink) 15%,var(--line));background:var(--card);box-shadow:0 8px 22px -18px color-mix(in srgb,var(--ink) 38%,transparent);}
.udg-trade-side{display:grid;place-items:center;width:34px;height:34px;border-radius:11px;font-size:1rem;font-weight:900;}
.udg-trade-row.buy .udg-trade-side{background:color-mix(in srgb,var(--success) 12%,var(--card));color:var(--success);}
.udg-trade-row.sell .udg-trade-side{background:color-mix(in srgb,var(--danger) 10%,var(--card));color:var(--danger);}
.udg-trade-main{min-width:0;}
.udg-trade-user{overflow:hidden;color:var(--ink);font-size:.78rem;font-weight:800;text-overflow:ellipsis;white-space:nowrap;}
.udg-trade-detail{margin-top:.2rem;color:var(--muted);font-size:.68rem;}
.udg-trade-amount{text-align:right;white-space:nowrap;}
.udg-trade-amount strong{display:block;color:var(--ink);font-size:.76rem;font-weight:850;}
.udg-trade-amount span{display:block;margin-top:.2rem;color:var(--muted);font-size:.63rem;}
.udg-trades-state{padding:.95rem .6rem;color:var(--muted);font-size:.78rem;text-align:center;}
@keyframes udgTradesPulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--success) 38%,transparent);}70%,100%{box-shadow:0 0 0 7px transparent;}}
@keyframes udgTradesAura{from{opacity:.42;}to{opacity:.78;}}
@keyframes udgTradeEnter{from{opacity:0;transform:translateY(12px) scale(.985);filter:blur(4px);}to{opacity:1;transform:translateY(0) scale(1);filter:blur(0);}}
@media(max-width:520px){.udg-recent-trades{padding:.8rem;border-radius:15px;}.udg-trade-row{grid-template-columns:32px minmax(0,1fr) auto;gap:.55rem;padding:.5rem;}.udg-trade-side{width:30px;height:30px;border-radius:9px;}.udg-trade-user{font-size:.73rem;}.udg-trade-detail{font-size:.62rem;}.udg-trade-amount strong{font-size:.7rem;}}
@media(prefers-reduced-motion:reduce){.udg-recent-trades::before,.udg-trades-live i{animation:none;}.udg-trade-row{transition:none;}}
.udg-my-tabs{display:flex;gap:.45rem;margin:1.5rem 0 1rem;padding:4px;border:1px solid var(--field-border);border-radius:999px;background:var(--field);width:fit-content;}
.udg-my-tab{padding:.55rem .95rem;border:0;border-radius:999px;background:transparent;color:var(--muted);font:700 .78rem Inter,sans-serif;cursor:pointer;}
.udg-my-tab.active{background:var(--card);color:var(--ink);box-shadow:0 2px 8px rgba(20,16,10,.08);}
.udg-my-panel{display:none;}
.udg-my-panel.active{display:block;animation:fadeUp .2s ease both;}
.udg-my-panel[hidden]{display:none;}
.udg-gift-toolbar{display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap;margin-bottom:1rem;}
.udg-market-controls{display:grid;grid-template-columns:minmax(220px,1.6fr) repeat(3,minmax(130px,1fr));gap:.65rem;margin:0 0 .8rem;}
.udg-market-search-wrap{position:relative;min-width:0;}
.udg-market-search-icon{position:absolute;left:13px;top:50%;width:15px;height:15px;color:var(--muted);pointer-events:none;transform:translateY(-50%);}
.udg-market-search{height:44px;padding:0 14px 0 39px;border-radius:13px;font-size:.8rem;}
.udg-market-select{width:100%;height:44px;padding:0 31px 0 12px;border:1px solid var(--field-border);border-radius:13px;background:var(--field);color:var(--ink);font:600 .76rem Inter,sans-serif;outline:none;}
.udg-market-select:focus,.udg-market-search:focus{border-color:color-mix(in srgb,var(--ink) 35%,var(--field-border));box-shadow:0 0 0 3px color-mix(in srgb,var(--ink) 10%,transparent);}
.udg-market-filter-row{display:flex;align-items:center;justify-content:space-between;gap:.65rem;margin-bottom:1rem;}
.udg-market-count{color:var(--muted);font-size:.74rem;}
.udg-market-clear{padding:5px 9px;border:1px solid var(--field-border);border-radius:999px;background:transparent;color:var(--muted);font:700 .68rem Inter,sans-serif;cursor:pointer;}
.udg-market-clear:hover{background:var(--field);color:var(--ink);}
.udg-gift-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.85rem;}
@media(max-width:720px){.udg-gift-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}
.udg-gift-card{min-width:0;overflow:hidden;border:1px solid var(--field-border);border-radius:17px;background:var(--field);transition:transform .18s,border-color .18s,box-shadow .18s;}
.udg-gift-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ink) 22%,var(--field-border));box-shadow:0 12px 24px -18px rgba(0,0,0,.4);}
.udg-gift-art{position:relative;display:grid;place-items:center;width:100%;aspect-ratio:1/1;overflow:hidden;padding:0;border:0;background:linear-gradient(145deg,#f4d4c7,#d6d9c8);cursor:pointer;}
.udg-gift-art::before{content:'';position:absolute;inset:0;background-image:var(--gift-background);background-size:cover;background-position:center;opacity:.95;}
.udg-gift-art img{position:relative;z-index:1;width:74%;height:74%;object-fit:contain;filter:drop-shadow(0 14px 14px rgba(0,0,0,.2));}
.udg-gift-no-image{position:relative;z-index:1;color:rgba(24,20,16,.55);font-family:'Syne',sans-serif;font-size:2.6rem;font-weight:800;}
.udg-gift-card-body{padding:.8rem .85rem .85rem;}
.udg-gift-card-name{font-weight:800;font-size:.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.udg-gift-card-meta{margin-top:.25rem;color:var(--muted);font-size:.7rem;line-height:1.45;}
.udg-gift-card-bottom{display:flex;align-items:center;justify-content:space-between;gap:.4rem;margin-top:.65rem;}
.udg-gift-card-price{min-width:0;overflow:hidden;text-overflow:ellipsis;font-family:'Syne',sans-serif;font-size:.88rem;font-weight:800;color:var(--ink);white-space:nowrap;}
.udg-gift-card-price span{color:var(--amber);font-size:.72rem;}
.udg-gift-market-badge{display:inline-flex;align-items:center;flex:0 0 auto;gap:.3rem;padding:.28rem .48rem;border:1px solid #cfe9d5;border-radius:999px;background:#e9f6ec;color:var(--green);font-size:.56rem;font-weight:800;letter-spacing:.035em;line-height:1;white-space:nowrap;}
.udg-gift-market-badge::before{content:'';width:5px;height:5px;border-radius:50%;background:currentColor;}
.udg-gift-price-reference{margin-top:.28rem;color:var(--muted);font-size:.67rem;}
.udg-price-range{padding:.75rem .85rem;border:1px solid var(--field-border);border-radius:12px;background:var(--field);color:var(--muted);font-size:.77rem;line-height:1.5;}
.udg-gift-card-actions{display:flex;gap:.45rem;margin-top:.65rem;}
.udg-gift-card-actions .btn{flex:1;padding:8px 10px;font-size:.7rem;}
.udg-gift-detail{display:flex;flex-direction:column;gap:.85rem;}
.udg-gift-detail-art{position:relative;display:grid;place-items:center;width:min(100%,280px);aspect-ratio:1/1;overflow:hidden;margin:0 auto;border-radius:20px;background:linear-gradient(145deg,#f4d4c7,#d6d9c8);}
.udg-gift-detail-art::before{content:'';position:absolute;inset:0;background-image:var(--gift-background);background-size:cover;background-position:center;}
.udg-gift-detail-art img{position:relative;z-index:1;width:72%;height:72%;object-fit:contain;filter:drop-shadow(0 16px 16px rgba(0,0,0,.22));}
.udg-gift-detail-title{text-align:center;font-family:'Syne',sans-serif;font-size:1.15rem;font-weight:800;}
.udg-gift-detail-uid{margin-top:-.6rem;text-align:center;color:var(--muted);font:600 .68rem ui-monospace,monospace;overflow-wrap:anywhere;}
.udg-gift-detail-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.55rem;}
.udg-gift-detail-actions .btn{display:flex;align-items:center;justify-content:center;gap:.4rem;border-radius:13px;}
.udg-gift-detail-rows{overflow:hidden;border:1px solid var(--line);border-radius:15px;background:color-mix(in srgb,var(--field) 55%,transparent);}
.udg-gift-detail-row{display:flex;justify-content:space-between;gap:1rem;padding:.72rem .8rem;border-bottom:1px solid var(--line);font-size:.78rem;}
.udg-gift-detail-row:last-child{border-bottom:0;}
.udg-gift-detail-label{color:var(--muted);}
.udg-gift-detail-value{font-weight:800;text-align:right;overflow-wrap:anywhere;}
.udg-gift-detail-value.price{color:var(--amber);}
.udg-gift-market-note{color:var(--muted);font-size:.72rem;line-height:1.5;text-align:center;}
.udg-share-preview{display:flex;align-items:center;gap:.85rem;padding:.8rem;border:1px solid var(--field-border);border-radius:15px;background:var(--field);}
.udg-share-art{position:relative;display:grid;place-items:center;width:64px;height:64px;flex:0 0 64px;overflow:hidden;border-radius:12px;background:linear-gradient(145deg,#f4d4c7,#d6d9c8);}
.udg-share-art::before{position:absolute;inset:0;background-image:var(--gift-background);background-size:cover;background-position:center;content:'';}
.udg-share-art img{position:relative;z-index:1;width:75%;height:75%;object-fit:contain;filter:drop-shadow(0 4px 5px rgba(0,0,0,.2));}
.udg-share-art span{position:relative;z-index:1;font-family:'Syne',sans-serif;font-size:1.5rem;font-weight:800;color:rgba(24,20,16,.6);}
.udg-share-copy{min-width:0;}
.udg-share-title{font-size:.84rem;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.udg-share-subtitle{margin-top:.25rem;color:var(--muted);font-size:.72rem;}
.udg-share-link{width:100%;margin-top:.9rem;padding:11px 12px;border:1px solid var(--field-border);border-radius:12px;background:var(--field);color:var(--muted);font:500 .74rem ui-monospace,monospace;outline:none;}
.udg-share-actions{display:grid;grid-template-columns:1fr 1fr;gap:.55rem;margin-top:.7rem;}
.udg-share-actions .btn{display:flex;align-items:center;justify-content:center;gap:.4rem;border-radius:12px;}
.udg-share-hint{margin-top:.7rem;color:var(--muted);font-size:.7rem;line-height:1.5;text-align:center;}
.udg-transaction-list{display:flex;flex-direction:column;gap:.65rem;}
.udg-transaction{display:flex;align-items:center;gap:.85rem;padding:.85rem 1rem;border:1px solid var(--field-border);border-radius:15px;background:var(--field);cursor:pointer;transition:transform .16s,border-color .16s,box-shadow .16s;}
.udg-transaction:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--ink) 22%,var(--field-border));box-shadow:0 8px 18px -14px rgba(0,0,0,.35);}
.udg-transaction-icon{display:grid;place-items:center;width:38px;height:38px;flex:0 0 38px;border-radius:12px;background:var(--card);font-size:1rem;}
.udg-transaction-icon.udg-icon{position:relative;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;pointer-events:none;}
.udg-icon::before,.udg-icon::after,.udg-icon i::before,.udg-icon i::after{content:'';position:absolute;box-sizing:border-box;}
.udg-icon-fc{color:#32bfe9;background:color-mix(in srgb,#32bfe9 13%,var(--card));}
.udg-icon-fc::before{width:17px;height:19px;background:linear-gradient(145deg,#72e2ff,#168bd4);clip-path:polygon(50% 0,100% 27%,78% 100%,22% 100%,0 27%);filter:drop-shadow(0 2px 3px rgba(17,128,190,.25));}
.udg-icon-fc::after{width:7px;height:7px;background:#e8fbff;clip-path:polygon(50% 0,61% 37%,100% 50%,61% 63%,50% 100%,39% 63%,0 50%,39% 37%);}
.udg-icon-sale{color:#e9b46b;background:color-mix(in srgb,#e9b46b 12%,var(--card));}
.udg-icon-sale::before{width:17px;height:2px;left:11px;top:18px;border-radius:2px;background:currentColor;transform:rotate(-45deg);}
.udg-icon-sale::after{width:8px;height:8px;right:10px;top:10px;border-top:2px solid currentColor;border-right:2px solid currentColor;}
.udg-icon-gift{color:#b78af2;background:color-mix(in srgb,#b78af2 14%,var(--card));}
.udg-icon-gift::before{left:11px;bottom:9px;width:16px;height:13px;border-radius:2px;background:linear-gradient(90deg,transparent 43%,#f6e9ff 43% 57%,transparent 57%),linear-gradient(135deg,#d2a9ff,#9b67df);}
.udg-icon-gift::after{left:9px;top:13px;width:20px;height:5px;border-radius:2px;background:linear-gradient(90deg,transparent 44%,#f6e9ff 44% 56%,transparent 56%),linear-gradient(135deg,#ddbaff,#ae80ec);}
.udg-icon-gift i::before,.udg-icon-gift i::after{top:7px;width:7px;height:6px;border:2px solid #9b67df;border-radius:7px 7px 2px 7px;}
.udg-icon-gift i::before{left:13px;transform:rotate(20deg);}
.udg-icon-gift i::after{right:12px;transform:scaleX(-1) rotate(20deg);}
.udg-transaction-main{flex:1;min-width:0;}
.udg-transaction-title{font-size:.84rem;font-weight:800;color:var(--ink);}
.udg-transaction-meta{margin-top:.22rem;color:var(--muted);font-size:.7rem;line-height:1.5;overflow-wrap:anywhere;}
.udg-transaction-amount{font-size:.82rem;font-weight:800;text-align:right;white-space:nowrap;}
.udg-transaction-amount.up{color:var(--green);}
.udg-transaction-amount.down{color:var(--red);}
.udg-transaction-status{display:inline-flex;margin-top:.25rem;padding:.15rem .45rem;border-radius:999px;font-size:.62rem;font-weight:800;}
.udg-transaction-status.success{background:#e9f6ec;color:var(--green);}
.udg-transaction-status.failed{background:#fbeceb;color:var(--red);}
.udg-transaction-id{display:inline-flex;align-items:center;gap:.25rem;margin-top:.16rem;padding:0;border:0;background:transparent;color:var(--muted);font:inherit;font-size:inherit;text-align:left;cursor:pointer;}
.udg-transaction-id:hover{color:var(--ink);text-decoration:underline;}
.udg-transaction-detail{display:flex;flex-direction:column;gap:.8rem;}
.udg-transaction-detail-hero{display:flex;align-items:center;gap:.8rem;padding:.9rem;border:1px solid var(--field-border);border-radius:16px;background:var(--field);}
.udg-transaction-detail-hero .udg-transaction-icon{width:46px;height:46px;flex-basis:46px;}
.udg-transaction-detail-rows{display:flex;flex-direction:column;}
.udg-transaction-detail-row{display:flex;justify-content:space-between;gap:1rem;padding:.7rem 0;border-bottom:1px solid var(--line);font-size:.82rem;}
.udg-transaction-detail-row:last-child{border-bottom:0;}
.udg-transaction-detail-label{color:var(--muted);}
.udg-transaction-detail-value{font-weight:700;text-align:right;overflow-wrap:anywhere;}
.udg-transaction-detail-id{display:flex;flex-direction:column;align-items:flex-start;gap:.45rem;padding:.85rem;border:1px solid var(--field-border);border-radius:14px;background:var(--field);}
.udg-transaction-detail-id .udg-transaction-id{font-family:ui-monospace,monospace;font-size:.77rem;overflow-wrap:anywhere;}
.udg-tx-status{min-height:270px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:.65rem;}
.udg-tx-spinner{width:44px;height:44px;border:3px solid var(--field-border);border-top-color:var(--ink);border-radius:50%;animation:spin .8s linear infinite;}
.udg-tx-result-icon{display:grid;place-items:center;width:54px;height:54px;border-radius:18px;font-size:1.5rem;font-weight:800;}
.udg-tx-result-icon.success{background:#e9f6ec;color:var(--green);}
.udg-tx-result-icon.failed{background:#fbeceb;color:var(--red);}
.udg-tx-title{font-family:'Syne',sans-serif;font-size:1.2rem;font-weight:800;color:var(--ink);}
.udg-tx-copy{max-width:350px;color:var(--muted);font-size:.82rem;line-height:1.55;overflow-wrap:anywhere;}
.udg-tx-id{padding:.45rem .65rem;border:1px solid var(--field-border);border-radius:9px;background:var(--field);font:600 .72rem ui-monospace,monospace;color:var(--muted);user-select:all;}
.udg-tx-close{min-width:145px;margin-top:.25rem;}
@media(max-width:480px){
  .udg-market-controls{grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;}
  .udg-market-search-wrap{grid-column:1/-1;}
  .udg-market-select,.udg-market-search{height:42px;}
  .udg-tabs{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));}
  .udg-tabs .tab-btn{padding:9px 8px;}
  .udg-balance-card{min-height:145px;padding:1.2rem;border-radius:18px;}
  .udg-coin-mark{width:58px;height:58px;font-size:1.5rem;}
}
.gstab-panel{display:none;}
.gstab-panel.active{display:block;animation:gamePanelReveal .45s cubic-bezier(.2,.8,.2,1) both;}
.gstab-panel.active>*{animation:gameBlockReveal .48s cubic-bezier(.2,.8,.2,1) both;}
.gstab-panel.active>*:nth-child(2){animation-delay:.08s;}
.gstab-panel.active>*:nth-child(3){animation-delay:.16s;}
.gstab-panel.active>*:nth-child(4){animation-delay:.24s;}
.game-stats-empty{position:relative;isolation:isolate;overflow:hidden;padding:1.4rem;border:1px solid color-mix(in srgb,var(--red) 16%,var(--line));border-radius:21px;background:linear-gradient(135deg,color-mix(in srgb,var(--red) 7%,var(--card)),color-mix(in srgb,var(--blob-pink) 12%,var(--card)) 52%,color-mix(in srgb,var(--blob-sage) 13%,var(--card)));box-shadow:0 16px 36px -30px rgba(160,61,55,.42);}
.game-stats-empty::before{position:absolute;inset:-45% auto -45% -45%;z-index:-1;width:52%;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--red) 18%,transparent),transparent 68%);content:'';opacity:.75;animation:gameStatsGlow 8s ease-in-out infinite alternate;pointer-events:none;}
.game-stats-empty-head{display:flex;align-items:center;gap:1rem;}
.game-stats-empty-icon{position:relative;display:grid;place-items:center;width:54px;height:54px;flex:0 0 54px;overflow:hidden;border:1px solid color-mix(in srgb,var(--red) 22%,var(--line));border-radius:17px;background:linear-gradient(145deg,color-mix(in srgb,var(--red) 12%,var(--card)),color-mix(in srgb,var(--blob-pink) 28%,var(--card)));color:var(--red);box-shadow:0 10px 22px -15px rgba(190,58,57,.56);}
.game-stats-empty-icon::after{position:absolute;inset:-60%;border:1px solid color-mix(in srgb,var(--red) 24%,transparent);border-radius:50%;content:'';animation:gameStatsRing 4.4s ease-in-out infinite;}
.game-stats-empty-icon .cico{width:22px;height:22px;transform:scale(1.25);}
.game-stats-empty-copy{min-width:0;}
.game-stats-kicker{display:flex;align-items:center;gap:.4rem;color:var(--red);font-size:.62rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;}
.game-stats-kicker::before{width:6px;height:6px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px color-mix(in srgb,var(--red) 12%,transparent);content:'';}
.game-stats-title{margin-top:.35rem;font-family:'Syne',sans-serif;font-size:clamp(1.02rem,2vw,1.25rem);font-weight:800;letter-spacing:-.035em;}
.game-stats-description{max-width:600px;margin-top:.35rem;color:var(--muted);font-size:.8rem;line-height:1.6;}
.game-stats-details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.65rem;margin-top:1rem;}
.game-stats-detail{display:flex;align-items:center;gap:.65rem;min-width:0;padding:.75rem;border:1px solid color-mix(in srgb,var(--red) 10%,var(--line));border-radius:14px;background:color-mix(in srgb,var(--card) 76%,transparent);}
.game-stats-detail-mark{display:grid;place-items:center;width:30px;height:30px;flex:0 0 30px;border-radius:10px;background:color-mix(in srgb,var(--red) 10%,var(--card));color:var(--red);font-size:.82rem;font-weight:800;}
.game-stats-detail-copy{min-width:0;}
.game-stats-detail-title{font-size:.72rem;font-weight:800;}
.game-stats-detail-note{margin-top:.12rem;color:var(--muted);font-size:.64rem;line-height:1.4;}
.game-stats-actions{display:flex;align-items:center;justify-content:space-between;gap:.8rem;margin-top:1rem;padding-top:.85rem;border-top:1px solid color-mix(in srgb,var(--red) 12%,var(--line));}
.game-stats-note{color:var(--muted);font-size:.66rem;line-height:1.45;}
.game-stats-open-games{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;flex:0 0 auto;padding:.63rem .9rem;border:1px solid color-mix(in srgb,var(--red) 24%,transparent);border-radius:999px;background:linear-gradient(135deg,color-mix(in srgb,var(--red) 11%,var(--card)),var(--card));color:color-mix(in srgb,var(--red) 78%,var(--ink));font:800 .72rem Inter,sans-serif;cursor:pointer;transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .25s ease,border-color .25s ease;}
.game-stats-open-games:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--red) 44%,transparent);box-shadow:0 10px 22px -15px rgba(185,54,54,.48);}
.game-stats-open-games:active{transform:scale(.97);}
.game-stats-empty-head{animation:gameBlockReveal .48s .04s cubic-bezier(.2,.8,.2,1) both;}
.game-stats-details{animation:gameBlockReveal .48s .13s cubic-bezier(.2,.8,.2,1) both;}
.game-stats-detail:nth-child(2){animation:gameBlockReveal .48s .2s cubic-bezier(.2,.8,.2,1) both;}
.game-stats-actions{animation:gameBlockReveal .48s .26s cubic-bezier(.2,.8,.2,1) both;}
.game-card{animation:gameBlockReveal .42s cubic-bezier(.2,.8,.2,1) both;}
.game-card[data-game-index="1"]{animation-delay:.08s;}
.game-card[data-game-index="2"]{animation-delay:.16s;}
.game-card[data-game-index="3"]{animation-delay:.24s;}
.game-card{position:relative;display:flex;align-items:center;gap:.9rem;width:100%;padding:1rem 1.1rem;border-radius:18px;background:linear-gradient(120deg,color-mix(in srgb,var(--blob-sage) 15%,var(--card)),var(--field));border:1px solid color-mix(in srgb,var(--blob-sage) 38%,var(--line));color:var(--ink);text-align:left;cursor:pointer;transition:transform .28s cubic-bezier(.22,1,.36,1),border-color .25s ease,box-shadow .28s ease,background .3s ease;}
.game-card::after{position:absolute;top:0;left:-55%;width:35%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.58),transparent);content:'';opacity:0;transform:skewX(-18deg);}
.game-card:hover,.game-card:focus-visible{transform:translateY(-3px);border-color:color-mix(in srgb,var(--blob-sage) 72%,var(--line));box-shadow:0 18px 34px -26px rgba(31,91,62,.5),0 0 0 1px rgba(255,255,255,.56) inset;}
.game-card:hover::after,.game-card:focus-visible::after{opacity:1;animation:gameCardShine .8s cubic-bezier(.2,.7,.3,1) both;}
.game-card:focus-visible{outline:3px solid color-mix(in srgb,var(--green) 28%,transparent);outline-offset:3px;}
.game-card-copy{min-width:0;flex:1;}
.game-card-heading{display:flex;align-items:center;gap:.55rem;}
.game-card-arrow{display:grid;place-items:center;width:28px;height:28px;flex:0 0 28px;border:1px solid var(--line);border-radius:50%;background:color-mix(in srgb,var(--card) 78%,transparent);color:var(--muted);font-size:.9rem;transition:transform .25s ease,color .25s ease,border-color .25s ease;}
.game-card:hover .game-card-arrow,.game-card:focus-visible .game-card-arrow{transform:translateX(3px);border-color:color-mix(in srgb,var(--green) 35%,var(--line));color:var(--green);}
.game-ico{position:relative;display:grid;place-items:center;width:48px;height:48px;border-radius:15px;background:linear-gradient(145deg,#d8f2df,#a5d8b3);border:1px solid rgba(72,146,94,.22);box-shadow:0 9px 20px -14px rgba(34,108,61,.55);flex-shrink:0;color:#287345;transition:transform .3s cubic-bezier(.2,1.4,.4,1),box-shadow .3s ease;}
.game-ico-minecraft{background:linear-gradient(145deg,#d8f2df,#a5d8b3);}
.minecraft-icon{display:grid;place-items:center;width:28px;height:28px;border:2px solid rgba(39,109,65,.65);border-radius:7px;background:linear-gradient(180deg,#72bf75 0 35%,#835d43 35% 100%);color:#fff;font-size:1.12rem;font-weight:900;text-shadow:0 1px 2px rgba(0,0,0,.28);box-shadow:inset 0 2px 0 rgba(255,255,255,.45),0 3px 7px rgba(36,92,53,.2);}
.game-ico .cico{transform:scale(1.6);}
.game-card:hover .game-ico{transform:rotate(-6deg) scale(1.08);box-shadow:0 12px 24px -13px rgba(34,108,61,.62);}
.game-name{font-family:'Syne',sans-serif;font-weight:800;font-size:.96rem;letter-spacing:-.025em;}
.game-profiles{font-size:.73rem;color:var(--muted);margin-top:.24rem;overflow-wrap:anywhere;}
.game-card-meta{display:flex;align-items:center;gap:.4rem;margin-top:.5rem;color:var(--green);font-size:.62rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;}
.game-card-meta::before{width:6px;height:6px;border-radius:50%;background:currentColor;content:'';box-shadow:0 0 0 3px color-mix(in srgb,var(--green) 14%,transparent);}
.game-profile-row{display:flex;align-items:center;gap:.65rem;min-width:0;padding:.65rem .7rem;border:1px solid var(--line);border-radius:13px;background:color-mix(in srgb,var(--card) 82%,transparent);animation:gameBlockReveal .42s cubic-bezier(.2,.8,.2,1) both;}
.game-profile-row:nth-child(2){animation-delay:.08s;}
.game-profile-row:nth-child(3){animation-delay:.16s;}
.game-profile-row:nth-child(4){animation-delay:.24s;}
.game-profile-row:nth-child(5){animation-delay:.32s;}
.game-profile-index{display:grid;place-items:center;width:30px;height:30px;flex:0 0 30px;border-radius:10px;background:linear-gradient(145deg,#daf1df,#b5dfbf);color:#2d7548;font:800 .72rem Syne,sans-serif;}
.game-profile-name{min-width:0;flex:1;overflow:hidden;font-size:.78rem;font-weight:800;text-overflow:ellipsis;white-space:nowrap;}
.game-copy-profile{display:grid;place-items:center;width:32px;height:32px;flex:0 0 32px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--muted);cursor:pointer;transition:transform .2s ease,color .2s ease,border-color .2s ease;}
.game-copy-profile:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--green) 35%,var(--line));color:var(--green);}
.game-detail-shell{--game-accent:#4b9b67;position:relative;isolation:isolate;display:flex;flex-direction:column;gap:1rem;overflow:hidden;}
.game-detail-shell::before{position:absolute;inset:-50% -15% auto;height:250px;z-index:-1;border-radius:50%;background:radial-gradient(ellipse,color-mix(in srgb,var(--game-accent) 18%,transparent),transparent 68%);content:'';animation:gameDetailAura 7s ease-in-out infinite alternate;pointer-events:none;}
.game-detail-hero{position:relative;display:flex;align-items:center;gap:.9rem;padding:1rem;border:1px solid color-mix(in srgb,var(--game-accent) 22%,var(--line));border-radius:18px;background:linear-gradient(120deg,color-mix(in srgb,var(--game-accent) 10%,var(--card)),color-mix(in srgb,var(--blob-sage) 18%,var(--card)));animation:gameBlockReveal .48s .04s cubic-bezier(.2,.8,.2,1) both;}
.game-detail-hero .game-ico{width:56px;height:56px;flex-basis:56px;}
.game-detail-eyebrow{color:var(--game-accent);font-size:.61rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;}
.game-detail-title{margin-top:.18rem;font-family:'Syne',sans-serif;font-size:1.12rem;font-weight:800;letter-spacing:-.035em;}
.game-detail-subtitle{margin-top:.2rem;color:var(--muted);font-size:.72rem;line-height:1.45;}
.game-detail-summary{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.55rem;animation:gameBlockReveal .48s .11s cubic-bezier(.2,.8,.2,1) both;}
.game-detail-stat{min-width:0;padding:.75rem;border:1px solid var(--line);border-radius:14px;background:color-mix(in srgb,var(--card) 85%,transparent);}
.game-detail-stat-label{color:var(--muted);font-size:.61rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;}
.game-detail-stat-value{margin-top:.25rem;overflow:hidden;color:var(--ink);font-family:'Syne',sans-serif;font-size:.92rem;font-weight:800;text-overflow:ellipsis;white-space:nowrap;}
.game-detail-section{animation:gameBlockReveal .48s .18s cubic-bezier(.2,.8,.2,1) both;}
.game-detail-section-head{display:flex;align-items:baseline;justify-content:space-between;gap:.75rem;margin-bottom:.55rem;}
.game-detail-section-title{font-family:'Syne',sans-serif;font-size:.88rem;font-weight:800;}
.game-detail-section-note{color:var(--muted);font-size:.64rem;}
.game-detail-profiles{display:flex;flex-direction:column;gap:.45rem;}
.game-detail-footnote{padding:.7rem .8rem;border-left:3px solid color-mix(in srgb,var(--game-accent) 65%,white);border-radius:0 11px 11px 0;background:color-mix(in srgb,var(--game-accent) 7%,var(--card));color:var(--muted);font-size:.68rem;line-height:1.5;animation:gameBlockReveal .48s .25s cubic-bezier(.2,.8,.2,1) both;}
.game-modal-close{position:absolute;top:0;right:0;z-index:3;display:grid;place-items:center;width:36px;height:36px;border:1px solid var(--line);border-radius:50%;background:color-mix(in srgb,var(--card) 86%,transparent);color:var(--muted);font-size:1.15rem;cursor:pointer;transition:transform .2s ease,color .2s ease,background .2s ease;}
.game-modal-close:hover{transform:rotate(90deg);background:var(--card);color:var(--ink);}
@keyframes gamePanelReveal{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
@keyframes gameBlockReveal{from{opacity:0;transform:translateY(14px) scale(.985);filter:blur(5px);}to{opacity:1;transform:translateY(0) scale(1);filter:blur(0);}}
@keyframes gameStatsGlow{from{transform:translate3d(-8%,0,0) scale(.9);}to{transform:translate3d(35%,8%,0) scale(1.22);}}
@keyframes gameStatsRing{0%,100%{transform:scale(.84);opacity:.35;}50%{transform:scale(1.12);opacity:.8;}}
@keyframes gameCardShine{to{left:130%;}}
@keyframes gameDetailAura{from{transform:translate3d(-6%,0,0) scale(.92);}to{transform:translate3d(10%,10px,0) scale(1.08);}}
@keyframes gameBackdropIn{from{opacity:0;}to{opacity:1;}}
@keyframes gameBackdropOut{from{opacity:1;}to{opacity:0;}}
@keyframes gameModalEnter{0%{opacity:0;transform:translateY(24px) scale(.94);filter:blur(8px);}72%{opacity:1;transform:translateY(-3px) scale(1.008);filter:blur(0);}100%{opacity:1;transform:translateY(0) scale(1);filter:blur(0);}}
@keyframes gameModalExit{to{opacity:0;transform:translateY(12px) scale(.97);filter:blur(3px);}}
@media(max-width:560px){.game-stats-empty{padding:1rem;border-radius:17px;}.game-stats-empty-head{align-items:flex-start;gap:.7rem;}.game-stats-empty-icon{width:44px;height:44px;flex-basis:44px;border-radius:14px;}.game-stats-details{grid-template-columns:1fr;gap:.45rem;margin-top:.8rem;}.game-stats-actions{align-items:stretch;flex-direction:column;}.game-stats-open-games{align-self:flex-start;}.game-detail-summary{gap:.4rem;}.game-detail-stat{padding:.65rem;}.modal-overlay.game-details-active .modal-box{padding:1.05rem;border-radius:21px;}}
@media(prefers-reduced-motion:reduce){.gstab-panel.active,.gstab-panel.active>*,.game-stats-empty-head,.game-stats-details,.game-stats-detail,.game-stats-actions,.game-stats-empty::before,.game-stats-empty-icon::after,.game-card,.game-card::after,.game-detail-shell::before,.game-detail-hero,.game-detail-summary,.game-detail-section,.game-detail-footnote,.game-profile-row{animation:none!important;}.game-stats-open-games,.game-card,.game-card-arrow,.game-ico,.game-copy-profile,.game-modal-close{transition:none!important;}.modal-overlay.game-details-active::before,.modal-overlay.game-details-active .modal-box,.modal-overlay.game-details-closing::before,.modal-overlay.game-details-closing .modal-box{animation:none!important;}}

/* ============ СОЦИАЛИЗАЦИЯ: лента ============ */
.soctab-panel{display:none;}
.soctab-panel.active{display:block;}

.soctab-panel[data-soctab-panel="main"],.soctab-panel[data-soctab-panel="myprofile"]{max-width:none;margin:0;}
.feed-header{display:flex;align-items:center;justify-content:center;position:relative;padding:.2rem 0 1.3rem;}
.feed-header-title{font-family:'Syne',sans-serif;font-weight:800;font-size:1.25rem;letter-spacing:-.3px;}
.feed-icon-btn{position:absolute;width:38px;height:38px;border-radius:50%;background:var(--card);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--ink);transition:border-color .15s, transform .15s;flex-shrink:0;}
.feed-icon-btn:hover{border-color:#e2d3bc;}
.feed-icon-btn:active{transform:scale(.94);}
.feed-icon-btn.feed-search-btn{left:0;}
.feed-icon-btn.feed-add-btn{right:0;background:var(--ink);color:var(--ink-contrast);border-color:var(--ink);}

.post-card{background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden;margin-bottom:1.1rem;}
.post-card:last-child{margin-bottom:0;}
.post-card-head{display:flex;align-items:center;gap:.7rem;padding:.85rem 1rem;cursor:pointer;}
.post-avatar{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#e9a49e,#e4bfa0);display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:800;color:#fff;font-size:.9rem;background-size:cover;background-position:center;flex-shrink:0;}
.post-author-name{font-weight:700;font-size:.86rem;}
.post-time{font-size:.72rem;color:var(--muted);margin-top:1px;}
.post-media{width:100%;aspect-ratio:1/1;overflow:hidden;background:var(--field);position:relative;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;}
.post-media::-webkit-scrollbar{display:none;}
.post-media img{width:100%;height:100%;object-fit:cover;display:block;flex-shrink:0;scroll-snap-align:start;}
.post-media-dots{position:absolute;bottom:9px;left:50%;transform:translateX(-50%);display:flex;gap:5px;pointer-events:none;}
.post-media-dot{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.55);}
.post-body{padding:.9rem 1rem 1rem;}
.post-desc{font-size:.85rem;line-height:1.5;margin-bottom:.75rem;word-break:break-word;}
.post-actions{display:flex;align-items:center;gap:1.2rem;}
.post-action{display:flex;align-items:center;gap:.35rem;font-size:.8rem;font-weight:700;color:var(--muted);cursor:pointer;user-select:none;transition:color .15s;}
.post-action.liked{color:var(--red);}
.post-action.static{cursor:default;}
.post-action .cico{width:17px;height:17px;}
.post-comment-toggle{display:inline-flex;align-items:center;gap:.4rem;margin-top:.85rem;padding:0;border:0;background:transparent;color:var(--muted);font:500 .78rem 'Instrument Sans',sans-serif;cursor:pointer;transition:color .18s,transform .18s;}
.post-comment-toggle:hover,.post-comment-toggle[aria-expanded="true"]{color:var(--ink);}
.post-comment-toggle:active{transform:scale(.98);}
.post-comment-toggle svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;}
.post-comment-count{font-variant-numeric:tabular-nums;}
.post-comments{margin-top:.85rem;padding-top:.85rem;border-top:1px solid var(--line);animation:fadeUp .22s cubic-bezier(.22,1,.36,1) both;}
.post-comments[hidden]{display:none;}
.post-comments-head{margin-bottom:.65rem;color:var(--ink);font-size:.8rem;font-weight:600;}
.post-comments-list{display:flex;flex-direction:column;gap:.7rem;max-height:300px;overflow-y:auto;overscroll-behavior:contain;}
.post-comment{display:flex;align-items:flex-start;gap:.55rem;min-width:0;}
.post-comment-avatar{display:grid;place-items:center;width:30px;height:30px;flex:0 0 30px;overflow:hidden;border-radius:50%;background:var(--field);color:var(--ink);font-size:.7rem;font-weight:600;}
.post-comment-avatar img{width:100%;height:100%;object-fit:cover;}
.post-comment-content{min-width:0;flex:1;padding:.55rem .7rem;border-radius:12px;background:var(--field);}
.post-comment-meta{display:flex;align-items:center;gap:.45rem;min-width:0;margin-bottom:.2rem;}
.post-comment-author{overflow:hidden;color:var(--ink);font-size:.72rem;font-weight:600;text-overflow:ellipsis;white-space:nowrap;}
.post-comment-time{flex:0 0 auto;color:var(--muted);font-size:.63rem;}
.post-comment-body{color:var(--ink);font-size:.78rem;line-height:1.45;overflow-wrap:anywhere;white-space:pre-wrap;}
.post-comment-delete{flex:0 0 auto;padding:.2rem;border:0;background:transparent;color:var(--muted);font:500 .68rem 'Instrument Sans',sans-serif;cursor:pointer;}
.post-comment-delete:hover{color:var(--red);}
.post-comments-empty,.post-comments-error{padding:.45rem 0;color:var(--muted);font-size:.74rem;}
.post-comment-form{display:flex;align-items:center;gap:.5rem;margin-top:.75rem;}
.post-comment-input{min-width:0;min-height:40px;flex:1;padding:9px 12px;border:1px solid var(--field-border);border-radius:12px;background:var(--field);color:var(--ink);font:400 .78rem 'Instrument Sans',sans-serif;outline:none;}
.post-comment-input:focus{border-color:color-mix(in srgb,var(--accent) 58%,var(--field-border));box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 12%,transparent);}
.post-comment-submit{min-height:40px;padding:8px 13px;border:0;border-radius:12px;background:var(--ink);color:var(--ink-contrast);font:500 .74rem 'Instrument Sans',sans-serif;cursor:pointer;transition:opacity .18s,transform .18s;}
.post-comment-submit:hover{opacity:.88;}
.post-comment-submit:active{transform:scale(.97);}
.post-comment-submit:disabled{opacity:.5;cursor:default;}
@media(max-width:440px){.post-comment-form{align-items:stretch;}.post-comment-input{font-size:16px;}.post-comment-submit{padding-inline:10px;}}

.feed-loadmore{display:flex;justify-content:center;margin-top:.3rem;}

/* --- меню управления постом (троеточие) --- */
.post-menu-wrap{position:relative;}
.post-menu-btn{width:28px;height:28px;border-radius:50%;background:var(--field);border:1px solid var(--field-border);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--ink);flex-shrink:0;transition:background .15s, border-color .15s;}
.post-menu-btn:hover{background:#eee0cf;border-color:#e2d3bc;}
.post-menu-dropdown{display:none;position:absolute;top:34px;right:0;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:0 16px 32px -14px rgba(60,40,20,.32);padding:6px;min-width:150px;z-index:5;}
.post-menu-dropdown.open{display:block;}
.post-menu-item{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:9px;font-size:.82rem;font-weight:700;cursor:pointer;color:var(--ink);white-space:nowrap;}
.post-menu-item:hover{background:var(--field);}
.post-menu-item.danger{color:var(--red);}
.post-menu-item.danger:hover{background:#fbeceb;}

/* карточка автора / поиска */
.author-modal{text-align:center;}
.author-modal-banner{position:relative;height:112px;margin:-.95rem -1rem 0;overflow:hidden;border:1px solid color-mix(in srgb,var(--ink) 8%,transparent);border-radius:18px;background:linear-gradient(125deg,color-mix(in srgb,var(--blob-pink) 68%,var(--card)),color-mix(in srgb,var(--blob-sage) 72%,var(--card)),color-mix(in srgb,var(--blob-pink) 50%,var(--card)));background-position:center;background-size:cover;isolation:isolate;animation:authorBannerIn .52s .08s cubic-bezier(.2,1.25,.4,1) both;}
.author-modal-banner::after{position:absolute;inset:35% 0 0;z-index:-1;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--ink) 25%,transparent));content:'';}
.author-modal-identity{position:relative;margin-top:-38px;}
.author-modal-avatar{width:74px;height:74px;border-radius:50%;background:linear-gradient(135deg,#e9a49e,#e4bfa0);display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:800;color:#fff;font-size:1.6rem;background-size:cover;background-position:center;margin:0 auto .9rem;}
.author-modal-identity .author-modal-avatar{border:4px solid var(--card);box-shadow:0 8px 22px -12px rgba(0,0,0,.72);animation:authorAvatarIn .48s .18s cubic-bezier(.2,1.35,.35,1) both;}
.author-modal-name{font-weight:700;font-size:1.05rem;margin-bottom:1.3rem;animation:confirmTextIn .34s .24s both;}
.author-modal-actions{display:flex;flex-direction:column;gap:.6rem;}
.author-modal-actions .btn{animation:confirmTextIn .34s .3s both;}
.author-modal-actions .btn:nth-child(2){animation-delay:.36s;}
.author-modal-actions .btn:nth-child(3){animation-delay:.42s;}
@keyframes authorBannerIn{from{opacity:0;transform:translateY(9px) scale(.97);filter:blur(5px);}to{opacity:1;transform:translateY(0) scale(1);filter:blur(0);}}
@keyframes authorAvatarIn{from{opacity:0;transform:translateY(7px) scale(.72);}70%{opacity:1;transform:translateY(-2px) scale(1.06);}to{transform:translateY(0) scale(1);}}

.search-input-wrap{margin-bottom:1rem;}
.search-results{display:flex;flex-direction:column;gap:.5rem;max-height:340px;overflow-y:auto;}
.search-row{display:flex;align-items:center;gap:.7rem;padding:.6rem .7rem;border-radius:14px;background:var(--field);border:1px solid var(--field-border);}
.search-row-name{font-weight:700;font-size:.85rem;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}

/* создание поста */
.post-photos-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;margin-bottom:1rem;}
.post-photo-tile{position:relative;aspect-ratio:1/1;border-radius:12px;overflow:hidden;background:var(--field);border:1px solid var(--field-border);}
.post-photo-tile img{width:100%;height:100%;object-fit:cover;display:block;}
.post-photo-remove{position:absolute;top:4px;right:4px;width:20px;height:20px;border-radius:50%;background:rgba(24,20,16,.65);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;}
.post-photo-remove .cico{width:9px;height:9px;}
.post-photo-add{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.3rem;aspect-ratio:1/1;border-radius:12px;background:var(--field);border:1.5px dashed var(--field-border);cursor:pointer;color:var(--muted);font-size:.68rem;font-weight:700;}
.post-photo-add:hover{border-color:#e2d3bc;}

/* профиль пользователя из соц. раздела */
.social-profile-head{display:flex;align-items:center;gap:1rem;margin-bottom:1.1rem;}
.social-profile-avatar{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#e9a49e,#e4bfa0);display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:800;color:#fff;font-size:1.4rem;background-size:cover;background-position:center;flex-shrink:0;}
.social-profile-name{font-weight:700;font-size:1.05rem;}
.social-profile-actions{display:flex;gap:.6rem;margin-top:.5rem;}
.social-profile-sections{position:relative;display:flex;margin:1.2rem 0 .9rem;padding:4px;border:1px solid var(--line);border-radius:14px;background:color-mix(in srgb,var(--field) 62%,transparent);}
.social-profile-section-slider{position:absolute;top:4px;bottom:4px;left:4px;width:0;border-radius:10px;background:var(--card);box-shadow:0 2px 8px rgba(20,16,10,.08);transition:transform .34s cubic-bezier(.22,1,.36,1),width .34s cubic-bezier(.22,1,.36,1);}
.social-profile-section-tab{position:relative;z-index:1;flex:1;padding:.68rem .9rem;border:0;border-radius:10px;background:transparent;color:var(--muted);font:700 .78rem Inter,sans-serif;cursor:pointer;transition:color .2s;}
.social-profile-section-tab.active{color:var(--ink);}
.social-profile-section{animation:subscriptionViewIn .22s ease both;}
.social-profile-section[hidden]{display:none;}
.social-profile-gift-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,155px),1fr));gap:.75rem;}
.social-profile-gift{min-width:0;overflow:hidden;border:1px solid var(--field-border);border-radius:16px;background:var(--field);transition:transform .18s,border-color .18s,box-shadow .18s;}
.social-profile-gift[role="button"]{cursor:pointer;}
.social-profile-gift:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ink) 22%,var(--field-border));box-shadow:0 12px 24px -18px rgba(0,0,0,.4);}
.social-profile-gift-art{position:relative;display:grid;place-items:center;aspect-ratio:1;overflow:hidden;background:linear-gradient(145deg,#f4d4c7,#d6d9c8);}
.social-profile-gift-art::before{position:absolute;inset:0;background-image:var(--gift-background);background-position:center;background-size:cover;content:'';}
.social-profile-gift-art img{position:relative;z-index:1;width:74%;height:74%;object-fit:contain;filter:drop-shadow(0 14px 14px rgba(0,0,0,.2));}
.social-profile-gift-copy{min-width:0;padding:.7rem .75rem .75rem;}
.social-profile-gift-title{overflow:hidden;font-size:.78rem;font-weight:800;text-overflow:ellipsis;white-space:nowrap;}
.social-profile-gift-meta{margin-top:.22rem;overflow:hidden;color:var(--muted);font-size:.66rem;text-overflow:ellipsis;white-space:nowrap;}
.social-profile-gift-foot{display:flex;align-items:center;justify-content:space-between;gap:.35rem;margin-top:.55rem;}
.social-profile-gift-price{font-family:'Syne',sans-serif;font-size:.78rem;font-weight:800;white-space:nowrap;}
.social-profile-gift-price span{color:var(--amber);font-size:.66rem;}
.social-profile-gift .udg-gift-market-badge{font-size:.5rem;}
@media(prefers-reduced-motion:reduce){.social-profile-section-slider{transition:none;}}

@media (hover:hover) and (pointer:fine) and (min-width:901px){
  .udg-balance-card,.overview-account-grid{transition:transform .38s cubic-bezier(.22,1,.36,1),box-shadow .38s ease,border-color .32s ease;}
  .udg-balance-card:hover,.overview-account-grid:hover{transform:translateY(-3px);box-shadow:0 18px 36px -24px rgba(20,16,10,.48);}
  .udg-balance-card::after{position:absolute;top:-105px;right:13%;width:180px;height:180px;border-radius:50%;background:rgba(255,213,128,.12);content:'';filter:blur(12px);pointer-events:none;transition:transform .7s cubic-bezier(.22,1,.36,1),opacity .4s ease;}
  .udg-balance-card:hover::after{transform:translate(-22px,18px) scale(1.25);opacity:.9;}
  .udg-coin-mark{transition:transform .42s cubic-bezier(.22,1,.36,1),box-shadow .42s ease;}
  .udg-balance-card:hover .udg-coin-mark{transform:rotate(-9deg) scale(1.1);box-shadow:0 16px 32px -13px rgba(135,82,20,.72);}
  .overview-account-item{transition:transform .3s cubic-bezier(.22,1,.36,1),box-shadow .3s ease;}
  .overview-account-item:hover{transform:translateY(-2px) scale(1.012);box-shadow:0 10px 24px -18px rgba(28,20,16,.5);}
}

/* Админ-разделы получают выразительное появление на телефонах и компьютерах. */
#section-admin>.panel,#section-adminapply>.panel,#section-admintickets>.panel,#section-adminapplies>.panel{animation:adminPanelReveal .48s cubic-bezier(.22,1,.36,1) both;}
#section-admin>.panel:nth-child(2){animation-delay:.08s;}
#section-admin .stat-box{animation:adminPanelReveal .42s cubic-bezier(.22,1,.36,1) both;}
#section-admin .stat-box:nth-child(2){animation-delay:.035s;}
#section-admin .stat-box:nth-child(3){animation-delay:.07s;}
#section-admin .stat-box:nth-child(4){animation-delay:.105s;}
#section-admin .stat-box:nth-child(5){animation-delay:.14s;}
#section-admin .stat-box:nth-child(6){animation-delay:.175s;}
.admin-table tbody tr{animation:adminPanelReveal .32s cubic-bezier(.22,1,.36,1) both;}
#section-admintickets .ticket-row,#section-adminapplies .ticket-row{animation:adminPanelReveal .36s cubic-bezier(.22,1,.36,1) both;}
#section-admintickets .ticket-row:nth-child(2),#section-adminapplies .ticket-row:nth-child(2){animation-delay:.04s;}
#section-admintickets .ticket-row:nth-child(3),#section-adminapplies .ticket-row:nth-child(3){animation-delay:.08s;}
#section-admintickets .ticket-row:nth-child(4),#section-adminapplies .ticket-row:nth-child(4){animation-delay:.12s;}
#section-admin .admin-table thead{position:sticky;top:0;z-index:2;background:var(--card);}
#section-admin .admin-table tbody tr:focus-visible{background:color-mix(in srgb,var(--blob-pink) 16%,var(--field));}
.admin-user-row,.admin-table tbody tr,.status-btn,.timeline-item{transition:background-color .2s ease,color .2s ease,border-color .2s ease,transform .24s cubic-bezier(.22,1,.36,1),box-shadow .24s ease;}
.admin-user-row:focus-visible{outline:2px solid color-mix(in srgb,var(--ink) 28%,transparent);outline-offset:-2px;}
.admin-user-row:active,.ticket-row:active{transform:scale(.99);}
@media(hover:hover) and (pointer:fine){
  .admin-user-row:hover,.admin-table tbody tr:hover{transform:translateX(3px);box-shadow:inset 3px 0 color-mix(in srgb,var(--blob-pink) 78%,var(--red));}
  .status-btn:hover{transform:translateY(-2px);box-shadow:0 10px 20px -15px rgba(25,20,15,.45);}
  .timeline-item:hover{transform:translateX(2px);}
}
@keyframes adminPanelReveal{from{opacity:0;transform:translateY(12px) scale(.992);filter:blur(3px);}to{opacity:1;transform:translateY(0) scale(1);filter:blur(0);}}

.api-log-row{display:flex;align-items:center;justify-content:space-between;width:100%;gap:1rem;padding:.85rem .5rem;border:0;border-bottom:1px solid var(--line);border-radius:9px;background:transparent;color:var(--ink);font:inherit;text-align:left;cursor:pointer;}
.api-log-row:last-child{border-bottom:0;}
.api-log-row-label{display:flex;min-width:0;align-items:center;gap:.65rem;}
.api-log-row-label .cico{color:var(--muted);}
.api-log-row:hover,.api-log-row:focus-visible{background:color-mix(in srgb,var(--field) 65%,transparent);}
.api-log-row-date{flex:0 0 auto;color:var(--muted);font-size:.73rem;}
.api-log-detail{display:flex;flex-direction:column;gap:.75rem;}
.api-log-detail-hero{padding:1rem;border:1px solid var(--field-border);border-radius:16px;background:linear-gradient(125deg,color-mix(in srgb,var(--blob-pink) 20%,var(--card)),color-mix(in srgb,var(--blob-sage) 23%,var(--card)));}
.api-log-detail-action{font-family:'Syne',sans-serif;font-size:1.05rem;font-weight:800;overflow-wrap:anywhere;}
.api-log-detail-date{margin-top:.3rem;color:var(--muted);font-size:.75rem;}
.api-log-detail-rows{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--line);border-radius:14px;background:color-mix(in srgb,var(--field) 45%,transparent);}
.api-log-detail-row{display:grid;grid-template-columns:minmax(100px,.65fr) minmax(0,1.35fr);gap:.8rem;padding:.72rem .8rem;border-bottom:1px solid var(--line);font-size:.78rem;}
.api-log-detail-row:last-child{border-bottom:0;}
.api-log-detail-key{color:var(--muted);overflow-wrap:anywhere;}
.api-log-detail-value{font-weight:650;overflow-wrap:anywhere;white-space:pre-wrap;}
@media(max-width:440px){.api-log-detail-row{grid-template-columns:1fr;gap:.25rem;}}
@media(prefers-reduced-motion:reduce){
  button:not(:disabled),.udg-balance-card,.subscription-status-card,.overview-account-grid,.udg-coin-mark,.subscription-status-orb,.subscription-status-orb::before,.subscription-status-dot,.overview-account-item,.admin-user-row,.admin-table tbody tr,.status-btn,.timeline-item,#section-admin>.panel,#section-adminapply>.panel,#section-admintickets>.panel,#section-adminapplies>.panel,#section-admintickets .ticket-row,#section-adminapplies .ticket-row{transition:none!important;animation:none!important;}
}
.social-posts-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;}
.social-posts-grid .grid-photo{aspect-ratio:1/1;border-radius:10px;overflow:hidden;background:var(--field);cursor:pointer;}
.social-posts-grid .grid-photo img{width:100%;height:100%;object-fit:cover;display:block;}

.chat-workspace{position:relative;min-height:330px;padding-bottom:1rem;}
.chat-list{display:flex;flex-direction:column;gap:.55rem;}
.chat-empty{display:flex;min-height:300px;flex-direction:column;align-items:center;justify-content:center;padding:2rem 1rem;text-align:center;}
.chat-empty-icon{position:relative;display:grid;place-items:center;width:74px;height:74px;margin-bottom:1.1rem;border:1px solid color-mix(in srgb,var(--blob-pink) 45%,var(--line));border-radius:26px;background:linear-gradient(145deg,color-mix(in srgb,var(--blob-pink) 23%,var(--card)),color-mix(in srgb,var(--blob-sage) 36%,var(--card)));color:var(--ink);box-shadow:0 16px 36px -24px color-mix(in srgb,var(--blob-pink) 75%,transparent);}
.chat-empty-icon .cico{width:27px;height:23px;transform:scale(1.5);}
.chat-empty-icon .cico::before{left:0;top:0;width:25px;height:18px;border:2px solid currentColor;border-radius:7px;background:transparent;}
.chat-empty-icon .cico::after{left:5px;bottom:0;width:7px;height:7px;border-left:2px solid currentColor;transform:skewY(-40deg);}
.chat-empty-icon::after{position:absolute;right:12px;top:12px;width:9px;height:9px;border:2px solid var(--card);border-radius:50%;background:var(--red);content:'';}
.chat-empty-title{font-family:'Syne',sans-serif;font-size:1.15rem;font-weight:800;letter-spacing:-.03em;}
.chat-empty-desc{max-width:290px;margin-top:.35rem;color:var(--muted);font-size:.82rem;line-height:1.55;}
.chat-fab{position:fixed;right:24px;bottom:28px;z-index:44;display:grid;place-items:center;width:58px;height:58px;border:1px solid color-mix(in srgb,var(--red) 30%,transparent);border-radius:50%;background:linear-gradient(145deg,#ee766d,#db4d48);color:#fff;box-shadow:0 14px 28px -12px rgba(200,61,58,.65);cursor:pointer;transition:transform .2s,box-shadow .2s,filter .2s;}
.chat-fab:hover{transform:translateY(-3px);filter:brightness(1.04);box-shadow:0 18px 32px -12px rgba(200,61,58,.72);}
.chat-fab:active{transform:scale(.94);}
.chat-fab .cico{width:21px;height:19px;}
.chat-fab .cico::before{left:0;top:0;width:18px;height:14px;border:2px solid currentColor;border-radius:7px;background:transparent;}
.chat-fab .cico::after{left:4px;bottom:0;width:6px;height:6px;border-left:2px solid currentColor;transform:skewY(-40deg);}
.chat-fab[hidden],.chat-view[hidden]{display:none;}
.chat-row{display:flex;align-items:center;gap:.75rem;min-width:0;padding:.7rem .8rem;border:1px solid var(--line);border-radius:15px;background:var(--card);cursor:pointer;text-align:left;transition:transform .16s,border-color .16s,background .16s;}
.chat-row:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--ink) 20%,var(--line));background:color-mix(in srgb,var(--field) 35%,var(--card));}
.chat-avatar{position:relative;display:grid;place-items:center;width:48px;height:48px;flex:0 0 48px;overflow:hidden;border-radius:50%;background:linear-gradient(135deg,var(--blob-pink),var(--blob-sage));color:#fff;font-family:'Syne',sans-serif;font-size:1rem;font-weight:800;}
.chat-avatar img{width:100%;height:100%;object-fit:cover;}
.chat-avatar.large{width:42px;height:42px;flex-basis:42px;}
.chat-row-main{display:block;min-width:0;flex:1;overflow:hidden;}
.chat-row-top{display:flex;min-width:0;align-items:center;justify-content:space-between;gap:.5rem;}
.chat-row-name{min-width:0;flex:1;overflow:hidden;font-size:.84rem;font-weight:800;text-overflow:ellipsis;white-space:nowrap;}
.chat-row-time{flex:0 0 auto;color:var(--muted);font-size:.62rem;}
.chat-row-preview{display:block;width:100%;min-width:0;overflow:hidden;margin-top:.23rem;color:var(--muted);font-size:.73rem;text-overflow:ellipsis;white-space:nowrap;}
.chat-unread{display:grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:var(--red);color:#fff;font-size:.62rem;font-weight:800;}
.chat-conversation{display:flex;min-height:390px;max-height:min(68vh,720px);flex-direction:column;overflow:hidden;border:1px solid var(--line);border-radius:17px;background:color-mix(in srgb,var(--field) 38%,var(--card));}
.chat-conversation-head{display:flex;align-items:center;gap:.7rem;padding:.7rem .8rem;border-bottom:1px solid var(--line);background:var(--card);}
.chat-back{display:grid;place-items:center;width:34px;height:34px;flex:0 0 34px;border:1px solid var(--line);border-radius:50%;background:var(--field);color:var(--ink);font-size:1.15rem;cursor:pointer;}
.chat-profile-trigger{display:grid;place-items:center;width:42px;height:42px;flex:0 0 42px;padding:0;overflow:hidden;border:0;border-radius:50%;background:transparent;cursor:pointer;}
.chat-head-copy.chat-profile-trigger{display:block;width:auto;height:auto;flex:1;overflow:hidden;border-radius:0;text-align:left;}
.chat-head-copy{min-width:0;flex:1;}
.chat-head-name{display:block;overflow:hidden;font-size:.86rem;font-weight:800;text-overflow:ellipsis;white-space:nowrap;}
.chat-presence{display:block;margin-top:.13rem;color:var(--muted);font-size:.67rem;line-height:1.2;}
.chat-presence.active{color:var(--green);}
.chat-presence-typing{display:inline-flex;align-items:center;gap:2px;margin-left:3px;vertical-align:middle;}
.chat-presence-typing i{width:3px;height:3px;border-radius:50%;background:currentColor;animation:chatTypingDot .72s ease-in-out infinite;}
.chat-presence-typing i:nth-child(2){animation-delay:.12s;}
.chat-presence-typing i:nth-child(3){animation-delay:.24s;}
@keyframes chatTypingDot{0%,60%,100%{transform:translateY(0);}30%{transform:translateY(-3px);}}
.chat-thread{display:flex;min-height:0;flex:1;flex-direction:column;gap:.55rem;overflow-y:auto;padding:1rem .8rem;overscroll-behavior:contain;}
.chat-thread>.loader{display:grid;place-items:center;align-content:center;gap:.8rem;width:100%;min-height:210px;flex:1;margin:auto;padding:1.5rem;color:var(--muted);font-size:.8rem;text-align:center;}
.chat-thread>.loader::before{width:34px;height:34px;border:2px solid var(--field-border);border-top-color:var(--red);border-right-color:var(--blob-pink);border-radius:50%;content:'';animation:chatLoaderSpin .8s linear infinite,chatLoaderGlow 1.8s ease-in-out infinite;}
@keyframes chatLoaderSpin{to{transform:rotate(360deg);}}
@keyframes chatLoaderGlow{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--red) 0%,transparent);}50%{box-shadow:0 0 0 8px color-mix(in srgb,var(--red) 10%,transparent);}}
.chat-thread>.loader::after{content:'Подготавливаем переписку';animation:chatLoadingText 1.8s ease-in-out infinite;}
@keyframes chatLoadingText{0%,100%{opacity:.55;}50%{opacity:1;}}
.chat-start-prompt{display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;gap:.45rem;padding:1rem;text-align:center;color:var(--muted);font-size:.84rem;line-height:1.5;}
.chat-start-prompt .chat-empty-icon{width:54px;height:54px;margin:0 0 .3rem;border-radius:20px;}
.chat-start-prompt .chat-empty-icon .cico{transform:scale(1.2);}
.chat-message{position:relative;max-width:min(82%,420px);padding:.62rem .78rem .42rem;border:1px solid var(--line);border-radius:15px 15px 15px 4px;background:var(--card);color:var(--ink);font-size:.82rem;line-height:1.45;overflow-wrap:anywhere;white-space:pre-wrap;box-shadow:0 5px 15px -13px rgba(0,0,0,.45);animation:chatMessageIn .22s cubic-bezier(.2,.8,.2,1) both;touch-action:pan-y;}
.chat-message.gift-transfer{align-self:center;width:min(100%,320px);max-width:100%;padding:0;border:0;border-radius:20px;background:transparent;box-shadow:none;overflow:visible;white-space:normal;}
.chat-message.gift-transfer.mine{border:0;border-radius:20px;background:transparent;}
.chat-gift-service{width:100%;margin-bottom:.45rem;color:var(--muted);font-size:.68rem;font-weight:800;text-align:center;}
.chat-gift-card{position:relative;display:block;width:100%;overflow:hidden;padding:0;border:1px solid color-mix(in srgb,var(--ink) 16%,var(--line));border-radius:20px;background:var(--field);color:var(--ink);box-shadow:0 14px 34px -20px rgba(0,0,0,.62);text-align:left;}
.chat-gift-art{position:relative;display:grid;place-items:center;width:100%;aspect-ratio:1/1;overflow:hidden;background:linear-gradient(145deg,color-mix(in srgb,var(--blob-pink) 42%,var(--card)),color-mix(in srgb,var(--blob-sage) 44%,var(--card)));}
.chat-gift-art::before{position:absolute;inset:0;background-image:var(--gift-background);background-position:center;background-size:cover;content:'';}
.chat-gift-art::after{position:absolute;inset:45% 0 0;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--ink) 30%,transparent));content:'';}
.chat-gift-art img{position:relative;z-index:1;width:72%;height:72%;object-fit:contain;filter:drop-shadow(0 15px 16px rgba(0,0,0,.25));}
.chat-gift-no-image{position:relative;z-index:1;color:color-mix(in srgb,var(--ink) 60%,transparent);font:800 3rem Syne,sans-serif;}
.chat-gift-ribbon{position:absolute;top:16px;right:-34px;z-index:2;width:128px;padding:.3rem 0;background:color-mix(in srgb,var(--ink) 78%,transparent);color:#fff;font-size:.56rem;font-weight:800;letter-spacing:.08em;text-align:center;transform:rotate(45deg);}
.chat-gift-copy{padding:.85rem .95rem .95rem;text-align:center;}
.chat-gift-heading{font-family:'Syne',sans-serif;font-size:.98rem;font-weight:800;}
.chat-gift-collection{margin-top:.2rem;color:var(--muted);font-size:.7rem;}
.chat-gift-meta{display:grid;gap:.32rem;margin-top:.7rem;padding:.65rem .75rem;border:1px solid var(--line);border-radius:12px;background:color-mix(in srgb,var(--card) 65%,transparent);}
.chat-gift-meta-row{display:flex;justify-content:space-between;gap:.7rem;font-size:.67rem;}
.chat-gift-meta-row span{color:var(--muted);}
.chat-gift-meta-row b{min-width:0;overflow:hidden;font-weight:700;text-align:right;text-overflow:ellipsis;white-space:nowrap;}
.chat-gift-view{display:inline-flex;align-items:center;justify-content:center;min-width:110px;margin-top:.7rem;padding:.48rem .9rem;border:1px solid color-mix(in srgb,var(--ink) 10%,transparent);border-radius:999px;background:var(--ink);color:var(--ink-contrast);font:700 .72rem Inter,sans-serif;cursor:pointer;}
.chat-gift-view:hover{opacity:.9;}
.chat-gift-wave{position:fixed;z-index:42;width:16px;height:16px;border:1px solid color-mix(in srgb,var(--blob-pink) 75%,#fff);border-radius:50%;pointer-events:none;}
.chat-message.gift-transfer .chat-message-meta{padding:0 .25rem;}
.chat-message.mine{align-self:flex-end;border-color:color-mix(in srgb,var(--blob-sage) 45%,var(--line));border-radius:15px 15px 4px 15px;background:color-mix(in srgb,var(--blob-sage) 23%,var(--card));}
.chat-message-image{display:block;width:min(100%,320px);height:auto;aspect-ratio:4/3;max-height:360px;margin:0 0 .35rem;border-radius:10px;object-fit:contain;background:color-mix(in srgb,var(--field) 72%,transparent);cursor:pointer;}
.chat-message-image:only-child{margin-bottom:.1rem;}
.chat-reply-quote{display:block;margin-bottom:.4rem;padding:.36rem .5rem;border-left:3px solid var(--blob-pink);border-radius:4px 8px 8px 4px;background:color-mix(in srgb,var(--field) 72%,transparent);color:var(--muted);font-size:.71rem;line-height:1.4;cursor:pointer;}
.chat-reply-quote strong{display:block;margin-bottom:.1rem;color:var(--ink);font-size:.66rem;}
.chat-deleted{color:var(--muted);font-style:italic;}
.chat-message-meta{display:flex;justify-content:flex-end;gap:.3rem;margin-top:.22rem;color:var(--muted);font-size:.58rem;}
.chat-message-status{font-weight:800;letter-spacing:-.12em;}
.chat-message-status.read{color:#4b9bd4;}
.chat-read-receipt{align-self:flex-end;margin-top:-.28rem;padding:0 .25rem;color:#4b9bd4;font-size:.6rem;animation:chatReceiptIn .2s ease both;}
@keyframes chatMessageIn{from{opacity:0;transform:translateY(7px) scale(.985);}to{opacity:1;transform:translateY(0) scale(1);}}
@keyframes chatReceiptIn{from{opacity:0;transform:translateY(3px);}to{opacity:1;transform:translateY(0);}}
.chat-compose{display:flex;align-items:flex-end;gap:.55rem;padding:.65rem;border-top:1px solid var(--line);background:var(--card);}
.chat-compose textarea{min-height:42px;max-height:120px;flex:1;resize:none;padding:11px 13px;border-radius:14px;font-size:.82rem;line-height:1.35;}
.chat-attach,.chat-send{display:grid;place-items:center;width:42px;height:42px;flex:0 0 42px;border:1px solid var(--field-border);border-radius:50%;background:var(--field);color:var(--ink);cursor:pointer;transition:transform .18s,background .18s,color .18s,box-shadow .18s;}
.chat-attach:hover{transform:rotate(-12deg);background:color-mix(in srgb,var(--blob-sage) 35%,var(--field));}
.chat-attach .cico{width:19px;height:19px;transform:rotate(-42deg);}
.chat-attach .cico::before{left:4px;top:0;width:10px;height:16px;border:2px solid currentColor;border-bottom-color:transparent;border-radius:7px 7px 0 0;}
.chat-attach .cico::after{left:7px;top:4px;width:6px;height:11px;border:1.6px solid currentColor;border-bottom-color:transparent;border-radius:5px 5px 0 0;}
.chat-send{border-color:transparent;background:linear-gradient(145deg,#e9786f,#d94f4b);color:#fff;box-shadow:0 7px 17px -10px rgba(205,64,60,.8);}
.chat-send:hover{transform:translateY(-2px) scale(1.04);box-shadow:0 10px 20px -9px rgba(205,64,60,.72);}
.chat-send:active{transform:scale(.92);}
.chat-send svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;transform:translate(-1px,1px);}
.chat-send:disabled{opacity:.45;cursor:default;}
.chat-attachment-preview{display:flex;gap:.5rem;overflow-x:auto;padding:.55rem .75rem;border-top:1px solid var(--line);background:var(--card);}
.chat-attachment-preview[hidden],.chat-reply-preview[hidden]{display:none;}
.chat-attachment-thumb{position:relative;width:58px;height:58px;flex:0 0 58px;overflow:hidden;border:1px solid var(--line);border-radius:10px;background:var(--field);animation:chatMessageIn .18s ease both;}
.chat-attachment-thumb img{width:100%;height:100%;object-fit:cover;}
.chat-attachment-remove{position:absolute;top:2px;right:2px;display:grid;place-items:center;width:19px;height:19px;border:0;border-radius:50%;background:rgba(20,18,16,.74);color:#fff;font-size:.85rem;cursor:pointer;}
.chat-reply-preview{display:flex;align-items:center;gap:.6rem;padding:.5rem .75rem;border-top:1px solid var(--line);background:color-mix(in srgb,var(--blob-pink) 9%,var(--card));}
.chat-reply-copy{min-width:0;flex:1;border-left:3px solid var(--blob-pink);padding-left:.55rem;}
.chat-reply-copy strong,.chat-reply-copy span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.chat-reply-copy strong{font-size:.68rem;}
.chat-reply-copy span{margin-top:.12rem;color:var(--muted);font-size:.69rem;}
.chat-reply-cancel{display:grid;place-items:center;width:28px;height:28px;border:0;border-radius:50%;background:transparent;color:var(--muted);font-size:1.15rem;cursor:pointer;}
.chat-context-menu{position:fixed;z-index:70;width:min(250px,calc(100vw - 24px));padding:7px;border:1px solid rgba(255,255,255,.08);border-radius:17px;background:rgba(38,39,41,.96);color:#f5f5f6;box-shadow:0 22px 56px -18px rgba(0,0,0,.72);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);animation:chatMenuIn .16s cubic-bezier(.2,.8,.2,1) both;}
.chat-context-menu[hidden]{display:none;}
.chat-context-read{display:flex;align-items:center;gap:12px;min-height:44px;padding:6px 9px;border-bottom:1px solid rgba(255,255,255,.13);color:#f2f2f3;font-size:.82rem;font-weight:500;letter-spacing:.01em;}
.chat-context-read svg{width:25px;height:21px;flex:0 0 25px;fill:none;stroke:#f4f5f6;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round;}
.chat-context-action{display:flex;align-items:center;width:100%;min-height:46px;gap:12px;padding:7px 9px;border:0;border-radius:10px;background:transparent;color:#f5f5f6;font:500 .82rem Inter,sans-serif;text-align:left;cursor:pointer;}
.chat-context-action:hover{background:rgba(255,255,255,.08);}
.chat-context-action svg{width:25px;height:25px;flex:0 0 25px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.chat-context-action.danger{color:#ff7777;}
.chat-context-action:disabled{display:none;}
@keyframes chatMenuIn{from{opacity:0;transform:translateY(4px) scale(.97);}to{opacity:1;transform:translateY(0) scale(1);}}
.chat-search-results{display:flex;max-height:390px;flex-direction:column;gap:.5rem;overflow-y:auto;}
.chat-search-row{display:flex;align-items:center;gap:.7rem;padding:.55rem .6rem;border:1px solid var(--line);border-radius:13px;background:var(--field);}
.chat-search-row .chat-row-name{flex:1;}
.chat-search-empty{padding:1rem .3rem;color:var(--muted);font-size:.8rem;text-align:center;}
.chat-modal-search{margin-bottom:.75rem;}
.udg-gift-transfer-recipient{display:flex;align-items:center;gap:.55rem;margin-top:.75rem;padding:.7rem .75rem;border:1px solid var(--field-border);border-radius:14px;background:var(--field);font-size:.72rem;}
.udg-gift-transfer-recipient>span{color:var(--muted);}
.udg-gift-transfer-recipient strong{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
@media(max-width:900px){.chat-fab{right:18px;bottom:calc(102px + var(--app-safe-bottom));}}
@media(max-width:900px){#section-social>.panel{padding:1rem;}.chat-workspace{min-height:0;padding-bottom:.5rem;}.chat-conversation{height:clamp(320px,66dvh,640px);min-height:0;max-height:calc(var(--tg-viewport-stable-height,100dvh) - 320px);border-radius:16px;}.chat-thread{min-height:0;}.chat-context-menu{width:min(250px,calc(100vw - 24px));max-height:calc(100dvh - var(--app-safe-top) - var(--app-safe-bottom) - 24px);overflow-y:auto;padding:6px;border-radius:16px;}}
@media(max-width:560px){.chat-workspace{min-height:0;}.chat-empty{min-height:270px;}.chat-conversation{height:clamp(300px,61dvh,560px);min-height:0;max-height:calc(var(--tg-viewport-stable-height,100dvh) - 340px);border-radius:15px;}.chat-message-image{width:min(100%,260px);max-height:280px;}.chat-fab{width:54px;height:54px;right:18px;}}
@media(prefers-reduced-motion:reduce){.chat-fab,.chat-row,.chat-message,.chat-context-menu,.chat-read-receipt,.chat-gift-view{transition:none;animation:none;}.chat-thread>.loader::before,.chat-thread>.loader::after,.chat-presence-typing i{animation:none;}}

/* --- ticket list card --- */
.ticket-row{display:flex;align-items:center;gap:.9rem;padding:.9rem 1rem;border-radius:14px;background:var(--field);border:1px solid var(--field-border);cursor:pointer;transition:border-color .15s;margin-bottom:.6rem;}
.ticket-row:last-child{margin-bottom:0;}
.ticket-row:hover{border-color:color-mix(in srgb, var(--ink) 35%, var(--field-border));}
.ticket-row-ico{width:36px;height:36px;border-radius:10px;background:var(--card);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--ink);}
.ticket-row-main{flex:1;min-width:0;}
.ticket-row-title{font-weight:700;font-size:.86rem;}
.ticket-row-meta{font-size:.76rem;color:var(--muted);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}

/* --- api key card --- */
.key-card{padding:1.1rem 1.2rem;border-radius:16px;background:var(--field);border:1px solid var(--field-border);margin-bottom:.8rem;}
.key-card:last-child{margin-bottom:0;}
.key-card-top{display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;margin-bottom:.7rem;}
.key-card-name{font-weight:700;font-size:.92rem;}
.key-card-app{font-size:.76rem;color:var(--muted);margin-top:1px;display:flex;align-items:center;gap:5px;}
.key-value-box{display:flex;align-items:center;gap:.5rem;padding:.6rem .8rem;background:var(--card);border:1px solid var(--field-border);border-radius:10px;font-family:monospace;font-size:.78rem;color:var(--ink);margin-bottom:.7rem;overflow:hidden;}
.key-value-box span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.key-value-box .field-input{min-width:0;flex:1;font-family:monospace;font-size:.78rem;}
#section-apikeys .key-list-card{animation:none!important;}
.key-copy-btn{flex-shrink:0;background:none;border:none;cursor:pointer;color:var(--muted);padding:2px 4px;font-size:.7rem;font-weight:700;}
.key-copy-btn:hover{color:var(--ink);}
.key-show-btn{flex-shrink:0;background:none;border:none;cursor:pointer;color:var(--muted);padding:2px 4px;font-size:.7rem;font-weight:700;}
.key-show-btn:hover{color:var(--ink);}
.key-list-card{padding:1rem 1.2rem;border-radius:16px;background:var(--field);border:1px solid var(--field-border);margin-bottom:.7rem;cursor:pointer;transition:border-color .15s;}
.key-list-card:hover{border-color:color-mix(in srgb, var(--ink) 35%, var(--field-border));}
.key-list-card:last-child{margin-bottom:0;}
.api-key-detail-view .key-card-top{align-items:center;padding-bottom:.9rem;border-bottom:1px solid var(--line);}
.api-key-detail-view .key-value-box{min-height:54px;padding:.8rem 1rem;border-radius:14px;background:linear-gradient(115deg,color-mix(in srgb,var(--blob-pink) 8%,var(--card)),color-mix(in srgb,var(--blob-sage) 11%,var(--card)));}
.api-key-detail-view .key-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.65rem;margin:1rem 0;}
.api-key-detail-view .key-stat{padding:.85rem .95rem;border:1px solid var(--line);border-radius:14px;background:color-mix(in srgb,var(--field) 70%,transparent);line-height:1.5;}
.api-key-detail-view .key-stat b{display:block;margin-top:.12rem;font-size:.95rem;}
.api-key-detail-view .key-actions{gap:.6rem;padding:.25rem 0 .3rem;}
.api-key-detail-view .key-actions .btn{transition:transform .22s cubic-bezier(.2,.8,.2,1),box-shadow .22s;}
.api-key-detail-view .key-actions .btn:hover{transform:translateY(-2px);box-shadow:0 8px 20px -13px rgba(0,0,0,.45);}
.api-key-detail-view #keyLogsBody{overflow:hidden;border:1px solid var(--line);border-radius:15px;background:color-mix(in srgb,var(--field) 35%,transparent);}
.api-key-detail-view #keyLogsBody .scroll-area{padding:.15rem .65rem;}
.api-key-detail-view .api-log-row{transition:background .2s,transform .2s;}
.api-key-detail-view .api-log-row:hover{transform:translateX(3px);}
.api-log-row-status{flex:0 0 auto;padding:.25rem .48rem;border-radius:999px;background:color-mix(in srgb,var(--blob-sage) 28%,var(--card));color:var(--green);font-size:.58rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;}
.api-log-row-status.error{background:color-mix(in srgb,var(--red) 12%,var(--card));color:var(--red);}
.api-log-row-copy{display:flex;min-width:0;flex-direction:column;gap:.18rem;}
.api-log-row-copy small{max-width:min(52vw,620px);overflow:hidden;color:var(--muted);font-size:.68rem;font-weight:500;text-overflow:ellipsis;white-space:nowrap;}
.api-log-detail-heading{display:flex;align-items:center;justify-content:space-between;gap:1rem;}
.api-log-detail-heading .modal-title{margin:0;font-size:1.25rem;}
.api-log-result{flex:0 0 auto;padding:.38rem .62rem;border:1px solid transparent;border-radius:999px;font-size:.64rem;font-weight:800;letter-spacing:.05em;text-transform:uppercase;}
.api-log-result.is-ok{border-color:color-mix(in srgb,var(--green) 20%,var(--line));background:color-mix(in srgb,var(--green) 11%,var(--card));color:var(--green);}
.api-log-result.is-error{border-color:color-mix(in srgb,var(--red) 24%,var(--line));background:color-mix(in srgb,var(--red) 11%,var(--card));color:var(--red);}
.api-log-detail-context{margin-top:.35rem;color:var(--muted);font-size:.72rem;overflow-wrap:anywhere;}
.api-log-detail-question{display:-webkit-box;max-width:100%;margin-top:.75rem;overflow:hidden;color:var(--ink);font-size:.82rem;line-height:1.55;overflow-wrap:anywhere;line-clamp:4;-webkit-box-orient:vertical;-webkit-line-clamp:4;}
.api-log-payload{overflow:hidden;border:1px solid var(--line);border-radius:12px;background:color-mix(in srgb,var(--field) 58%,transparent);}
.api-log-payload summary{display:flex;align-items:center;justify-content:space-between;gap:.8rem;padding:.78rem .85rem;cursor:pointer;font-size:.78rem;font-weight:750;list-style:none;}
.api-log-payload summary::-webkit-details-marker{display:none;}
.api-log-payload summary::after{content:'＋';margin-left:auto;color:var(--muted);}
.api-log-payload[open] summary::after{content:'−';}
.api-log-payload summary span{color:var(--muted);font-size:.67rem;font-weight:550;}
.api-log-payload pre{max-height:min(48vh,520px);overflow:auto;margin:0;padding:.85rem;border-top:1px solid var(--line);color:var(--ink);font:500 .72rem/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;tab-size:2;}
.modal-overlay.api-log-detail-active{background:rgba(12,10,8,.62);backdrop-filter:blur(7px);}
.modal-overlay.api-log-detail-active .modal-box{max-width:min(760px,calc(100vw - 2rem));padding:clamp(1rem,3vw,1.8rem);border:1px solid color-mix(in srgb,var(--ink) 10%,var(--line));box-shadow:0 36px 100px -35px rgba(0,0,0,.68);}
.modal-overlay.api-key-tester-active{z-index:160;align-items:stretch;justify-content:stretch;padding:0;background:color-mix(in srgb,var(--bg) 96%,#111);backdrop-filter:blur(18px);}
.modal-overlay.api-key-tester-active .modal-box{width:100%;max-width:none;height:100dvh;max-height:var(--tg-viewport-stable-height,100dvh);padding:0;overflow:hidden;border:0;border-radius:0;background:transparent;box-shadow:none;}
.api-key-tester-shell{display:flex;flex-direction:column;width:100%;height:100dvh;max-height:var(--tg-viewport-stable-height,100dvh);overflow:hidden;border:0;border-radius:0;background:var(--bg);box-shadow:none;animation:apiTesterEnter .42s cubic-bezier(.16,1,.3,1) both;}
.api-tester-header{display:flex;align-items:center;gap:1rem;padding:1rem clamp(1rem,3vw,2rem);border-bottom:1px solid var(--line);background:color-mix(in srgb,var(--card) 83%,transparent);backdrop-filter:blur(16px);}
.api-tester-back{display:grid;place-items:center;width:42px;height:42px;flex:0 0 42px;border:1px solid var(--line);border-radius:14px;background:var(--field);color:var(--ink);font-size:1.25rem;cursor:pointer;transition:transform .24s cubic-bezier(.2,1.5,.4,1),background .2s;}
.api-tester-back:hover{transform:translateX(-3px) rotate(-5deg);background:var(--card);}
.api-tester-heading{min-width:0;flex:1;}
.api-tester-heading strong{display:block;font-family:'Syne',sans-serif;font-size:1.05rem;font-weight:800;}
.api-tester-heading span{display:block;margin-top:.18rem;color:var(--muted);font-size:.73rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.api-tester-key{display:flex;align-items:center;gap:.5rem;min-width:min(360px,34vw);padding:.4rem .55rem .4rem .8rem;border:1px solid var(--line);border-radius:13px;background:var(--field);}
.api-tester-key input{min-width:0;flex:1;border:0;outline:0;background:transparent;color:var(--ink);font:500 .72rem ui-monospace,SFMono-Regular,Consolas,monospace;}
.api-tester-key button{border:0;background:transparent;color:var(--muted);font-size:.72rem;font-weight:750;cursor:pointer;}
.api-tester-main{display:grid;grid-template-columns:220px minmax(0,1fr);flex:1;min-height:0;}
.api-tester-sidebar{display:flex;flex-direction:column;gap:.65rem;padding:1.2rem;border-right:1px solid var(--line);background:color-mix(in srgb,var(--card) 52%,transparent);}
.api-tester-sidebar-label{padding:.2rem .4rem .35rem;color:var(--muted);font-size:.62rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;}
.api-tester-mode{display:flex;align-items:center;gap:.75rem;width:100%;padding:.85rem .9rem;border:1px solid transparent;border-radius:15px;background:transparent;color:var(--muted);font:700 .8rem Inter,sans-serif;text-align:left;cursor:pointer;transition:transform .22s cubic-bezier(.2,1.4,.4,1),background .2s,border-color .2s,color .2s;}
.api-tester-mode:hover{transform:translateX(4px);background:var(--field);color:var(--ink);}
.api-tester-mode.active{border-color:var(--line);background:var(--card);color:var(--ink);box-shadow:0 12px 25px -20px rgba(0,0,0,.5);}
.api-tester-mode-icon{display:grid;place-items:center;width:32px;height:32px;flex:0 0 32px;border-radius:11px;background:var(--field);font-size:.95rem;transition:transform .25s cubic-bezier(.2,1.5,.4,1);}
.api-tester-mode:hover .api-tester-mode-icon,.api-tester-mode.active .api-tester-mode-icon{transform:rotate(-8deg) scale(1.08);}
.api-tester-content{display:flex;flex-direction:column;min-width:0;min-height:0;}
.api-tester-tabs{display:flex;align-items:center;gap:.35rem;padding:.85rem clamp(1rem,2.6vw,1.8rem);border-bottom:1px solid var(--line);}
.api-tester-tab{position:relative;padding:.62rem .9rem;border:0;border-radius:11px;background:transparent;color:var(--muted);font:750 .76rem Inter,sans-serif;cursor:pointer;transition:background .2s,color .2s,transform .2s;}
.api-tester-tab:hover{transform:translateY(-2px);color:var(--ink);}
.api-tester-tab.active{background:var(--card);color:var(--ink);box-shadow:0 4px 15px -12px rgba(0,0,0,.65);}
.api-tester-pane{flex:1;min-height:0;overflow:auto;padding:clamp(1rem,3vw,2rem);}
.api-tester-overview{width:min(100%,920px);min-height:100%;margin:0 auto;}
.api-tester-intro{margin-bottom:1.1rem;}
.api-tester-intro h2{margin:0;font-family:'Syne',sans-serif;font-size:clamp(1.2rem,2.4vw,1.7rem);font-weight:800;letter-spacing:-.04em;}
.api-tester-intro p{max-width:700px;margin:.4rem 0 0;color:var(--muted);font-size:.79rem;line-height:1.55;}
.api-tester-card{padding:clamp(1rem,2.5vw,1.5rem);border:1px solid var(--line);border-radius:22px;background:var(--card);box-shadow:0 24px 55px -42px rgba(0,0,0,.45);}
.api-tester-toolbar{display:flex;align-items:center;gap:.75rem;flex-wrap:wrap;margin-bottom:1rem;}
.api-tester-toolbar label{color:var(--muted);font-size:.69rem;font-weight:750;}
.api-tester-select,.api-tester-input,.api-tester-textarea{width:100%;padding:.78rem .9rem;border:1px solid var(--field-border);border-radius:13px;background:var(--field);color:var(--ink);font:500 .82rem Inter,sans-serif;outline:0;transition:border-color .2s,box-shadow .2s;}
.api-tester-select:focus,.api-tester-input:focus,.api-tester-textarea:focus{border-color:color-mix(in srgb,var(--blob-pink) 65%,var(--ink));box-shadow:0 0 0 3px color-mix(in srgb,var(--blob-pink) 22%,transparent);}
.api-tester-select{width:auto;min-width:180px;}
.api-tester-chat{display:flex;flex-direction:column;min-height:clamp(270px,45vh,520px);max-height:55vh;overflow:hidden;border:1px solid var(--line);border-radius:17px;background:color-mix(in srgb,var(--field) 44%,transparent);}
.api-tester-chat-top{display:flex;align-items:center;gap:.5rem;padding:.72rem .9rem;border-bottom:1px solid var(--line);color:var(--muted);font-size:.68rem;font-weight:700;}
.api-tester-live-dot{width:8px;height:8px;border-radius:50%;background:var(--green);box-shadow:0 0 0 4px color-mix(in srgb,var(--green) 15%,transparent);}
.api-tester-messages{display:flex;flex:1;flex-direction:column;align-items:flex-start;gap:.7rem;overflow:auto;padding:1rem;}
.api-tester-empty{display:grid;flex:1;place-items:center;width:100%;padding:2rem;color:var(--muted);font-size:.78rem;text-align:center;}
.api-tester-message{max-width:min(82%,720px);padding:.78rem .9rem;border:1px solid var(--line);border-radius:15px 15px 15px 5px;background:var(--card);color:var(--ink);font-size:.8rem;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;animation:apiTesterMessageIn .32s cubic-bezier(.2,1,.3,1) both;}
.api-tester-message.user{align-self:flex-end;border-color:color-mix(in srgb,var(--blob-pink) 25%,var(--line));border-radius:15px 15px 5px 15px;background:color-mix(in srgb,var(--blob-pink) 16%,var(--card));}
.api-tester-compose{display:flex;align-items:flex-end;gap:.6rem;padding:.75rem;border-top:1px solid var(--line);background:var(--card);}
.api-tester-compose textarea{min-height:44px;max-height:130px;resize:vertical;}
.api-tester-compose .btn{flex:0 0 auto;min-height:44px;}
.api-tester-alert{display:none;margin-top:.8rem;padding:.72rem .85rem;border:1px solid color-mix(in srgb,var(--red) 26%,var(--line));border-radius:12px;background:color-mix(in srgb,var(--red) 9%,var(--card));color:var(--red);font-size:.76rem;line-height:1.5;overflow-wrap:anywhere;}
.api-tester-alert.visible{display:block;animation:apiTesterMessageIn .25s ease both;}
.api-tester-auth{width:min(100%,620px);margin:0 auto;}
.api-tester-auth-tabs{display:grid;grid-template-columns:1fr 1fr;gap:.35rem;margin-bottom:1rem;padding:.3rem;border-radius:13px;background:var(--field);}
.api-tester-auth-tab{padding:.65rem;border:0;border-radius:10px;background:transparent;color:var(--muted);font:750 .75rem Inter,sans-serif;cursor:pointer;transition:background .2s,color .2s,transform .2s;}
.api-tester-auth-tab:hover{transform:translateY(-1px);}
.api-tester-auth-tab.active{background:var(--card);color:var(--ink);box-shadow:0 3px 12px -9px rgba(0,0,0,.6);}
.api-tester-field{display:flex;flex-direction:column;gap:.42rem;margin-bottom:.8rem;}
.api-tester-field label{color:var(--muted);font-size:.65rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;}
.api-tester-auth-submit{width:100%;margin-top:.2rem;}
.api-tester-legal{margin:.75rem 0 0;color:var(--muted);font-size:.72rem;line-height:1.55;text-align:center;}
.api-tester-legal a{color:var(--ink);font-weight:650;text-underline-offset:2px;}
.api-tester-twofa{padding:1rem;border:1px solid color-mix(in srgb,var(--amber) 25%,var(--line));border-radius:15px;background:color-mix(in srgb,var(--amber) 8%,var(--card));}
.api-tester-twofa h3{margin:0 0 .4rem;font-size:.95rem;}
.api-tester-twofa p{margin:0 0 .85rem;color:var(--muted);font-size:.75rem;line-height:1.5;}
.api-tester-profile{display:flex;align-items:center;gap:1rem;margin-bottom:1rem;padding:1rem;border:1px solid var(--line);border-radius:16px;background:linear-gradient(120deg,color-mix(in srgb,var(--blob-sage) 20%,var(--card)),color-mix(in srgb,var(--blob-pink) 14%,var(--card)));}
.api-tester-avatar{display:grid;place-items:center;width:52px;height:52px;flex:0 0 52px;border-radius:17px;background:var(--ink);color:var(--ink-contrast);font-family:'Syne',sans-serif;font-size:1.3rem;font-weight:800;}
.api-tester-profile-main{min-width:0;flex:1;}
.api-tester-profile-main strong{display:block;font-family:'Syne',sans-serif;font-size:1rem;overflow-wrap:anywhere;}
.api-tester-profile-main span{display:block;margin-top:.2rem;color:var(--muted);font-size:.72rem;}
.api-tester-profile-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem;margin-bottom:1rem;}
.api-tester-profile-item{padding:.75rem;border:1px solid var(--line);border-radius:13px;background:color-mix(in srgb,var(--field) 55%,transparent);}
.api-tester-profile-item small{display:block;color:var(--muted);font-size:.63rem;}
.api-tester-profile-item b{display:block;margin-top:.3rem;font-size:.78rem;overflow-wrap:anywhere;}
.api-tester-code-wrap{display:flex;flex-direction:column;width:min(100%,980px);height:100%;min-height:440px;margin:0 auto;overflow:hidden;border:1px solid var(--line);border-radius:18px;background:#171512;box-shadow:0 20px 50px -35px rgba(0,0,0,.7);}
.api-tester-code-head{display:flex;align-items:center;gap:.7rem;padding:.75rem .9rem;border-bottom:1px solid rgba(255,255,255,.09);color:#e8e1d8;font-size:.72rem;}
.api-tester-code-dots{display:flex;gap:5px;margin-right:.25rem;}.api-tester-code-dots i{width:8px;height:8px;border-radius:50%;background:#ed7b65;}.api-tester-code-dots i:nth-child(2){background:#e9be67;}.api-tester-code-dots i:nth-child(3){background:#75b987;}
.api-tester-code-head>span:not(.api-tester-code-dots){flex:1;color:#a59b8f;}
.api-tester-code-head .btn{border-color:rgba(255,255,255,.18);color:#f2ece4;}
.api-tester-code-head .btn:hover{background:rgba(255,255,255,.1);}
.api-tester-code{width:100%;flex:1;min-height:0;resize:none;padding:1rem;border:0;outline:0;background:transparent;color:#e8e1d8;font:500 .75rem/1.7 ui-monospace,SFMono-Regular,Consolas,monospace;tab-size:2;white-space:pre;overflow:auto;}
.api-tester-code-actions{display:flex;justify-content:flex-end;gap:.5rem;padding:.7rem .85rem;border-top:1px solid rgba(255,255,255,.09);}
.api-tester-secret-warning{margin-top:.65rem;color:var(--muted);font-size:.68rem;line-height:1.45;}
@keyframes apiTesterEnter{from{opacity:0;transform:translateY(12px) scale(.99);filter:blur(5px);}to{opacity:1;transform:none;filter:blur(0);}}
@keyframes apiTesterMessageIn{from{opacity:0;transform:translateY(8px) scale(.985);}to{opacity:1;transform:none;}}
@media(max-width:760px){.api-tester-main{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);}.api-tester-sidebar{flex-direction:row;gap:.45rem;padding:.55rem .8rem;border-right:0;border-bottom:1px solid var(--line);}.api-tester-sidebar-label{display:none;}.api-tester-mode{justify-content:center;padding:.55rem .7rem;font-size:.7rem;}.api-tester-mode-icon{width:28px;height:28px;flex-basis:28px;}.api-tester-key{min-width:0;max-width:44vw;}.api-tester-heading span{max-width:38vw;}}
@media(max-width:520px){.api-tester-header{gap:.55rem;padding:.7rem;}.api-tester-back{width:36px;height:36px;flex-basis:36px;border-radius:12px;}.api-tester-heading strong{font-size:.84rem;}.api-tester-heading span{font-size:.62rem;max-width:34vw;}.api-tester-key{max-width:34vw;padding:.35rem .4rem .35rem .55rem;}.api-tester-key input{font-size:.62rem;}.api-tester-key button{font-size:.62rem;}.api-tester-mode{gap:.35rem;padding:.5rem .45rem;font-size:.65rem;}.api-tester-pane{padding:.85rem;}.api-tester-chat{min-height:300px;max-height:54vh;}.api-tester-message{max-width:94%;}.api-tester-compose{align-items:stretch;flex-direction:column;}.api-tester-compose .btn{width:100%;}.api-tester-profile-grid{grid-template-columns:1fr;}.api-tester-code-wrap{min-height:360px;}}
@media(prefers-reduced-motion:reduce){.api-key-tester-shell,.api-tester-message,.api-tester-alert{animation:none!important;}.api-tester-back,.api-tester-mode,.api-tester-mode-icon,.api-tester-tab,.api-tester-auth-tab{transition:none!important;}}
@media(max-width:620px){.api-key-detail-view .key-stats{grid-template-columns:1fr;gap:.45rem;}.api-key-detail-view .key-stat{display:flex;align-items:center;justify-content:space-between;gap:.8rem;padding:.62rem .75rem;}.api-key-detail-view .key-stat b{margin:0;}.api-log-detail-heading{align-items:flex-start;}.api-log-detail-context{line-height:1.5;}}
@media(prefers-reduced-motion:reduce){.api-key-detail-view .key-actions .btn,.api-key-detail-view .api-log-row{transition:none!important;}.modal-overlay.api-log-detail-active .modal-box{animation:none!important;}}

/* ---------- профиль: баннер / аватар / темы ---------- */
.profile-banner-wrap{position:relative;border-radius:22px;overflow:hidden;background:linear-gradient(135deg,var(--blob-pink),var(--blob-sage));height:150px;margin:-1.6rem -1.75rem 0;}
.profile-banner-wrap.has-img{background-size:cover;background-position:center;}
.profile-banner-edit{position:absolute;right:14px;top:14px;background:rgba(0,0,0,.45);color:#fff;border:none;border-radius:100px;padding:7px 14px;font-family:'Inter',sans-serif;font-size:.72rem;font-weight:700;cursor:pointer;backdrop-filter:blur(6px);transition:background .18s;}
.profile-banner-edit:hover{background:rgba(0,0,0,.65);}
.profile-head-row{display:flex;align-items:flex-end;gap:1rem;padding:0 1.75rem;margin-top:-40px;margin-bottom:1.4rem;}
.profile-big-avatar-wrap{position:relative;flex-shrink:0;}
.profile-big-avatar{width:88px;height:88px;border-radius:50%;border:4px solid var(--card);background:linear-gradient(135deg,#e9a49e,#e4bfa0);background-size:cover;background-position:center;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:800;color:#fff;font-size:2rem;}
.profile-avatar-edit{position:absolute;right:-2px;bottom:-2px;width:30px;height:30px;border-radius:50%;background:var(--ink);color:var(--card);border:3px solid var(--card);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:.8rem;}
.profile-head-name{flex:1;min-width:0;padding-bottom:.3rem;}
.profile-head-name .nm{font-family:'Syne',sans-serif;font-weight:800;font-size:1.15rem;}
.profile-head-name .sub{font-size:.8rem;color:var(--muted);margin-top:2px;}
.theme-swatches{display:flex;gap:.85rem;flex-wrap:wrap;}
.theme-swatch{width:44px;height:44px;border-radius:50%;border:3px solid transparent;cursor:pointer;position:relative;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08);transition:border-color .2s, transform .15s;}
.theme-swatch:hover{transform:scale(1.06);}
.theme-swatch.active{border-color:var(--ink);}
.theme-swatch.active::after{content:'';position:absolute;width:10px;height:5px;left:50%;top:47%;margin:-3px 0 0 -5px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg);filter:drop-shadow(0 1px 1px rgba(0,0,0,.4));}
.theme-swatch-label{font-size:.66rem;color:var(--muted);text-align:center;margin-top:.4rem;}
.theme-swatch-item{display:flex;flex-direction:column;align-items:center;}
.key-stats{display:flex;gap:1.2rem;flex-wrap:wrap;margin-bottom:.7rem;}
.key-stat{font-size:.74rem;color:var(--muted);}
.key-stat b{color:var(--ink);font-weight:700;}
.key-actions{display:flex;gap:.5rem;flex-wrap:wrap;}

/* --- modal --- */
.modal-overlay{position:fixed;inset:0;background:rgba(24,20,16,0.42);z-index:50;display:none;align-items:center;justify-content:center;padding:max(1rem,var(--app-safe-top)) max(1rem,var(--app-safe-right)) max(1rem,var(--app-safe-bottom)) max(1rem,var(--app-safe-left));}
.modal-overlay.active{display:flex;}
.modal-overlay.game-details-active{background:transparent;}
.modal-overlay.game-details-active::before{position:fixed;inset:0;z-index:0;background:radial-gradient(ellipse at 15% 18%,rgba(226,86,79,.2),transparent 48%),radial-gradient(ellipse at 88% 85%,rgba(115,174,132,.2),transparent 46%),rgba(24,20,16,.66);content:'';opacity:0;animation:gameBackdropIn .48s ease-out forwards;pointer-events:none;}
.modal-overlay.game-details-active .modal-box{max-width:540px;padding:1.35rem;animation:gameModalEnter .58s cubic-bezier(.16,1,.3,1) both;}
.modal-overlay.game-details-closing::before{animation:gameBackdropOut .18s ease-in forwards;}
.modal-overlay.game-details-closing .modal-box{animation:gameModalExit .18s ease-in both;}
.modal-overlay.author-active .modal-box{animation:confirmCardIn .42s cubic-bezier(.2,1.25,.4,1) both;}
.modal-box{position:relative;z-index:1;background:var(--card);border-radius:24px;padding:1.9rem 1.8rem;max-width:440px;width:100%;max-height:min(88vh,calc(var(--tg-viewport-stable-height,100dvh) - var(--app-safe-top) - var(--app-safe-bottom) - 2rem));overflow-y:auto;overscroll-behavior:contain;box-shadow:0 30px 60px -20px rgba(60,40,20,0.3);animation:fadeUp .25s ease both;}
.toast-stack{position:fixed;right:max(18px,var(--app-safe-right));bottom:calc(24px + var(--app-safe-bottom));z-index:120;display:flex;width:min(360px,calc(100vw - 32px));flex-direction:column;align-items:stretch;gap:.55rem;pointer-events:none;}
.toast-card{position:relative;display:flex;align-items:center;gap:.7rem;overflow:hidden;padding:.72rem .85rem;border:1px solid color-mix(in srgb,var(--ink) 10%,var(--line));border-radius:15px;background:color-mix(in srgb,var(--card) 91%,transparent);color:var(--ink);box-shadow:0 14px 36px -18px rgba(0,0,0,.48);-webkit-backdrop-filter:blur(18px) saturate(140%);backdrop-filter:blur(18px) saturate(140%);pointer-events:auto;animation:toastIn .28s cubic-bezier(.2,.9,.25,1.15) both;}
.toast-card.error{border-color:color-mix(in srgb,var(--red) 28%,var(--line));}
.toast-mark{display:grid;place-items:center;width:30px;height:30px;flex:0 0 30px;border-radius:10px;background:color-mix(in srgb,var(--blob-sage) 42%,var(--card));color:var(--green);font-size:.9rem;font-weight:900;}
.toast-card.error .toast-mark{background:color-mix(in srgb,var(--red) 12%,var(--card));color:var(--red);}
.toast-copy{min-width:0;flex:1;font-size:.76rem;font-weight:650;line-height:1.4;overflow-wrap:anywhere;}
.toast-close{display:grid;place-items:center;width:25px;height:25px;flex:0 0 25px;border:0;border-radius:50%;background:transparent;color:var(--muted);font-size:1.05rem;cursor:pointer;}
.toast-close:hover{background:var(--field);color:var(--ink);}
.toast-progress{position:absolute;right:0;bottom:0;left:0;height:2px;background:color-mix(in srgb,var(--blob-sage) 80%,var(--green));transform-origin:left;animation:toastProgress var(--toast-duration,3.4s) linear forwards;}
.toast-card.error .toast-progress{background:var(--red);}
@keyframes toastIn{from{opacity:0;transform:translateY(12px) scale(.96);}to{opacity:1;transform:translateY(0) scale(1);}}
@keyframes toastOut{to{opacity:0;transform:translateY(8px) scale(.97);}}
@keyframes toastProgress{to{transform:scaleX(0);}}
@media(max-width:560px){.toast-stack{right:12px;bottom:calc(94px + var(--app-safe-bottom));width:min(350px,calc(100vw - 24px));}}
@media(prefers-reduced-motion:reduce){.toast-card,.toast-progress{animation:none;}}
.modal-title{font-family:'Syne',sans-serif;font-weight:800;font-size:1.15rem;margin-bottom:1.1rem;}
.modal-actions{display:flex;gap:.6rem;margin-top:1.1rem;}
.modal-actions .btn{flex:1;}
.pay-shell{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;text-align:center;min-height:260px;}
.pay-hero{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.7rem;}
.pay-ring{width:72px;height:72px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#f7ecd0,#e7ddff);color:var(--ink);box-shadow:0 18px 32px -18px rgba(120,100,80,.45);}
.pay-ring-inner{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--ink);color:var(--ink-contrast);font-size:1.2rem;}
.pay-success-badge{width:72px;height:72px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#dff7e8,#c9ebd4);color:var(--green);box-shadow:0 18px 32px -18px rgba(46,140,80,.45);font-size:1.8rem;}
.pay-title{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(1.8rem,4vw,2.4rem);letter-spacing:-.07em;line-height:1.04;}
.pay-subtitle{max-width:360px;color:var(--muted);font-size:.88rem;line-height:1.6;}
.pay-status-box{width:100%;padding:1rem 1rem;border-radius:16px;background:var(--field);border:1px solid var(--field-border);display:flex;flex-direction:column;gap:.5rem;align-items:center;}
.pay-spinner{width:26px;height:26px;border-radius:50%;border:3px solid rgba(24,20,16,.14);border-top-color:var(--ink);animation:spin .9s linear infinite;}
.pay-status-title{font-weight:800;font-size:.9rem;}
.pay-status-text{font-size:.76rem;color:var(--muted);line-height:1.5;}
.pay-action-row{display:flex;gap:.6rem;width:100%;}
.pay-action-row .btn{flex:1;}
@keyframes spin{to{transform:rotate(360deg);}}

/* --- ticket detail (admin) --- */
.detail-back{display:inline-flex;align-items:center;gap:6px;font-size:.78rem;font-weight:600;color:var(--muted);cursor:pointer;margin-bottom:1rem;}
.detail-back:hover{color:var(--ink);}
.status-btn-row{display:flex;gap:.6rem;flex-wrap:wrap;margin:1rem 0;}
.status-btn{flex:1;min-width:130px;padding:11px;border-radius:12px;border:1px solid var(--field-border);background:var(--field);font-family:'Inter',sans-serif;font-size:.8rem;font-weight:700;color:var(--ink);cursor:pointer;transition:all .15s;}
.status-btn.st-open.is-active{background:#fbf1e0;border-color:#f0deb6;color:var(--amber);}
.status-btn.st-progress.is-active{background:#e9f2fb;border-color:#c9dff3;color:#2f6fa8;}
.status-btn.st-closed.is-active{background:#e9f6ec;border-color:#cfe9d5;color:var(--green);}

/* ---------- планы подписки (Fernie+ / Fernie+ Pro) ---------- */
.plan-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem;align-items:stretch;}
@media(max-width:720px){.plan-grid{grid-template-columns:1fr;}}
.plan-card{position:relative;border-radius:22px;padding:1.15rem 1.2rem 1.2rem;border:1px solid var(--line);background:var(--card);display:flex;flex-direction:column;gap:.7rem;overflow:hidden;transition:transform .32s cubic-bezier(.22,1,.36,1), box-shadow .32s cubic-bezier(.22,1,.36,1), border-color .32s;}
.plan-card::before{content:'';position:absolute;width:150px;height:150px;border-radius:50%;top:-80px;right:-60px;background:var(--blob-pink);opacity:.13;filter:blur(6px);pointer-events:none;transition:transform .5s cubic-bezier(.22,1,.36,1), opacity .5s;}
.plan-card.plan-pro::before{background:#8a6be0;opacity:.15;}
.plan-card.plan-pro{border-color:#e1d3f7;}
.plan-card>*{position:relative;z-index:1;}
.plan-top-row{display:flex;align-items:flex-start;justify-content:space-between;gap:.5rem;}
.plan-badge{display:inline-flex;align-items:center;gap:5px;font-size:.62rem;font-weight:800;letter-spacing:.5px;text-transform:uppercase;padding:4px 10px;border-radius:100px;background:var(--field);border:1px solid var(--field-border);color:#8a7a63;width:fit-content;transition:transform .3s cubic-bezier(.22,1,.36,1);}
.plan-badge.pro{background:#efe4fb;border-color:#ddc8f5;color:#7c4fc9;}
.plan-price-wrap{display:flex;align-items:flex-end;gap:.45rem;flex-wrap:wrap;min-height:52px;}
.plan-price-main{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(1.8rem, 3vw, 2.6rem);line-height:1;letter-spacing:-.07em;display:inline-flex;align-items:center;justify-content:flex-start;min-width:120px;transform-origin:center;}
.plan-price-main.price-animating{animation:priceSlot .28s cubic-bezier(.2,.8,.2,1);}
.plan-price-sub{font-size:.78rem;color:var(--muted);margin-bottom:7px;}
@keyframes priceSlot{0%{opacity:0;transform:translateY(8px) scale(.94);}45%{opacity:1;transform:translateY(-3px) scale(1.03);}100%{opacity:1;transform:translateY(0) scale(1);}}
.plan-title{font-family:'Syne',sans-serif;font-weight:800;font-size:1.15rem;letter-spacing:-.3px;margin-top:.35rem;}
.plan-desc{font-size:.78rem;color:var(--muted);line-height:1.4;margin-top:.1rem;}
.plan-features{display:flex;flex-direction:column;gap:.4rem;}
.plan-feature{display:flex;align-items:center;gap:.55rem;font-size:.82rem;font-weight:600;border-radius:10px;padding:2px 4px;margin:0 -4px;transition:background .22s, transform .22s;}
.plan-feature .pf-ico{width:23px;height:23px;border-radius:7px;background:var(--field);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--ink);transition:transform .3s cubic-bezier(.34,1.56,.64,1), background .22s, color .22s;}
.plan-feature .pf-ico i{width:11px;height:11px;}
.plan-card.plan-pro .plan-feature .pf-ico{background:#efe4fb;color:#7c4fc9;}
.plan-divider{height:1px;background:var(--line);margin:.1rem 0;}
.plan-terms{display:flex;flex-direction:column;gap:.32rem;}
.plan-terms-label{font-size:.62rem;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:var(--muted);margin-bottom:.1rem;}
.plan-term{display:flex;align-items:baseline;gap:.4rem;font-size:.76rem;line-height:1.4;color:var(--muted);}
.plan-term::before{content:'';flex-shrink:0;width:4px;height:4px;border-radius:50%;background:var(--muted);margin-top:.5em;opacity:.6;transition:transform .25s, opacity .25s;}
.plan-term b{color:var(--ink);font-weight:700;}
.plan-duration-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45rem;}
.plan-duration-pill{padding:.55rem .6rem;border-radius:12px;border:1px solid var(--field-border);background:var(--field);color:var(--ink);display:flex;flex-direction:column;align-items:flex-start;gap:.15rem;cursor:pointer;transition:transform .18s ease, border-color .18s ease, background .18s ease;}
.plan-duration-pill.active{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.2);}
.plan-duration-label{font-size:.62rem;font-weight:700;color:var(--muted);}
.plan-duration-price{font-size:.8rem;font-weight:800;letter-spacing:-.02em;}
.plan-cta{margin-top:.2rem;width:100%;padding:12px;border-radius:999px;border:none;font-family:'Inter',sans-serif;font-weight:700;font-size:.84rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;color:#fff;background:linear-gradient(120deg,#e2914f,#e2564f);background-size:160% 160%;background-position:0% 50%;transition:opacity .15s, transform .22s cubic-bezier(.34,1.56,.64,1), box-shadow .25s, background-position .5s;text-decoration:none;}
.plan-cta:hover{opacity:.96;box-shadow:0 12px 22px -10px rgba(226,86,79,.45);}
.plan-cta:active{transform:scale(.98);}
.plan-cta.pro{background:linear-gradient(120deg,#8a6be0,#5f7ce8);background-size:160% 160%;}
.plan-cta.pro:hover{box-shadow:0 12px 22px -10px rgba(95,124,232,.45);}
.plan-cta.is-disabled{background:var(--field);color:var(--muted);border:1px solid var(--field-border);cursor:default;pointer-events:none;}
.plan-pay-row{display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center;}
.plan-pay-chip{font-size:.66rem;font-weight:700;padding:4px 10px;border-radius:100px;background:var(--field);border:1px solid var(--field-border);color:var(--muted);transition:transform .22s cubic-bezier(.34,1.56,.64,1), background .2s, border-color .2s, color .2s;cursor:pointer;}
.plan-pay-chip.active{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.18);color:var(--ink);}

@media (hover:hover) and (pointer:fine) and (min-width:901px){
  .panel:not(.hero-panel),.stat-box,.overview-account-item,.overview-subscription,.subscription-action-card,.subscription-bg-item,.game-card,.item-card,.post-card,.udg-gift-card,.udg-transaction,.ticket-row,.key-card,.key-list-card,.key-value-box,.chat-row,.search-row,.social-profile-gift,.plan-card,.api-log-row{
    transition:transform .34s cubic-bezier(.22,1,.36,1),box-shadow .34s ease,border-color .3s ease,background-color .3s ease;
  }
  .panel:not(.hero-panel):hover,.stat-box:hover,.overview-account-item:hover,.overview-subscription:hover,.subscription-action-card:hover,.subscription-bg-item:hover,.game-card:hover,.item-card:hover,.post-card:hover,.udg-gift-card:hover,.udg-transaction:hover,.ticket-row:hover,.key-card:hover,.key-list-card:hover,.key-value-box:hover,.chat-row:hover,.search-row:hover,.social-profile-gift:hover,.plan-card:hover,.api-log-row:hover{
    transform:translateY(-3px);
    border-color:color-mix(in srgb,var(--ink) 22%,var(--line));
    box-shadow:0 16px 32px -23px rgba(27,20,15,.44),0 0 0 1px color-mix(in srgb,var(--ink) 4%,transparent);
  }
  .post-card,.udg-gift-card,.social-profile-gift,.ticket-row,.key-card,.key-list-card,.game-card,.item-card,.stat-box{animation:desktopCardEnter .42s cubic-bezier(.22,1,.36,1);}
  #feedBody .post-card:nth-child(2){animation-delay:.035s;}
  #feedBody .post-card:nth-child(3){animation-delay:.07s;}
  #feedBody .post-card:nth-child(4){animation-delay:.105s;}
  #feedBody .post-card:nth-child(5){animation-delay:.14s;}
  #feedBody .post-card:nth-child(6){animation-delay:.175s;}
  #feedBody .post-card:nth-child(7){animation-delay:.21s;}
  .post-card:hover .post-media img,.udg-gift-card:hover .udg-gift-art img,.social-profile-gift:hover .social-profile-gift-art img{transform:scale(1.035);}
  .post-media img,.udg-gift-art img,.social-profile-gift-art img{transition:transform .65s cubic-bezier(.22,1,.36,1);}
  .overview-subscription:hover .overview-subscription-action{transform:rotate(12deg) scale(1.08);box-shadow:0 8px 18px -12px rgba(0,0,0,.4);}
  .subscription-action-card:hover h3{transform:translateX(3px);}
  .subscription-action-card h3{transition:transform .3s cubic-bezier(.22,1,.36,1);}
}
@keyframes desktopCardEnter{from{opacity:0;transform:translateY(9px) scale(.99);}to{opacity:1;transform:translateY(0) scale(1);}}
@media(prefers-reduced-motion:reduce){
  .panel:not(.hero-panel),.stat-box,.overview-account-item,.overview-subscription,.subscription-action-card,.subscription-bg-item,.game-card,.item-card,.post-card,.udg-gift-card,.udg-transaction,.ticket-row,.key-card,.key-list-card,.chat-row,.search-row,.social-profile-gift,.plan-card,.post-media img,.udg-gift-art img,.social-profile-gift-art img,.subscription-action-card h3,.admin-table tbody tr{animation:none!important;transition:none!important;}
}

/* --- живые hover-анимации карточек подписки (только для устройств с точным курсором) --- */
@media (hover:hover) and (pointer:fine){
  .plan-card:hover{transform:translateY(-6px);box-shadow:0 26px 44px -22px rgba(60,40,20,.28);border-color:#e2d3bc;}
  .plan-card.plan-pro:hover{border-color:#c9aef2;box-shadow:0 26px 44px -22px rgba(95,60,180,.28);}
  .plan-card:hover::before{transform:scale(1.25) translate(6px,6px);opacity:.2;}
  .plan-card:hover .plan-badge{transform:translateY(-2px);}
  .plan-feature:hover{background:var(--field);transform:translateX(3px);}
  .plan-feature:hover .pf-ico{transform:scale(1.12) rotate(-6deg);}
  .plan-card.plan-pro .plan-feature:hover .pf-ico{background:#e4d4fb;}
  .plan-term:hover{color:var(--ink);}
  .plan-term:hover::before{transform:scale(1.6);opacity:1;background:var(--amber);}
  .plan-cta:not(.is-disabled):hover{transform:translateY(-2px);background-position:100% 50%;}
  .plan-pay-chip:hover{transform:translateY(-2px);border-color:#d8c3af;color:var(--ink);}
}

/* ===== мобильная нижняя панель (Главная / Меню / Профиль) — базовые стили ДО медиа-запроса, чтобы медиа-override гарантированно выигрывал каскад ===== */
.mobile-tabbar{
  display:none;
  position:fixed;
  left:50%;
  bottom:calc(14px + var(--app-safe-bottom));
  transform:translateX(-50%);
  z-index:46;
  background:rgba(30,28,26,.45);
  border:1px solid rgba(255,255,255,.12);
  -webkit-backdrop-filter:blur(20px) saturate(140%);
  backdrop-filter:blur(20px) saturate(140%);
  border-radius:999px;
  padding:7px;
  gap:2px;
  box-shadow:0 16px 34px -14px rgba(0,0,0,.45);
}
.mtab-slider{
  position:absolute;
  top:7px;bottom:7px;left:7px;
  width:0;
  border-radius:999px;
  background:rgba(232,80,70,.75);
  -webkit-backdrop-filter:blur(6px);
  backdrop-filter:blur(6px);
  box-shadow:0 4px 20px rgba(232,80,70,.35);
  transition:transform .32s cubic-bezier(.65,0,.35,1), width .32s cubic-bezier(.65,0,.35,1);
  z-index:0;
}
.mtab{
  position:relative;z-index:1;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
  min-width:74px;padding:8px 12px;border:none;background:transparent;border-radius:999px;
  color:rgba(255,255,255,.5);font-family:'Inter',sans-serif;font-size:.64rem;font-weight:700;
  cursor:pointer;transition:color .2s;-webkit-tap-highlight-color:transparent;
}
.mtab .cico{transform:scale(1.3);}
.mtab.active{color:#fff;}
/* кнопка закрытия мобильного меню — по умолчанию (в т.ч. на ПК) всегда скрыта */
.mobile-menu-close-btn{display:none;}

@media(max-width:900px){
  .dash-shell{flex-direction:column;align-items:stretch;}

  /* обычный сайдбар на телефоне не показываем — вместо него нижняя панель + полноэкранное меню */
  .sidebar{display:none;}
  body.mobile-menu-open .sidebar{
    display:flex;
    position:fixed;
    inset:0;
    width:100%;
    z-index:45;
    background:var(--bg);
    padding:calc(1.4rem + var(--app-safe-top)) calc(1.1rem + var(--app-safe-right)) calc(104px + var(--app-safe-bottom)) calc(1.1rem + var(--app-safe-left));
    overflow-y:auto;
    -webkit-overflow-scrolling:touch;
    animation:mobileMenuIn .22s ease both;
  }
  body.mobile-menu-open .sidebar .profile-card{display:none;}

  body.mobile-menu-open .mobile-menu-close-btn{
    display:flex;align-items:center;justify-content:center;
    position:absolute;top:1.3rem;right:1.1rem;
    width:34px;height:34px;border-radius:50%;
    background:var(--field);border:1px solid var(--field-border);
    color:var(--ink);cursor:pointer;
  }

  /* разделы — на весь экран, без "плавающей карточки": убираем внешние отступы страницы и скругления панелей */
  #dash-page{min-height:var(--tg-viewport-stable-height,100dvh);padding:max(.75rem,var(--app-safe-top)) var(--app-safe-right) 0 var(--app-safe-left);gap:0;}
  .panel{border-radius:0;}

  /* место под нижнюю панель, чтобы контент не перекрывался */
  .content{padding-bottom:calc(96px + var(--app-safe-bottom));}
  .mobile-content-back{display:flex;align-items:center;gap:6px;width:fit-content;font-size:.78rem;font-weight:700;color:var(--ink);cursor:pointer;padding:8px 14px 8px 10px;margin:.9rem 1rem .2rem;background:var(--field);border:1px solid var(--field-border);border-radius:100px;transition:border-color .15s, transform .15s;}
  .mobile-content-back:active{transform:scale(.97);}
  body.mobile-menu-open .content{display:none;}

  .mobile-tabbar{display:flex;}

  /* на телефоне инпуты минимум 16px — иначе iOS Safari зумит страницу при фокусе */
  input,textarea,select{font-size:16px !important;}

  /* фон страницы = цвет карточек, чтобы блоки заполняли весь экран одним цветом */
  body{background:var(--page-bg);}
  #dash-page,.dash-shell,.content,.dash-section{overflow:visible;}
  .hero-panel{margin-inline:20px;border-radius:22px;}
  .hero-panel::before{inset:-20px;}
}

.footer-legal{
  width:100%;
  padding:1.25rem 1.2rem 1.8rem;
  text-align:center;
  color:var(--muted);
  font-size:.82rem;
  line-height:1.6;
}
.footer-legal-inner{
  max-width:760px;
  margin:0 auto;
  border-top:1px solid var(--line);
  padding-top:1.1rem;
}
.footer-legal strong{
  color:var(--ink);
  font-weight:700;
}
.footer-legal a{
  color:var(--ink);
  text-decoration:none;
  font-weight:600;
}
.footer-legal a:hover{ text-decoration:underline; }
.footer-legal .links{ display:flex; align-items:center; justify-content:center; gap:.55rem; flex-wrap:wrap; margin-top:.25rem; }
.footer-legal .links .dot{ opacity:.5; }

@keyframes mobileMenuIn{ from{opacity:0;transform:translateY(14px);} to{opacity:1;transform:translateY(0);} }

/* ===== запрет масштабирования сайта (пинч-зум / двойной тап) ===== */
html,body{touch-action:manipulation;}
:is(h1,h2,h3,h4,h5,h6,.brand,.auth-title,.panel-title,.hero-name,.overview-subscription-title,.overview-account-value,.subscription-status-title,.plan-title,.plan-price-main,.udg-balance-value,.udg-exchange-price,.stat-value,.game-name,.game-detail-title,.game-detail-stat-value,.chat-empty-title,.profile-head-name .nm,.game-stats-title,.api-tester-heading strong){font-family:'Instrument Sans',sans-serif;font-weight:600;letter-spacing:normal;}
button,input,textarea,select{font-family:'Instrument Sans',sans-serif;}
body{background:var(--page-bg);color:var(--ink);}
#auth-page{padding:24px;}
.auth-wrap{max-width:400px;}
.auth-card{padding:32px;background:var(--card);border:1px solid var(--line);border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.06);animation:fadeUp .3s cubic-bezier(.22,1,.36,1) both;}
.auth-title{margin-bottom:8px;font-size:30px;line-height:1.2;}
.auth-subtitle{margin-bottom:24px;color:var(--muted);font-size:15px;line-height:22px;}
.field{margin-bottom:16px;}
.field-label{margin-bottom:8px;color:var(--muted);font-size:13px;font-weight:500;letter-spacing:0;text-transform:none;}
.field-input{min-height:44px;padding:10px 12px;border-color:var(--field-border);border-radius:10px;background:var(--field);font-size:15px;}
.field-input::placeholder{color:var(--muted);opacity:.8;}
.field-input:focus{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 16%,transparent);}
.eye-btn{color:var(--muted);}
.forgot-row{margin-top:-4px;margin-bottom:20px;}
.forgot-link,.switch-row{font-size:14px;}
.submit-btn{min-height:48px;padding:12px 20px;border-radius:10px;background:var(--ink);font-size:15px;font-weight:500;transition:background-color .16s,color .16s,opacity .16s,transform .16s;}
.submit-btn:hover{opacity:.9;}
.switch-row{margin-top:20px;}
.switch-link{color:var(--accent);font-weight:600;}
.form-section{animation:fadeUp .2s cubic-bezier(.22,1,.36,1) both;}
#dash-page{max-width:100%;padding:24px;}
.dash-shell{max-width:1440px;gap:24px;}
.sidebar{gap:16px;top:24px;}
.brand{font-size:18px;}
.brand-dot{width:6px;height:6px;border-radius:2px;background:var(--accent);}
.nav-group{gap:4px;}
.nav-group-label{margin:12px 0 4px;padding:0 8px;font-size:12px;font-weight:500;letter-spacing:0;text-transform:none;}
.nav-block{min-height:36px;padding:8px 12px;gap:8px;border-color:var(--line);border-radius:10px;background:var(--card);font-size:14px;font-weight:500;transition:background-color .16s,color .16s,border-color .16s;}
.nav-block:hover{border-color:var(--field-border);background:var(--field);}
.nav-block.active{background:var(--ink);color:var(--ink-contrast);border-color:var(--ink);}
.nav-block.sub{padding:8px 12px 8px 20px;font-size:13px;}
.nav-block .nav-badge{border-radius:6px;background:var(--field);color:var(--muted);font-weight:500;}
.profile-card,.panel,.key-card,.key-list-card,.chat-row,.ticket-row,.item-card,.game-card,.post-card,.subscription-action-card,.plan-card,.udg-transaction,.udg-gift-card,.social-profile-gift,.udg-chart-panel,.udg-recent-trades{border-color:var(--line);border-radius:16px;background:var(--card);box-shadow:none;}
.profile-card{padding:12px;}
.panel{padding:24px;}
.panel-head{margin-bottom:16px;}
.hero-panel{background:var(--card);}
.hero-panel::before,.hero-accent::before,.hero-accent::after,.overview-subscription::after,.api-outage-card::before,.api-outage-card::after,.subscription-status-card::before,.subscription-status-card::after,.udg-balance-card::after,.udg-recent-trades::before,.plan-card::before{display:none;}
.hero-avatar,.profile-avatar,.post-avatar,.social-profile-avatar,.profile-big-avatar,.author-modal-avatar{background-color:var(--accent);background-image:none;}
.api-outage-icon{border-color:var(--line);background:var(--field);color:var(--muted);box-shadow:none;animation:none;}
.api-outage-icon::after,.subscription-status-orb::before,.subscription-status-orb::after{display:none;}
.subscription-status-orb{border-color:var(--line);background:var(--field);color:var(--accent);box-shadow:none;}
.subscription-status-orb-symbol{color:var(--accent);text-shadow:none;}
.game-ico{border-color:var(--line);background:var(--field);color:var(--muted);box-shadow:none;}
.hero-panel .hero-greet{font-size:13px;font-weight:500;letter-spacing:0;text-transform:none;}
.hero-panel .hero-name{font-size:22px;}
.overview-subscription{padding:16px;border:1px solid var(--line);border-radius:12px;background:var(--field);background-image:none;animation:none;}
.overview-subscription[data-tier]{border-color:var(--line);background:var(--field);background-image:none;}
.overview-subscription-kicker,.subscription-status-eyebrow,.udg-state-kicker,.game-stats-kicker,.game-detail-eyebrow,.api-outage-label{font-size:12px;font-weight:500;letter-spacing:0;text-transform:none;}
.overview-subscription-title{font-size:22px;letter-spacing:0;}
.overview-account-grid{gap:8px;padding:8px;border-color:var(--line);border-radius:12px;background:var(--field);}
.overview-account-item{padding:12px;border-color:var(--line);border-radius:8px;background:var(--card);}
.overview-account-label{font-size:13px;font-weight:500;}
.overview-account-value{font-size:16px;font-weight:600;}
.pill,.nav-badge,.subscription-status-badge,.udg-exchange-pill,.udg-gift-market-badge,.ticket-chip,.plan-badge,.plan-pay-chip,.plan-duration-pill,.api-log-row-status,.api-log-result{border-radius:8px;letter-spacing:0;text-transform:none;font-weight:500;}
.btn,.submit-btn,.link-cta,.plus-action,.plan-cta,.game-stats-open-games,.subscription-bg-add{min-height:40px;padding:10px 16px;border-radius:10px;font-family:'Instrument Sans',sans-serif;font-size:14px;font-weight:500;transition:background-color .16s,color .16s,border-color .16s,opacity .16s,transform .16s;}
.btn-dark{background:var(--ink);color:var(--ink-contrast);}
.btn-outline{border-color:var(--field-border);background:transparent;color:var(--ink);}
.link-cta,.plus-action,.plan-cta{background:var(--accent);color:var(--accent-contrast);}
.plan-cta.pro{background:var(--ink);color:var(--ink-contrast);}
.plan-cta.is-disabled{background:var(--field);color:var(--muted);}
.tabs,.udg-my-tabs,.social-profile-sections,.subscription-bg-tabs{padding:4px;border-color:var(--line);border-radius:12px;background:var(--field);}
.tab-btn,.udg-my-tab,.subscription-bg-tab,.social-profile-section-tab{font-weight:500;letter-spacing:0;}
.tabs-slider,.subscription-bg-slider{border-radius:8px;background:var(--ink);}
.tab-btn.active,.subscription-bg-tab.active{color:var(--ink-contrast);}
.overview-subscription,.subscription-status-card,.udg-balance-card,.udg-recent-trades,.game-stats-empty,.game-card,.game-detail-hero,.plan-card,.api-outage-card{background-color:var(--card);background-image:none;box-shadow:none;}
.subscription-status-card.plus,.subscription-status-card.pro,.subscription-status-card.none{background:var(--card);}
.subscription-status-card{border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:16px;animation:none;}
.subscription-status-title,.game-stats-title,.game-detail-title,.game-detail-stat-value{font-weight:600;letter-spacing:0;}
.udg-balance-card{min-height:144px;border-color:var(--line);border-radius:16px;}
.udg-coin-mark{background:var(--accent);box-shadow:none;}
.udg-exchange-price,.udg-balance-value,.stat-value{font-variant-numeric:tabular-nums;}
.udg-trades-live{border-color:var(--line);background:var(--field);color:var(--muted);letter-spacing:0;}
.udg-recent-trades{border:1px solid var(--line);}
.udg-chart-panel{background:var(--card);}
.chat-fab{background:var(--accent);box-shadow:none;}
.mobile-tabbar{border-color:color-mix(in srgb,var(--ink) 14%,transparent);border-radius:999px;background:color-mix(in srgb,var(--card) 72%,transparent);box-shadow:0 8px 24px rgba(0,0,0,.12);-webkit-backdrop-filter:blur(18px) saturate(135%);backdrop-filter:blur(18px) saturate(135%);}
.mtab{color:var(--muted);font-weight:500;}
.mtab.active{color:var(--ink);}
.mtab-slider{border-radius:999px;background:color-mix(in srgb,var(--accent) 14%,var(--card));box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;}
.footer-legal{font-size:13px;}
.footer-legal-inner{border-color:var(--line);}
.footer-legal a:hover{color:var(--accent);}
.api-outage-card,.overview-subscription,.subscription-status-card,.subscription-status-orb,.subscription-status-dot,.udg-recent-trades::before,.udg-trades-live i,.game-stats-empty::before,.game-stats-empty-icon::after,.game-card,.game-detail-shell::before,.plan-card,.plan-card::before,.plan-cta,.profile-card,.nav-block,.chat-fab{animation:none;}
.api-outage-card{border-color:var(--line);border-radius:16px;}
.api-outage-title,.api-outage-description,.subscription-status-desc{color:var(--ink);}
.plan-card.plan-pro{border-color:var(--line);}
.plan-card.plan-pro .plan-feature .pf-ico{background:var(--field);color:var(--muted);}
.plan-feature:hover,.plan-term:hover{background:transparent;color:var(--ink);transform:none;}
.plan-feature:hover .pf-ico,.plan-card:hover .plan-badge{transform:none;}
.plan-cta:not(.is-disabled):hover,.btn:hover,.link-cta:hover,.plus-action:hover{transform:none;box-shadow:none;}
.nav-group-label,.field-label,.api-outage-label,.overview-subscription-kicker,.subscription-status-eyebrow,.udg-state-kicker,.game-stats-kicker{color:var(--muted);}
.panel-title,.plan-title,.stat-label,.game-name,.profile-name,.post-author-name{font-weight:600;}
.modal-box{border:1px solid var(--line);border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.1);}
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .overview-subscription-kicker,
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .overview-account-label,
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .plan-badge:not(.pro),
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .pill:not(.pill-green):not(.pill-red):not(.pill-amber),
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .api-outage-label{color:var(--muted);}
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .overview-subscription-title,
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .overview-account-value,
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .api-outage-title,
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .api-outage-description,
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .subscription-status-title{color:var(--ink);}
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .overview-subscription-desc,
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .subscription-status-desc{color:var(--muted);}
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .field-input::placeholder{color:var(--muted);}
body{position:relative;isolation:isolate;}
body::before{position:fixed;inset:-18%;z-index:0;content:'';background:radial-gradient(ellipse at 18% 22%,color-mix(in srgb,var(--accent) 10%,transparent),transparent 34%),radial-gradient(ellipse at 78% 24%,color-mix(in srgb,var(--blob-sage) 13%,transparent),transparent 32%),radial-gradient(ellipse at 72% 78%,color-mix(in srgb,#d7b982 13%,transparent),transparent 38%);transform:translate3d(-1.5%,0,0) scale(1.02);animation:ambientFlow 26s cubic-bezier(.45,0,.55,1) infinite alternate;pointer-events:none;}
.page,.footer-legal{position:relative;z-index:1;}
.auth-card,.panel,.profile-card,.key-card,.key-list-card,.chat-row,.ticket-row,.item-card,.game-card,.post-card,.subscription-action-card,.plan-card,.udg-transaction,.udg-gift-card,.social-profile-gift,.udg-chart-panel,.udg-recent-trades,.api-outage-card,.overview-subscription,.subscription-status-card,.modal-box{border-radius:20px;transition:transform .28s cubic-bezier(.22,1,.36,1),border-color .24s cubic-bezier(.22,1,.36,1),background-color .24s cubic-bezier(.22,1,.36,1),box-shadow .28s cubic-bezier(.22,1,.36,1);}
.field-input,.btn,.submit-btn,.link-cta,.plus-action,.plan-cta,.game-stats-open-games,.subscription-bg-add,.nav-block,.tab-btn,.udg-my-tab,.subscription-bg-tab,.social-profile-section-tab,.mobile-content-back,.chat-fab{transition:transform .22s cubic-bezier(.22,1,.36,1),background-color .22s cubic-bezier(.22,1,.36,1),border-color .22s cubic-bezier(.22,1,.36,1),color .22s cubic-bezier(.22,1,.36,1),box-shadow .22s cubic-bezier(.22,1,.36,1),opacity .22s cubic-bezier(.22,1,.36,1);}
.field-input{border-radius:12px;}
.auth-card{border-radius:22px;}
.panel,.profile-card,.key-card,.key-list-card,.chat-row,.ticket-row,.item-card,.game-card,.post-card,.subscription-action-card,.plan-card,.udg-transaction,.udg-gift-card,.social-profile-gift,.udg-chart-panel,.udg-recent-trades,.api-outage-card,.subscription-status-card,.modal-box{border-radius:20px;}
.overview-subscription,.overview-account-grid,.udg-balance-card,.udg-recent-trades,.subscription-bg-tabs,.social-profile-sections,.tabs,.udg-my-tabs{border-radius:16px;}
.overview-account-item,.field-input,.btn,.submit-btn,.link-cta,.plus-action,.plan-cta,.game-stats-open-games,.subscription-bg-add,.nav-block,.mobile-content-back{border-radius:12px;}
.dash-section.active{animation:sectionReveal .36s cubic-bezier(.22,1,.36,1) both;}
.modal-box{animation:fadeUp .3s cubic-bezier(.22,1,.36,1) both;}
.form-section{animation:fadeUp .28s cubic-bezier(.22,1,.36,1) both;}
.profile-card:hover,.plan-card:hover,.subscription-action-card:hover,.key-list-card:hover,.udg-gift-card:hover,.social-profile-gift:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ink) 14%,var(--line));box-shadow:0 10px 24px rgba(36,35,32,.06);}
.overview-subscription:hover,.subscription-status-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--accent) 24%,var(--line));box-shadow:0 10px 24px rgba(36,35,32,.06);}
.game-card:hover,.chat-row:hover,.ticket-row:hover,.udg-transaction:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(36,35,32,.06);}
.btn:active,.submit-btn:active,.link-cta:active,.plus-action:active,.plan-cta:active{transform:scale(.98);}
.nav-block:hover,.tab-btn:hover,.udg-my-tab:hover,.subscription-bg-tab:hover,.social-profile-section-tab:hover{transition-duration:.18s;}
@keyframes ambientFlow{0%{transform:translate3d(-1.5%,-.5%,0) scale(1.02);}50%{transform:translate3d(1.2%,1.4%,0) scale(1.05);}100%{transform:translate3d(-.5%,1.8%,0) scale(1.03);}}
@keyframes sectionReveal{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
@media(max-width:900px){
  #dash-page{padding:max(12px,var(--app-safe-top)) var(--app-safe-right) 0 var(--app-safe-left);}
  .panel{border-radius:16px;}
  .hero-panel{margin-inline:12px;border-radius:20px;}
  .mobile-content-back{margin:12px 16px 4px;padding:8px 12px;border-radius:10px;font-weight:500;}
}
@media(max-width:560px){
  #auth-page{padding:16px;}
  .auth-card{padding:24px;}
  .auth-title{font-size:26px;}
  .panel{padding:16px;}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;}
  body::before{animation:none;}
}

.recap-nav-block{position:relative;isolation:isolate;overflow:hidden;border-color:rgba(186,126,56,.34);background:linear-gradient(112deg,#583328,#8b4e2f 52%,#a87936);color:#fff8e9;box-shadow:0 10px 24px -16px rgba(106,57,32,.65);}
.recap-nav-block::before{position:absolute;z-index:-1;inset:-80% auto -80% -35%;width:35%;content:'';background:linear-gradient(90deg,transparent,rgba(255,255,255,.2),transparent);transform:rotate(22deg);animation:recapNavShine 5.2s ease-in-out infinite;}
.recap-nav-block:hover{border-color:rgba(240,197,115,.8);background:linear-gradient(112deg,#673d2f,#9a5c32 52%,#b58a43);}
.recap-nav-block.active{border-color:#d6ad61;background:linear-gradient(112deg,#3b2927,#74402b 55%,#976e32);color:#fff8e9;}
.recap-nav-block .nav-badge{background:rgba(255,236,190,.18);color:#ffe5a7;}
@keyframes recapNavShine{0%,62%,100%{left:-45%;opacity:0;}68%{opacity:1;}88%{left:125%;opacity:0;}}
.recap-section{gap:.9rem;}
.recap-stage{position:relative;isolation:isolate;min-height:570px;overflow:hidden;border:1px solid rgba(187,143,84,.25);border-radius:28px;background:radial-gradient(ellipse at 18% 0%,rgba(205,151,91,.22),transparent 40%),radial-gradient(ellipse at 90% 92%,rgba(115,133,104,.2),transparent 38%),linear-gradient(145deg,#fffdf7,#f3eee3 55%,#e8e2d4);box-shadow:0 28px 70px -46px rgba(54,41,26,.42);}
.recap-stage::before,.recap-stage::after{position:absolute;z-index:-1;width:310px;height:310px;border:1px solid rgba(167,125,66,.13);border-radius:50%;content:'';pointer-events:none;}
.recap-stage::before{top:-190px;right:-84px;box-shadow:0 0 0 24px rgba(167,125,66,.035),0 0 0 52px rgba(167,125,66,.025);animation:recapOrbit 26s linear infinite;}
.recap-stage::after{bottom:-238px;left:-125px;width:380px;height:380px;box-shadow:0 0 0 26px rgba(105,126,91,.035),0 0 0 58px rgba(105,126,91,.022);animation:recapOrbit 34s linear infinite reverse;}
.recap-screen[hidden],.recap-error[hidden]{display:none!important;}
.recap-cover{display:flex;min-height:570px;flex-direction:column;justify-content:space-between;padding:clamp(1.25rem,4vw,2.4rem);}
.recap-cover-top{display:flex;align-items:center;justify-content:space-between;gap:1rem;}
.recap-brand-mark{display:inline-flex;align-items:center;gap:.55rem;color:var(--muted);font-size:.68rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;}
.recap-brand-mark i{width:24px;height:24px;border:1px solid rgba(173,125,60,.35);border-radius:9px;background:linear-gradient(145deg,#fff9e8,#ead3a2);color:#87542e;box-shadow:0 6px 15px -10px rgba(87,58,27,.7);}
.recap-cover-year{padding:.45rem .72rem;border:1px solid rgba(167,125,66,.22);border-radius:999px;background:rgba(255,255,255,.55);color:#805631;font-size:.7rem;font-weight:800;letter-spacing:.1em;}
.recap-welcome{position:relative;display:flex;max-width:720px;flex-direction:column;align-items:flex-start;margin:1.5rem auto 2rem;}
.recap-welcome[hidden],.recap-unlinked[hidden],.recap-viewer[hidden]{display:none!important;}
.recap-eyebrow{display:flex;align-items:center;gap:.55rem;margin-bottom:.9rem;color:#98653a;font-size:.7rem;font-weight:800;letter-spacing:.17em;text-transform:uppercase;}
.recap-eyebrow-dot{width:8px;height:8px;border-radius:50%;background:#c38745;box-shadow:0 0 0 5px rgba(195,135,69,.13);animation:recapPulse 2.4s ease-out infinite;}
.recap-nickname{margin-bottom:.55rem;color:#76583e;font-size:clamp(.94rem,2vw,1.08rem);font-weight:700;}
.recap-cover-title{max-width:690px;color:#29241f;font-family:'Syne',sans-serif;font-size:clamp(2.5rem,7.4vw,5.6rem);font-weight:800;letter-spacing:-.075em;line-height:.98;text-wrap:balance;}
.recap-cover-title span{display:block;color:#a86f39;text-shadow:0 8px 26px rgba(184,130,67,.16);}
.recap-cover-copy{max-width:470px;margin-top:1.1rem;color:#6b6257;font-size:clamp(.86rem,1.8vw,1rem);line-height:1.65;}
.recap-start-btn{position:relative;display:inline-flex;min-height:54px;align-items:center;justify-content:center;gap:.7rem;margin-top:1.55rem;padding:.9rem 1.35rem;overflow:hidden;border:1px solid rgba(255,238,199,.22);border-radius:16px;background:linear-gradient(110deg,#3e302b,#725035 55%,#9b7138);color:#fff8e9;font:700 .93rem 'Instrument Sans',sans-serif;box-shadow:0 15px 32px -17px rgba(91,59,32,.7);cursor:pointer;transition:transform .22s,box-shadow .22s;}
.recap-start-btn::before{position:absolute;inset:-60% auto -60% -55%;width:32%;content:'';background:linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent);transform:rotate(20deg);animation:recapNavShine 4.5s ease-in-out infinite;}
.recap-start-btn:hover{transform:translateY(-3px);box-shadow:0 20px 36px -17px rgba(91,59,32,.75);}
.recap-start-btn:active{transform:scale(.98);}
.recap-start-btn:disabled{opacity:.65;cursor:wait;}
.recap-start-arrow{display:grid;width:28px;height:28px;place-items:center;border-radius:9px;background:rgba(255,255,255,.14);font-size:1.15rem;}
.recap-cover-foot{display:flex;align-items:center;gap:.55rem;color:#807669;font-size:.7rem;line-height:1.5;}
.recap-cover-foot i{color:#a16a38;}
.recap-unlinked{display:grid;min-height:390px;place-content:center;justify-items:center;padding:2rem;text-align:center;animation:recapReveal .55s cubic-bezier(.2,.8,.2,1) both;}
.recap-unlinked-icon{position:relative;display:grid;width:78px;height:78px;place-items:center;margin-bottom:1.2rem;border:1px solid rgba(176,117,63,.24);border-radius:26px;background:linear-gradient(145deg,#fff9ed,#ecd9b9);color:#936032;box-shadow:0 18px 34px -24px rgba(93,62,31,.65);animation:recapFloat 4s ease-in-out infinite;}
.recap-unlinked-icon i{transform:scale(1.6);}
.recap-unlinked h2{max-width:480px;color:#302820;font-family:'Syne',sans-serif;font-size:clamp(1.45rem,4vw,2.15rem);letter-spacing:-.04em;}
.recap-unlinked p{max-width:430px;margin:.7rem 0 1.2rem;color:#71675b;font-size:.92rem;line-height:1.6;}
.recap-link-btn{padding:.72rem 1rem;border:1px solid rgba(133,87,46,.2);border-radius:12px;background:#fff9ed;color:#70482c;font:700 .82rem 'Instrument Sans',sans-serif;cursor:pointer;transition:transform .2s,background .2s;}
.recap-link-btn:hover{transform:translateY(-2px);background:#f5e8d2;}
.recap-viewer{position:relative;display:flex;min-height:570px;flex-direction:column;padding:clamp(1rem,3vw,1.75rem);animation:recapReveal .55s cubic-bezier(.2,.8,.2,1) both;}
.recap-viewer-top{display:flex;align-items:center;justify-content:space-between;gap:.8rem;margin-bottom:1rem;}
.recap-viewer-label{display:flex;align-items:center;gap:.5rem;color:#786954;font-size:.68rem;font-weight:800;letter-spacing:.13em;text-transform:uppercase;}
.recap-viewer-label i{color:#aa7138;}
.recap-viewer-year{color:#9a774e;font-size:.72rem;font-weight:800;letter-spacing:.08em;}
.recap-slide{--recap-accent:#a86f39;--recap-wash:#f5ead7;--recap-ink:#30251d;position:relative;isolation:isolate;display:flex;min-height:410px;flex:1;flex-direction:column;justify-content:space-between;padding:clamp(1.25rem,4vw,2.15rem);overflow:hidden;border:1px solid color-mix(in srgb,var(--recap-accent) 24%,transparent);border-radius:24px;background:radial-gradient(circle at 100% 0%,color-mix(in srgb,var(--recap-wash) 94%,transparent),transparent 36%),linear-gradient(140deg,#fffdf7,#f7f2e7 56%,color-mix(in srgb,var(--recap-wash) 55%,white));color:var(--recap-ink);box-shadow:0 22px 50px -38px rgba(48,34,20,.48);}
.recap-slide::before{position:absolute;z-index:-1;top:-95px;right:-65px;width:250px;height:250px;border:1px solid color-mix(in srgb,var(--recap-accent) 20%,transparent);border-radius:50%;content:'';box-shadow:0 0 0 18px color-mix(in srgb,var(--recap-accent) 5%,transparent),0 0 0 38px color-mix(in srgb,var(--recap-accent) 3%,transparent);animation:recapOrbit 28s linear infinite;}
.recap-slide::after{position:absolute;z-index:-1;right:9%;bottom:8%;width:90px;height:90px;border-radius:50%;background:var(--recap-wash);content:'';filter:blur(30px);opacity:.85;animation:recapGlow 5s ease-in-out infinite alternate;}
.recap-slide[data-skin="casino"]{--recap-accent:#e0b650;--recap-wash:#573928;--recap-ink:#fff5da;background:radial-gradient(circle at 85% 15%,rgba(198,144,45,.28),transparent 30%),linear-gradient(145deg,#171b18,#22231c 55%,#412c20);border-color:rgba(224,182,80,.34);}
.recap-slide[data-skin="chats"]{--recap-accent:#607f9b;--recap-wash:#dce8f1;--recap-ink:#233542;background:radial-gradient(circle at 85% 10%,#dce8f1,transparent 35%),linear-gradient(140deg,#fbfdff,#edf4f7 62%,#dce7ed);}
.recap-slide[data-skin="economy"]{--recap-accent:#5c805c;--recap-wash:#dce9d5;--recap-ink:#26392c;background:radial-gradient(circle at 85% 15%,#dce9d5,transparent 35%),linear-gradient(140deg,#fcfff9,#eff5e9 60%,#dfe9d7);}
.recap-slide[data-skin="activity"]{--recap-accent:#8c6da8;--recap-wash:#e8dcf1;--recap-ink:#382b47;background:radial-gradient(circle at 85% 10%,#e8dcf1,transparent 35%),linear-gradient(140deg,#fffaff,#f4edf8 60%,#e8dcf1);}
.recap-slide[data-skin="adventure"]{--recap-accent:#b76843;--recap-wash:#f0d7c6;--recap-ink:#462b20;background:radial-gradient(circle at 85% 10%,#f0d7c6,transparent 35%),linear-gradient(140deg,#fffaf5,#f6ece3 60%,#ecd8c9);}
.recap-slide[data-skin="family"]{--recap-accent:#b6677c;--recap-wash:#f2dce4;--recap-ink:#442a35;background:radial-gradient(circle at 85% 10%,#f2dce4,transparent 35%),linear-gradient(140deg,#fffafd,#f8eef2 60%,#f0dce4);}
.recap-slide[data-skin="birthday"]{--recap-accent:#bb8442;--recap-wash:#f3e5b9;--recap-ink:#45371e;background:radial-gradient(circle at 85% 10%,#f3e5b9,transparent 35%),linear-gradient(140deg,#fffdf4,#faf3df 60%,#f2e8c9);}
.recap-slide-head{position:relative;z-index:1;max-width:720px;}
.recap-slide-kicker{display:flex;align-items:center;gap:.48rem;margin-bottom:.7rem;color:var(--recap-accent);font-size:.66rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;}
.recap-slide-kicker::before{width:19px;height:1px;background:currentColor;content:'';}
.recap-slide-title{font-family:'Syne',sans-serif;font-size:clamp(1.65rem,4.6vw,3rem);font-weight:800;letter-spacing:-.06em;line-height:1.04;text-wrap:balance;}
.recap-slide-copy{max-width:570px;margin-top:.7rem;color:color-mix(in srgb,var(--recap-ink) 70%,transparent);font-size:.84rem;line-height:1.55;}
.recap-viewer #recapSlideMount{display:flex;flex:1;min-height:0;}
.recap-viewer #recapSlideMount .recap-slide{flex:1;}
.recap-metric-grid{position:relative;z-index:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.7rem;margin-top:1.5rem;}
.recap-metric{position:relative;min-width:0;padding:.85rem 1rem;border:1px solid color-mix(in srgb,var(--recap-accent) 18%,transparent);border-radius:16px;background:color-mix(in srgb,var(--card) 70%,var(--recap-wash));box-shadow:0 9px 22px -19px rgba(0,0,0,.35);backdrop-filter:blur(8px);transition:transform .25s,box-shadow .25s;}
.recap-metric:hover{transform:translateY(-3px) rotate(-.35deg);box-shadow:0 14px 28px -19px rgba(0,0,0,.42);}
.recap-metric-value{display:block;overflow:hidden;color:var(--recap-ink);font-family:'Syne',sans-serif;font-size:clamp(1.4rem,4vw,2rem);font-weight:800;letter-spacing:-.06em;line-height:1.05;text-overflow:ellipsis;white-space:nowrap;}
.recap-metric-value.compact{font-size:clamp(.9rem,1.9vw,1.18rem);letter-spacing:-.045em;}
.recap-metric-label{display:block;margin-top:.38rem;color:color-mix(in srgb,var(--recap-ink) 68%,transparent);font-size:.69rem;font-weight:700;line-height:1.35;}
.recap-details{position:relative;z-index:1;display:grid;gap:.32rem;margin-top:.75rem;color:color-mix(in srgb,var(--recap-ink) 74%,transparent);font-size:.68rem;line-height:1.45;}
.recap-details p{margin:0;}
.recap-slide-foot{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:.75rem;margin-top:1.2rem;color:color-mix(in srgb,var(--recap-ink) 58%,transparent);font-size:.66rem;}
.recap-slide-foot strong{color:var(--recap-accent);font-weight:800;}
.recap-top-list{position:relative;z-index:1;display:flex;flex-direction:column;gap:.45rem;margin-top:1rem;}
.recap-top-row{display:flex;align-items:center;gap:.75rem;min-width:0;padding:.65rem .8rem;border:1px solid color-mix(in srgb,var(--recap-accent) 15%,transparent);border-radius:13px;background:color-mix(in srgb,var(--card) 72%,var(--recap-wash));font-size:.75rem;animation:recapRowIn .5s both;}
.recap-top-rank{display:grid;width:26px;height:26px;flex:0 0 26px;place-items:center;border-radius:9px;background:color-mix(in srgb,var(--recap-accent) 15%,transparent);color:var(--recap-accent);font-weight:800;}
.recap-top-title{min-width:0;flex:1;overflow:hidden;font-weight:700;text-overflow:ellipsis;white-space:nowrap;}
.recap-top-count{flex:0 0 auto;color:var(--recap-accent);font-weight:800;}
.recap-empty-note{position:relative;z-index:1;margin-top:1rem;padding:.8rem 1rem;border:1px dashed color-mix(in srgb,var(--recap-accent) 32%,transparent);border-radius:14px;color:color-mix(in srgb,var(--recap-ink) 68%,transparent);font-size:.76rem;line-height:1.5;}
.recap-page-indicator{display:flex;align-items:center;justify-content:center;gap:.8rem;margin:1rem 0 .72rem;color:var(--muted);font-size:.7rem;font-weight:800;letter-spacing:.1em;}
.recap-page-count{min-width:68px;text-align:center;color:var(--ink);font-variant-numeric:tabular-nums;}
.recap-page-track{display:flex;max-width:min(38vw,240px);gap:4px;overflow:hidden;}
.recap-page-dot{width:15px;height:4px;flex:0 0 15px;border-radius:999px;background:color-mix(in srgb,var(--accent) 18%,var(--line));transition:width .35s cubic-bezier(.2,.8,.2,1),background .25s;}
.recap-page-dot.active{width:26px;background:var(--accent);}
.recap-controls{display:flex;justify-content:center;gap:.8rem;}
.recap-arrow-btn{display:grid;width:48px;height:48px;place-items:center;border:1px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);box-shadow:0 10px 24px -18px rgba(0,0,0,.38);cursor:pointer;transition:transform .22s,background .22s,border-color .22s,opacity .22s;}
.recap-arrow-btn svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}
.recap-arrow-btn:hover:not(:disabled){transform:translateY(-3px);border-color:color-mix(in srgb,var(--accent) 35%,var(--line));background:color-mix(in srgb,var(--accent) 8%,var(--card));}
.recap-arrow-btn:active:not(:disabled){transform:scale(.95);}
.recap-arrow-btn:disabled{opacity:.38;cursor:not-allowed;}
.recap-error{padding:.85rem 1rem;border:1px solid color-mix(in srgb,var(--red) 24%,var(--line));border-radius:14px;background:color-mix(in srgb,var(--red) 7%,var(--card));color:var(--red);font-size:.8rem;line-height:1.5;}
.recap-data-note{padding:0 .4rem;color:var(--muted);font-size:.68rem;line-height:1.5;text-align:center;}
@keyframes recapReveal{from{opacity:0;transform:translateY(14px) scale(.99);filter:blur(5px);}to{opacity:1;transform:translateY(0) scale(1);filter:blur(0);}}
@keyframes recapOrbit{to{transform:rotate(360deg);}}
@keyframes recapPulse{0%,100%{box-shadow:0 0 0 5px rgba(195,135,69,.13);}50%{box-shadow:0 0 0 9px rgba(195,135,69,.04);}}
@keyframes recapFloat{0%,100%{transform:translateY(0) rotate(-3deg);}50%{transform:translateY(-7px) rotate(3deg);}}
@keyframes recapGlow{from{transform:scale(.82);opacity:.48;}to{transform:scale(1.18);opacity:.9;}}
@keyframes recapRowIn{from{opacity:0;transform:translateX(12px);}to{opacity:1;transform:translateX(0);}}
@media(max-width:900px){.recap-stage{min-height:calc(var(--tg-viewport-stable-height,100dvh) - 125px);border-radius:23px;}.recap-cover,.recap-viewer{min-height:calc(var(--tg-viewport-stable-height,100dvh) - 128px);}.recap-slide{min-height:380px;}.recap-data-note{margin-bottom:calc(var(--app-safe-bottom) + 72px);}}
@media(max-width:560px){.recap-stage{min-height:calc(var(--tg-viewport-stable-height,100dvh) - var(--app-safe-top) - 150px);border-radius:19px;}.recap-cover{min-height:calc(var(--tg-viewport-stable-height,100dvh) - var(--app-safe-top) - 154px);padding:1rem;}.recap-cover-top{align-items:flex-start;}.recap-brand-mark{font-size:.58rem;letter-spacing:.1em;}.recap-brand-mark i{width:22px;height:22px;}.recap-cover-year{padding:.38rem .55rem;font-size:.62rem;}.recap-welcome{margin:1rem auto 1.5rem;}.recap-cover-title{font-size:clamp(2.55rem,13vw,4rem);}.recap-cover-copy{font-size:.83rem;}.recap-start-btn{width:100%;margin-top:1.2rem;}.recap-cover-foot{align-items:flex-start;font-size:.62rem;}.recap-unlinked{min-height:calc(var(--tg-viewport-stable-height,100dvh) - 190px);padding:1.4rem;}.recap-viewer{min-height:calc(var(--tg-viewport-stable-height,100dvh) - var(--app-safe-top) - 154px);padding:.75rem;}.recap-viewer-top{margin:0 .2rem .65rem;}.recap-slide{min-height:0;padding:1.05rem;border-radius:19px;}.recap-slide-title{font-size:clamp(1.55rem,8vw,2.3rem);}.recap-slide-copy{font-size:.76rem;}.recap-metric-grid{gap:.5rem;margin-top:1rem;}.recap-metric{padding:.72rem .72rem;border-radius:13px;}.recap-metric-value{font-size:clamp(1.3rem,7vw,1.75rem);}.recap-metric-value.compact{font-size:clamp(.82rem,4.1vw,1rem);}.recap-metric-label{font-size:.63rem;}.recap-slide-foot{font-size:.59rem;}.recap-top-row{padding:.55rem .65rem;font-size:.69rem;}.recap-page-indicator{margin:.75rem 0 .6rem;}.recap-arrow-btn{width:46px;height:46px;border-radius:15px;}}
@media(prefers-reduced-motion:reduce){.recap-nav-block::before,.recap-stage::before,.recap-stage::after,.recap-eyebrow-dot,.recap-start-btn::before,.recap-unlinked-icon,.recap-slide::before,.recap-slide::after,.recap-top-row{animation:none!important;}}
/* fix: блик не вылезает за границы карточки игры */
.game-card{overflow:hidden;isolation:isolate;}
.game-card::after{pointer-events:none;z-index:0;}
.game-card>*{position:relative;z-index:1;}

/* Кейсы: «В разработке..» */
.udg-cases-soon{position:relative;isolation:isolate;display:grid;place-items:center;justify-items:center;min-height:360px;padding:2.5rem 1.5rem;overflow:hidden;text-align:center;border:1px solid var(--field-border);border-radius:22px;background:linear-gradient(145deg,color-mix(in srgb,var(--blob-pink) 8%,var(--card)),color-mix(in srgb,var(--blob-sage) 12%,var(--card)));}
.udg-cases-soon::before,.udg-cases-soon::after{content:'';position:absolute;z-index:-1;border-radius:50%;filter:blur(46px);opacity:.5;animation:casesOrb 9s ease-in-out infinite alternate;}
.udg-cases-soon::before{top:-70px;left:-50px;width:230px;height:230px;background:color-mix(in srgb,var(--blob-pink) 38%,transparent);}
.udg-cases-soon::after{right:-60px;bottom:-80px;width:260px;height:260px;background:color-mix(in srgb,var(--blob-sage) 45%,transparent);animation-delay:-4s;}
.udg-cases-box{position:relative;display:grid;place-items:center;width:84px;height:84px;margin-bottom:1.3rem;border:1px solid var(--field-border);border-radius:26px;background:var(--card);box-shadow:0 18px 34px -22px rgba(0,0,0,.45);animation:casesFloat 3.6s ease-in-out infinite;}
.udg-cases-box::after{content:'';position:absolute;inset:-9px;border:1px solid color-mix(in srgb,var(--blob-pink) 40%,transparent);border-radius:32px;animation:casesRing 2.8s ease-out infinite;}
.udg-cases-title{font-family:'Syne',sans-serif;font-size:clamp(1.7rem,5vw,2.5rem);font-weight:800;letter-spacing:-.04em;line-height:1.1;background:linear-gradient(100deg,var(--ink) 0%,var(--blob-pink) 38%,var(--blob-sage) 62%,var(--ink) 100%);background-size:240% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;animation:casesTitleFlow 6s linear infinite;}
.udg-cases-dots{display:inline-flex;margin-left:.04em;}
.udg-cases-dots span{animation:casesDot 1.4s ease-in-out infinite;}
.udg-cases-dots span:nth-child(2){animation-delay:.2s;}
.udg-cases-sub{max-width:380px;margin-top:.8rem;color:var(--muted);font-size:.9rem;line-height:1.6;}
.udg-cases-badge{display:inline-flex;align-items:center;gap:.45rem;margin-top:1.2rem;padding:.5rem .9rem;border:1px solid var(--field-border);border-radius:999px;background:color-mix(in srgb,var(--card) 80%,transparent);color:var(--muted);font-size:.7rem;font-weight:700;letter-spacing:.04em;}
.udg-cases-badge i{width:7px;height:7px;border-radius:50%;background:var(--blob-pink);animation:casesPulse 1.6s ease-in-out infinite;}
@keyframes casesOrb{from{transform:translate3d(0,0,0) scale(.9);}to{transform:translate3d(30px,24px,0) scale(1.15);}}
@keyframes casesFloat{0%,100%{transform:translateY(0) rotate(-3deg);}50%{transform:translateY(-8px) rotate(3deg);}}
@keyframes casesRing{0%{opacity:.7;transform:scale(.9);}80%,100%{opacity:0;transform:scale(1.25);}}
@keyframes casesTitleFlow{to{background-position:-240% 0;}}
@keyframes casesDot{0%,60%,100%{opacity:.25;transform:translateY(0);}30%{opacity:1;transform:translateY(-4px);}}
@keyframes casesPulse{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--blob-pink) 45%,transparent);}50%{box-shadow:0 0 0 6px transparent;}}
@media(prefers-reduced-motion:reduce){.udg-cases-soon::before,.udg-cases-soon::after,.udg-cases-box,.udg-cases-box::after,.udg-cases-title,.udg-cases-dots span,.udg-cases-badge i{animation:none!important;}}
.css-gift{position:relative;width:44px;height:44px;}
.css-gift i{position:absolute;display:block;}
.css-gift-body{left:4px;bottom:0;width:36px;height:25px;border-radius:2px 2px 7px 7px;background:linear-gradient(160deg,color-mix(in srgb,var(--blob-pink) 82%,#fff),var(--blob-pink));box-shadow:0 8px 14px -8px color-mix(in srgb,var(--blob-pink) 70%,transparent);}
.css-gift-body::after{content:'';position:absolute;left:50%;top:0;width:8px;height:100%;transform:translateX(-50%);background:linear-gradient(180deg,#fff6e0,#f2d9a6);}
.css-gift-lid{left:0;top:11px;width:44px;height:11px;border-radius:5px;background:linear-gradient(160deg,color-mix(in srgb,var(--blob-pink) 70%,#fff),color-mix(in srgb,var(--blob-pink) 92%,#000));z-index:2;}
.css-gift-lid::after{content:'';position:absolute;left:50%;top:0;width:8px;height:100%;transform:translateX(-50%);background:linear-gradient(180deg,#fff6e0,#f2d9a6);}
.css-gift-bow{left:50%;top:0;width:0;height:0;z-index:3;}
.css-gift-bow::before,.css-gift-bow::after{content:'';position:absolute;top:1px;width:12px;height:11px;border:3px solid #f2d9a6;border-radius:50% 50% 50% 8%;background:transparent;}
.css-gift-bow::before{right:-1px;transform:rotate(-12deg);}
.css-gift-bow::after{left:-1px;border-radius:50% 50% 8% 50%;transform:rotate(12deg);}
.css-gift{animation:giftLid 3.6s ease-in-out infinite;}
.css-gift-lid,.css-gift-bow{animation:giftLidUp 3.6s ease-in-out infinite;}
@keyframes giftLidUp{0%,70%,100%{transform:translateY(0);}80%{transform:translateY(-3px);}90%{transform:translateY(0);}}
@keyframes giftLid{0%,100%{transform:none;}}
@media(prefers-reduced-motion:reduce){.css-gift,.css-gift-lid,.css-gift-bow{animation:none!important;}}

/* ================= FIX: страницы итогов на любой теме ================= */
/* рамка итогов всегда кремовая, поэтому цвета индикатора и кнопок не зависят от темы интерфейса */
.recap-stage .recap-page-indicator{color:#7a6a55;}
.recap-stage .recap-page-count{color:#2d251c;}
.recap-stage .recap-page-dot{background:rgba(120,92,56,.22);}
.recap-stage .recap-page-dot.active{background:#a86f39;}
.recap-stage .recap-arrow-btn{background:#fffdf7;color:#2d251c;border-color:rgba(150,112,64,.28);}
.recap-stage .recap-arrow-btn:hover:not(:disabled){background:#f6ead2;border-color:rgba(150,112,64,.5);}

/* ================= ПРОФИЛЬ: новое оформление ================= */
#section-profile{gap:14px;}
#section-profile .pf-hero{padding:0;overflow:hidden;}
#section-profile .profile-banner-wrap{margin:0;height:170px;border-radius:0;}
#section-profile .profile-head-row{padding:0 24px 22px;margin-top:-44px;gap:16px;align-items:flex-end;position:relative;}
#section-profile .profile-big-avatar{width:92px;height:92px;border-width:4px;box-shadow:0 10px 24px -12px rgba(0,0,0,.45);}
#section-profile .profile-big-avatar[style*="url"]{background-color:transparent;}
#section-profile .profile-head-name .nm{font-size:1.3rem;line-height:1.15;word-break:break-word;}
#section-profile .profile-head-name .sub{font-size:.82rem;}
#section-profile .profile-banner-edit{top:12px;right:12px;}
#section-profile .profile-avatar-edit{width:32px;height:32px;right:-2px;bottom:0;}

.pf-panel{padding:22px 24px;}
.pf-panel-head{margin-bottom:16px;}
.pf-panel-title{font-family:'Syne',sans-serif;font-weight:700;font-size:1.08rem;letter-spacing:-.2px;color:var(--ink);}
.pf-panel-sub{margin-top:3px;font-size:.82rem;color:var(--muted);line-height:1.4;}

/* --- выбор цвета --- */
.theme-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;}
.theme-option{appearance:none;display:flex;flex-direction:column;gap:10px;padding:8px 8px 12px;border:1.5px solid var(--line);border-radius:16px;background:var(--field);color:var(--ink);font:inherit;cursor:pointer;text-align:center;transition:border-color .2s,transform .2s,box-shadow .2s,background .2s;-webkit-tap-highlight-color:transparent;}
.theme-option:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ink) 28%,var(--line));}
.theme-option:active{transform:scale(.98);}
.theme-option:focus-visible{outline:2px solid var(--accent);outline-offset:2px;}
.theme-option.active{border-color:var(--ink);background:var(--card);box-shadow:0 0 0 1px var(--ink),0 12px 26px -16px rgba(0,0,0,.5);}
.theme-name{font-size:.8rem;font-weight:600;color:var(--muted);transition:color .2s;}
.theme-option.active .theme-name{color:var(--ink);}

.theme-preview{position:relative;display:flex;gap:5px;aspect-ratio:16/11;padding:6px;border-radius:11px;background:var(--tp-bg);border:1px solid color-mix(in srgb,var(--tp-ink) 14%,transparent);overflow:hidden;}
.tp-side{display:flex;flex:0 0 22%;flex-direction:column;gap:4px;padding:5px 4px;border-radius:7px;background:var(--tp-card);border:1px solid var(--tp-line);}
.tp-side i{display:block;height:4px;border-radius:3px;background:var(--tp-line);}
.tp-side i:first-child{background:var(--tp-accent);}
.tp-main{display:flex;flex:1;min-width:0;flex-direction:column;gap:5px;}
.tp-card{display:flex;flex:1;flex-direction:column;justify-content:center;gap:4px;padding:0 7px;border-radius:7px;background:var(--tp-card);border:1px solid var(--tp-line);}
.tp-card b{display:block;height:4px;width:60%;border-radius:3px;background:var(--tp-ink);opacity:.85;}
.tp-card em{display:block;height:4px;width:38%;border-radius:3px;background:var(--tp-accent);}
.tp-card-sm{flex:.7;}
.tp-card-sm b{width:45%;background:var(--tp-muted);}
.tp-check{position:absolute;right:6px;bottom:6px;width:20px;height:20px;border-radius:50%;background:var(--tp-accent);box-shadow:0 0 0 2px var(--tp-bg);opacity:0;transform:scale(.5);transition:opacity .2s,transform .25s cubic-bezier(.2,.9,.3,1.3);}
.tp-check::after{content:'';position:absolute;left:50%;top:48%;width:9px;height:5px;margin:-3px 0 0 -4.5px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg);}
.theme-option.active .tp-check{opacity:1;transform:scale(1);}

.appearance-launch{display:flex;align-items:center;gap:14px;width:100%;padding:16px;border:1px solid var(--line);border-radius:16px;background:var(--field);color:var(--ink);text-align:left;cursor:pointer;transition:transform .2s,border-color .2s,background .2s;}
.appearance-launch:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--accent) 45%,var(--line));background:var(--card);}
.appearance-launch-icon{display:grid;place-items:center;width:44px;height:44px;flex:0 0 44px;border-radius:15px;background:color-mix(in srgb,var(--accent) 14%,var(--card));color:var(--accent);}
.appearance-art-icon{display:block;width:31px;height:31px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;}
.appearance-launch-copy{flex:1;min-width:0;}
.appearance-launch-copy strong{display:block;font-size:.92rem;font-weight:750;}
.appearance-launch-copy span{display:block;margin-top:3px;color:var(--muted);font-size:.76rem;line-height:1.4;}
.appearance-launch-arrow{color:var(--muted);font-size:1.2rem;}
.modal-overlay.appearance-modal-active{background:rgba(12,13,15,.62);backdrop-filter:blur(12px);}
.modal-overlay.appearance-modal-active .modal-box{width:min(760px,100%);max-width:760px;padding:clamp(1rem,3vw,1.8rem);border:1px solid color-mix(in srgb,var(--ink) 10%,var(--line));border-radius:26px;box-shadow:0 36px 100px -35px rgba(0,0,0,.68);}
.appearance-head{display:flex;align-items:flex-start;gap:14px;margin-bottom:1.2rem;}
.appearance-heading{display:flex;align-items:center;gap:12px;flex:1;min-width:0;}
.appearance-heading-icon{display:grid;place-items:center;width:46px;height:46px;flex:0 0 46px;border-radius:16px;background:linear-gradient(145deg,color-mix(in srgb,var(--accent) 20%,var(--card)),color-mix(in srgb,var(--blob-sage) 17%,var(--card)));color:var(--accent);}
.appearance-eyebrow{color:var(--muted);font-size:.65rem;font-weight:800;letter-spacing:.11em;text-transform:uppercase;}
.appearance-modal-title{margin:.12rem 0 0;font-family:'Syne',sans-serif;font-size:1.35rem;font-weight:800;letter-spacing:-.04em;}
.appearance-close{display:grid;place-items:center;width:38px;height:38px;flex:0 0 38px;border:1px solid var(--line);border-radius:13px;background:var(--field);color:var(--muted);font-size:1.3rem;cursor:pointer;transition:color .18s,background .18s,transform .18s;}
.appearance-close:hover{transform:rotate(5deg);background:var(--card);color:var(--ink);}
.appearance-intro{margin:-.55rem 0 1.3rem;color:var(--muted);font-size:.8rem;line-height:1.55;}
.appearance-section{margin-top:1.25rem;}
.appearance-section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:.75rem;}
.appearance-section-title{font-size:.88rem;font-weight:800;}
.appearance-section-note{margin-top:3px;color:var(--muted);font-size:.7rem;}
.appearance-theme-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-height:min(42vh,350px);padding:2px 3px 8px;overflow:auto;}
.appearance-theme-grid .theme-option{gap:7px;padding:7px 7px 9px;border-radius:14px;}
.appearance-theme-grid .theme-preview{aspect-ratio:16/10;padding:5px;border-radius:9px;}
.appearance-theme-grid .theme-name{font-size:.72rem;}
.appearance-accent-layout{display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--line);border-radius:16px;background:var(--field);}
.appearance-color-picker{position:relative;display:grid;place-items:center;width:46px;height:46px;flex:0 0 46px;overflow:hidden;border:3px solid var(--card);border-radius:15px;background:var(--swatch,var(--accent));color:#fff;font-size:1.05rem;font-weight:900;text-shadow:0 1px 4px rgba(0,0,0,.45);box-shadow:0 3px 14px color-mix(in srgb,var(--accent) 24%,transparent);cursor:pointer;transition:transform .18s,box-shadow .18s;}
.appearance-color-picker::before{position:absolute;inset:0;border-radius:11px;background:linear-gradient(145deg,rgba(255,255,255,.3),transparent 58%);content:'';pointer-events:none;}
.appearance-color-picker:hover{transform:translateY(-1px);box-shadow:0 6px 16px color-mix(in srgb,var(--accent) 35%,transparent);}
.appearance-color-picker:focus-visible{outline:2px solid var(--accent);outline-offset:3px;}
.appearance-picker-popover{margin-top:10px;padding:14px;border:1px solid var(--line);border-radius:16px;background:color-mix(in srgb,var(--field) 75%,var(--card));box-shadow:0 12px 30px -20px rgba(0,0,0,.55);}
.appearance-picker-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:11px;}
.appearance-picker-head strong{font-size:.76rem;}
.appearance-picker-head span{color:var(--muted);font-size:.65rem;}
.appearance-picker-controls{display:grid;grid-template-columns:minmax(0,1fr) 16px;gap:12px;}
.appearance-saturation-pad{position:relative;height:148px;overflow:hidden;border:1px solid color-mix(in srgb,var(--ink) 10%,transparent);border-radius:12px;background-color:hsl(var(--picker-hue,0) 100% 50%);background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,rgba(255,255,255,0));cursor:crosshair;touch-action:none;}
.appearance-picker-cursor{position:absolute;left:50%;top:50%;width:17px;height:17px;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 1px rgba(0,0,0,.45),0 2px 6px rgba(0,0,0,.35);transform:translate(-50%,-50%);pointer-events:none;}
.appearance-hue-rail{position:relative;height:148px;border:1px solid color-mix(in srgb,var(--ink) 12%,transparent);border-radius:9px;background:linear-gradient(to top,#f00 0%,#ff0 16.6%,#0f0 33.3%,#0ff 50%,#00f 66.6%,#f0f 83.3%,#f00 100%);cursor:ns-resize;touch-action:none;}
.appearance-hue-thumb{position:absolute;left:50%;top:0;width:22px;height:8px;border:2px solid #fff;border-radius:6px;background:transparent;box-shadow:0 1px 4px rgba(0,0,0,.55);transform:translate(-50%,-50%);pointer-events:none;}
.appearance-picker-footer{display:flex;align-items:center;gap:9px;margin-top:12px;}
.appearance-picker-color{width:28px;height:28px;flex:0 0 28px;border:2px solid var(--card);border-radius:9px;background:var(--accent);box-shadow:0 0 0 1px var(--line);}
.appearance-hex-field{display:flex;align-items:center;gap:7px;min-width:0;padding:0 10px;border:1px solid var(--field-border);border-radius:10px;background:var(--card);color:var(--muted);font-size:.64rem;font-weight:800;letter-spacing:.07em;}
.appearance-hex-field input{width:82px;padding:9px 0;border:0;outline:0;background:transparent;color:var(--ink);font:700 .72rem ui-monospace,SFMono-Regular,Consolas,monospace;text-transform:uppercase;}
.appearance-picker-reset{margin-left:auto;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--muted);font:700 .65rem 'Instrument Sans',sans-serif;cursor:pointer;transition:color .18s,border-color .18s,background .18s;}
.appearance-picker-reset:hover{border-color:color-mix(in srgb,var(--accent) 45%,var(--line));background:color-mix(in srgb,var(--accent) 8%,var(--card));color:var(--accent);}
.appearance-accent-copy{flex:1;min-width:0;}
.appearance-accent-copy strong{display:block;font-size:.8rem;}
.appearance-accent-copy span{display:block;margin-top:3px;color:var(--muted);font-size:.7rem;}
.appearance-accent-value{padding:6px 9px;border:1px solid var(--line);border-radius:9px;background:var(--card);color:var(--muted);font:700 .68rem ui-monospace,SFMono-Regular,Consolas,monospace;text-transform:uppercase;}
.appearance-accent-swatches{display:flex;flex-wrap:wrap;gap:9px;margin-top:10px;}
.appearance-accent-swatch{position:relative;width:42px;height:34px;overflow:hidden;border:2px solid color-mix(in srgb,var(--ink) 8%,transparent);border-radius:12px;background:var(--swatch);box-shadow:0 3px 8px -5px rgba(0,0,0,.55);cursor:pointer;transition:transform .18s,border-color .18s,box-shadow .18s;}
.appearance-accent-swatch::before{position:absolute;inset:0;border-radius:9px;background:linear-gradient(145deg,rgba(255,255,255,.24),transparent 58%);content:'';pointer-events:none;}
.appearance-accent-swatch:hover{transform:translateY(-2px);box-shadow:0 6px 12px -6px color-mix(in srgb,var(--swatch) 70%,transparent);}
.appearance-accent-swatch:focus-visible{outline:2px solid var(--accent);outline-offset:3px;}
.appearance-accent-swatch.active{border-color:var(--card);box-shadow:0 0 0 2px var(--swatch),0 5px 12px -5px color-mix(in srgb,var(--swatch) 75%,transparent);}
.appearance-accent-swatch.active::after{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:.78rem;font-weight:900;text-shadow:0 1px 3px rgba(0,0,0,.62);content:'✓';}
.appearance-live-preview{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:1rem;padding:13px 15px;border:1px solid var(--line);border-radius:15px;background:var(--card);}
.appearance-live-copy{min-width:0;}
.appearance-live-copy strong{display:block;font-size:.76rem;}
.appearance-live-copy span{display:block;margin-top:3px;color:var(--muted);font-size:.68rem;}
.appearance-live-button{padding:8px 13px;border:0;border-radius:10px;background:var(--accent);color:var(--accent-contrast);font:750 .7rem 'Instrument Sans',sans-serif;box-shadow:0 5px 13px color-mix(in srgb,var(--accent) 24%,transparent);}
.appearance-modal-actions{display:flex;justify-content:flex-end;margin-top:1rem;}
@media(max-width:620px){.appearance-theme-grid{grid-template-columns:repeat(2,minmax(0,1fr));max-height:36vh;}.appearance-modal-title{font-size:1.2rem;}.appearance-live-preview{align-items:flex-start;flex-direction:column;}.appearance-live-button{width:100%;}.appearance-saturation-pad,.appearance-hue-rail{height:128px;}}
@media(prefers-reduced-motion:reduce){.appearance-launch,.appearance-close,.appearance-color-picker,.appearance-picker-reset,.appearance-accent-swatch,.appearance-theme-grid .theme-option{transition:none;}}

/* --- список данных профиля --- */
.pf-list{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:16px;background:var(--field);overflow:hidden;}
.pf-row{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:56px;padding:10px 16px;}
.pf-row+.pf-row{border-top:1px solid var(--line);}
.pf-row-label{flex:0 0 auto;font-size:.85rem;color:var(--muted);}
.pf-row-value{display:flex;align-items:center;justify-content:flex-end;gap:10px;min-width:0;font-size:.92rem;font-weight:700;color:var(--ink);text-align:right;word-break:break-word;}
.pf-row-value .ic,.pf-row-value .cico{color:var(--green);}
.pf-row-login .btn{flex:0 0 auto;}
.pf-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;}
.pf-actions .btn{min-height:44px;padding:10px 20px;}
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .pf-actions .btn-danger{border-color:color-mix(in srgb,var(--red) 55%,transparent);color:#e0766e;}
html:is([data-theme="noir"],[data-theme="midnight"],[data-theme="graphite"],[data-theme="forest"],[data-theme="plum"],[data-theme="burgundy"],[data-theme="ocean"],[data-theme="winterdark"]) .pf-actions .btn-danger:hover{background:color-mix(in srgb,var(--red) 16%,transparent);}

/* --- телефоны --- */
@media(max-width:620px){
  #section-profile{gap:12px;}
  #section-profile .profile-banner-wrap{height:124px;}
  #section-profile .profile-head-row{padding:0 16px 18px;margin-top:-38px;gap:12px;}
  #section-profile .profile-big-avatar{width:80px;height:80px;}
  #section-profile .profile-head-name .nm{font-size:1.15rem;}
  #section-profile .profile-banner-edit{padding:6px 12px;font-size:.7rem;}
  .pf-panel{padding:18px 16px;}
  .theme-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;}
  .pf-row{padding:10px 14px;min-height:52px;}
  .pf-actions .btn{width:100%;}
}
@media(max-width:360px){
  .pf-row-login{flex-wrap:wrap;}
  .pf-row-login .pf-row-value{width:100%;justify-content:space-between;}
}
@media(prefers-reduced-motion:reduce){.theme-option,.tp-check{transition:none;}}

/* ================= FIX: нижняя панель на телефонах/планшетах ================= */
/* футер (z-index:1, позже в DOM) перекрывал панель, т.к. #dash-page тоже z-index:1 — опускаем футер и даём ему отступ под панель */
.mobile-tabbar{background:color-mix(in srgb,var(--card) 94%,transparent);}
@media(max-width:900px){
  .footer-legal{z-index:0;padding-bottom:calc(110px + var(--app-safe-bottom));}
}

/* ================= ИТОГИ ГОДА: фиксированный размер окна и читаемый вид ================= */
.recap-section .recap-stage{--recap-h:clamp(600px,calc(100dvh - 190px),680px);height:var(--recap-h);min-height:0;}
.recap-section .recap-cover,.recap-section .recap-viewer,.recap-section .recap-unlinked{height:100%;min-height:0;}
.recap-section .recap-viewer{padding:clamp(.8rem,2.4vw,1.4rem);}
.recap-section .recap-viewer #recapSlideMount{flex:1 1 0;min-height:0;}
.recap-section .recap-slide{
  --recap-surface:color-mix(in srgb,#ffffff 76%,var(--recap-wash));
  --recap-label:color-mix(in srgb,var(--recap-ink) 82%,var(--recap-wash));
  --recap-accent-text:color-mix(in srgb,var(--recap-accent) 62%,var(--recap-ink));
  --recap-line:color-mix(in srgb,var(--recap-accent) 28%,transparent);
  height:100%;min-height:0;justify-content:flex-start;gap:.85rem;
  overflow-x:hidden;overflow-y:auto;scrollbar-width:none;overscroll-behavior:contain;
}
.recap-section .recap-slide::-webkit-scrollbar{display:none;}
.recap-section .recap-slide[data-skin="casino"]{
  --recap-surface:rgba(255,255,255,.09);--recap-label:#ecdcae;--recap-accent-text:#f0cb6e;--recap-line:rgba(224,182,80,.32);
}
.recap-section .recap-slide-head{max-width:none;flex:0 0 auto;}
.recap-section .recap-slide-copy{color:var(--recap-label);font-size:.88rem;}
.recap-section .recap-slide-kicker{color:var(--recap-accent-text);}
.recap-section .recap-metric-grid{margin-top:0;flex:0 0 auto;}
.recap-section .recap-metric{background:var(--recap-surface);border:1px solid var(--recap-line);backdrop-filter:none;display:flex;flex-direction:column;justify-content:center;min-height:78px;}
.recap-section .recap-metric:last-child:nth-child(odd){grid-column:1/-1;}
.recap-section .recap-metric-value{color:var(--recap-ink);}
.recap-section .recap-metric-label{color:var(--recap-label);font-size:.74rem;font-weight:600;}
.recap-section .recap-details{margin:0;gap:.6rem;font-size:inherit;flex:0 0 auto;color:var(--recap-ink);}
.recap-detail-card{display:grid;gap:.5rem;padding:.75rem .9rem;border:1px solid var(--recap-line);border-radius:14px;background:var(--recap-surface);}
.recap-detail-title{color:var(--recap-accent-text);font-size:.7rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;}
.recap-detail-cells{display:grid;grid-template-columns:repeat(var(--cols,2),minmax(0,1fr));gap:.6rem;}
.recap-detail-cell{min-width:0;}
.recap-detail-cell span{display:block;color:var(--recap-label);font-size:.72rem;font-weight:600;line-height:1.3;}
.recap-detail-cell strong{display:block;margin-top:.15rem;color:var(--recap-ink);font-family:'Syne',sans-serif;font-size:clamp(.98rem,3.4vw,1.2rem);font-weight:800;letter-spacing:-.03em;line-height:1.2;overflow-wrap:anywhere;font-variant-numeric:tabular-nums;}
.recap-highlight{display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap;padding:.85rem 1rem;border:1px solid var(--recap-line);border-radius:14px;background:color-mix(in srgb,var(--recap-accent) 16%,#ffffff);flex:0 0 auto;}
.recap-highlight span{color:var(--recap-label);font-size:.78rem;font-weight:700;}
.recap-highlight strong{color:var(--recap-ink);font-family:'Syne',sans-serif;font-size:clamp(1.1rem,4vw,1.45rem);font-weight:800;letter-spacing:-.04em;}
.recap-section .recap-top-list{margin-top:0;flex:0 0 auto;}
.recap-section .recap-top-row{background:var(--recap-surface);border-color:var(--recap-line);color:var(--recap-ink);font-size:.82rem;}
.recap-section .recap-top-rank{background:color-mix(in srgb,var(--recap-accent) 20%,#ffffff);color:var(--recap-accent-text);}
.recap-section .recap-top-count{color:var(--recap-accent-text);}
.recap-section .recap-slide[data-skin="casino"] .recap-top-rank{background:rgba(224,182,80,.2);}
.recap-section .recap-empty-note{margin-top:0;color:var(--recap-label);font-size:.82rem;background:var(--recap-surface);}
@media(max-width:900px){
  .recap-section .recap-stage{--recap-h:clamp(600px,calc(var(--tg-viewport-stable-height,100dvh) - var(--app-safe-top) - 150px),760px);height:var(--recap-h);min-height:0;}
  .recap-section .recap-cover,.recap-section .recap-viewer,.recap-section .recap-unlinked{min-height:0;}
}
@media(max-width:560px){
  .recap-section .recap-slide{gap:.65rem;padding:1rem;}
  .recap-section .recap-slide-copy{font-size:.8rem;}
  .recap-section .recap-metric{min-height:70px;}
}

/* ================= ИТОГИ: больше страниц, у каждой своё оформление ================= */
.recap-glyph{position:absolute;z-index:-1;right:-.4rem;bottom:-1.4rem;font-size:9.5rem;line-height:1;opacity:.12;pointer-events:none;user-select:none;transform:rotate(-8deg);}
.recap-hero{display:flex;flex-direction:column;gap:.35rem;padding:.2rem 0 .1rem;flex:0 0 auto;}
.recap-hero-value{display:block;color:var(--recap-ink);font-family:'Syne',sans-serif;font-size:clamp(3.4rem,17vw,6.4rem);font-weight:800;letter-spacing:-.07em;line-height:.95;overflow-wrap:anywhere;font-variant-numeric:tabular-nums;text-shadow:0 10px 30px color-mix(in srgb,var(--recap-accent) 28%,transparent);}
.recap-hero-value.long{font-size:clamp(2.1rem,10.5vw,3.9rem);letter-spacing:-.05em;}
.recap-hero-label{color:var(--recap-accent-text);font-size:.8rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;}
.recap-hero-partner{color:var(--recap-label);font-size:.78rem;font-weight:650;line-height:1.45;overflow-wrap:anywhere;}
.recap-love-story{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:.45rem 1rem;overflow:hidden;padding:clamp(1rem,3vw,1.45rem);border:1px solid color-mix(in srgb,var(--recap-accent) 18%,transparent);border-radius:20px;background:linear-gradient(115deg,color-mix(in srgb,#fff 88%,var(--recap-wash)),color-mix(in srgb,#fff 72%,var(--recap-wash)));box-shadow:0 12px 32px -27px color-mix(in srgb,var(--recap-accent) 55%,transparent);}
.recap-love-story::after{position:absolute;right:-34px;bottom:-76px;width:180px;height:180px;border:1px solid color-mix(in srgb,var(--recap-accent) 11%,transparent);border-radius:50%;box-shadow:0 0 0 15px color-mix(in srgb,var(--recap-accent) 3%,transparent),0 0 0 31px color-mix(in srgb,var(--recap-accent) 2%,transparent);content:'';pointer-events:none;}
.recap-love-duration{position:relative;z-index:1;grid-column:1/-1;color:var(--recap-ink);font-family:'Syne',sans-serif;font-size:clamp(2.5rem,10vw,4.6rem);font-weight:800;letter-spacing:-.075em;line-height:1;white-space:nowrap;}
.recap-love-caption{position:relative;z-index:1;grid-column:1/-1;color:var(--recap-accent);font-size:.66rem;font-weight:850;letter-spacing:.14em;text-transform:uppercase;}
.recap-love-rule{position:relative;z-index:1;grid-column:1/-1;width:100%;height:1px;margin:.3rem 0;background:linear-gradient(90deg,color-mix(in srgb,var(--recap-accent) 24%,transparent),transparent 85%);}
.recap-love-couple{position:relative;z-index:1;display:flex;align-items:center;gap:.75rem;min-width:0;}
.recap-love-avatars{display:flex;align-items:center;flex:0 0 auto;padding-left:2px;}
.recap-love-avatar{display:grid;width:37px;height:37px;place-items:center;border:2px solid #fff9fa;border-radius:50%;background:color-mix(in srgb,var(--recap-accent) 14%,#fff);color:var(--recap-accent);font-size:.7rem;font-weight:850;}
.recap-love-avatar+.recap-love-avatar{margin-left:-9px;background:color-mix(in srgb,var(--recap-accent) 82%,#fff);color:#fff;}
.recap-love-person{display:grid;gap:2px;min-width:0;}
.recap-love-person span{color:color-mix(in srgb,var(--recap-ink) 57%,transparent);font-size:.6rem;font-weight:750;letter-spacing:.08em;text-transform:uppercase;}
.recap-love-person strong{overflow:hidden;color:var(--recap-ink);font-size:.78rem;font-weight:750;text-overflow:ellipsis;white-space:nowrap;}
.recap-slide[data-skin="love"] .recap-glyph{display:none;}
@media(max-width:560px){.recap-love-story{gap:.42rem .7rem;padding:.95rem;}.recap-love-duration{font-size:clamp(2.3rem,10vw,3.5rem);}.recap-love-avatar{width:33px;height:33px;}}
@media(min-width:901px){.recap-hero-value{font-size:clamp(4rem,9vw,6.8rem);}.recap-hero-value.long{font-size:clamp(2.6rem,6vw,4.4rem);}}

/* индикатор: полоска из сегментов подстраивается под любое число страниц */
.recap-section .recap-page-track{width:min(50vw,280px);max-width:none;gap:3px;overflow:visible;}
.recap-section .recap-page-dot{flex:1 1 0;width:auto;min-width:0;height:4px;}
.recap-section .recap-page-dot.active{width:auto;height:6px;margin-top:-1px;}

/* новые оформления страниц */
.recap-slide[data-skin="neon"]{--recap-accent:#c58bff;--recap-wash:#3a2160;--recap-ink:#f6eeff;background:radial-gradient(circle at 15% 10%,rgba(197,139,255,.3),transparent 38%),radial-gradient(circle at 90% 95%,rgba(61,220,151,.18),transparent 35%),linear-gradient(145deg,#120d20,#221440 58%,#34194f);border-color:rgba(197,139,255,.4);}
.recap-slide[data-skin="ledger"]{--recap-accent:#7a6e55;--recap-wash:#e6e0d1;--recap-ink:#2b2820;background:radial-gradient(circle at 85% 10%,#e6e0d1,transparent 36%),linear-gradient(140deg,#fcfbf6,#f1eee4 60%,#e4dfd0);}
.recap-slide[data-skin="seeds"]{--recap-accent:#6f8f2a;--recap-wash:#e1efc0;--recap-ink:#233016;background:radial-gradient(circle at 85% 10%,#e1efc0,transparent 36%),linear-gradient(140deg,#fbfff2,#eef6dc 60%,#dbe9b8);}
.recap-slide[data-skin="fc"]{--recap-accent:#4fd1e0;--recap-wash:#124650;--recap-ink:#e8fcff;background:radial-gradient(circle at 85% 12%,rgba(79,209,224,.28),transparent 36%),linear-gradient(145deg,#0b1b20,#10303a 58%,#14444f);border-color:rgba(79,209,224,.38);}
.recap-slide[data-skin="debts"]{--recap-accent:#5568a0;--recap-wash:#dce2f2;--recap-ink:#1f2740;background:radial-gradient(circle at 85% 10%,#dce2f2,transparent 36%),linear-gradient(140deg,#fbfcff,#eceff9 60%,#dce2f2);}
.recap-slide[data-skin="ai"]{--recap-accent:#8aa2ff;--recap-wash:#2a3278;--recap-ink:#eef1ff;background:radial-gradient(circle at 80% 10%,rgba(138,162,255,.32),transparent 38%),linear-gradient(145deg,#0d1024,#192052 58%,#262d73);border-color:rgba(138,162,255,.4);}
.recap-slide[data-skin="sky"]{--recap-accent:#3b86b0;--recap-wash:#d2e9f5;--recap-ink:#17323f;background:radial-gradient(circle at 85% 10%,#d2e9f5,transparent 36%),linear-gradient(140deg,#fafeff,#e8f4fa 60%,#d2e9f5);}
.recap-slide[data-skin="farm"]{--recap-accent:#a8791b;--recap-wash:#f5e5b6;--recap-ink:#3b2c0f;background:radial-gradient(circle at 85% 10%,#f5e5b6,transparent 36%),linear-gradient(140deg,#fffdf3,#f9f0d4 60%,#f1e2b4);}
.recap-slide[data-skin="duel"]{--recap-accent:#c0453a;--recap-wash:#f6d3cd;--recap-ink:#45201c;background:radial-gradient(circle at 85% 10%,#f6d3cd,transparent 36%),linear-gradient(140deg,#fffaf9,#f9e8e5 60%,#f2d2cc);}
.recap-slide[data-skin="heist"]{--recap-accent:#ff7a66;--recap-wash:#4a1a16;--recap-ink:#fff0ec;background:radial-gradient(circle at 85% 10%,rgba(255,106,87,.28),transparent 36%),linear-gradient(145deg,#121212,#201514 58%,#341615);border-color:rgba(255,122,102,.38);}
.recap-slide[data-skin="law"]{--recap-accent:#3f7f8a;--recap-wash:#d6e6e9;--recap-ink:#1b3236;background:radial-gradient(circle at 85% 10%,#d6e6e9,transparent 36%),linear-gradient(140deg,#fafeff,#e9f2f4 60%,#d6e6e9);}
.recap-slide[data-skin="love"]{--recap-accent:#c2415f;--recap-wash:#f6d3dd;--recap-ink:#4a1e2b;background:radial-gradient(circle at 85% 10%,#f6d3dd,transparent 36%),linear-gradient(140deg,#fffafc,#fae9ee 60%,#f4d2dc);}
/* тёмные страницы: светлый текст и стеклянные карточки */
.recap-section .recap-slide:is([data-skin="neon"],[data-skin="fc"],[data-skin="ai"],[data-skin="heist"]){
  --recap-surface:rgba(255,255,255,.09);
  --recap-label:color-mix(in srgb,var(--recap-ink) 82%,transparent);
  --recap-accent-text:color-mix(in srgb,var(--recap-accent) 85%,#ffffff);
  --recap-line:color-mix(in srgb,var(--recap-accent) 36%,transparent);
}
.recap-section .recap-slide:is([data-skin="casino"],[data-skin="neon"],[data-skin="fc"],[data-skin="ai"],[data-skin="heist"]) .recap-glyph{opacity:.16;}
.recap-section .recap-slide:is([data-skin="neon"],[data-skin="fc"],[data-skin="ai"],[data-skin="heist"]) .recap-top-rank{background:color-mix(in srgb,var(--recap-accent) 24%,transparent);}
.recap-section .recap-slide:is([data-skin="neon"],[data-skin="fc"],[data-skin="ai"],[data-skin="heist"],[data-skin="casino"]) .recap-highlight{background:color-mix(in srgb,var(--recap-accent) 20%,transparent);}
.recap-section .recap-slide{animation:recapSlideBlend .7s cubic-bezier(.2,.8,.2,1) both;box-shadow:0 22px 50px -38px rgba(48,34,20,.48),0 0 64px -34px color-mix(in srgb,var(--recap-accent) 58%,transparent);}
.recap-section .recap-metric,.recap-section .recap-detail-card,.recap-section .recap-highlight,.recap-section .recap-top-row,.recap-section .recap-empty-note{backdrop-filter:blur(12px);transition:background-color .45s,border-color .45s,box-shadow .45s,transform .3s;}
@keyframes recapSlideBlend{from{opacity:0;filter:blur(14px);transform:translateY(10px) scale(.985);}to{opacity:1;filter:blur(0);transform:translateY(0) scale(1);}}
@media(prefers-reduced-motion:reduce){.recap-section .recap-slide{animation:none;}.recap-section .recap-metric,.recap-section .recap-detail-card,.recap-section .recap-highlight,.recap-section .recap-top-row,.recap-section .recap-empty-note{transition:none;}}

/* ================= ЗИМНЕЕ ОФОРМЛЕНИЕ: снег и сугробики (по умолчанию выключено) ================= */
.snow-layer{position:fixed;inset:0;z-index:9998;pointer-events:none;overflow:hidden;display:none;--snow-color:255,255,255;}
body.snow-on .snow-layer{display:block;}
body.snow-light .snow-layer{--snow-color:130,160,195;}
.snowflake{position:absolute;top:0;left:var(--x);width:var(--s);height:var(--s);opacity:var(--o);will-change:transform;animation:snowFall var(--d) linear var(--dl) infinite;}
.snowflake b{position:absolute;inset:0;display:block;border-radius:50%;background:radial-gradient(circle,rgba(var(--snow-color),1) 0 45%,rgba(var(--snow-color),.55) 62%,rgba(var(--snow-color),0) 72%);}
.snowflake.star b{border-radius:0;background:linear-gradient(rgba(var(--snow-color),.95),rgba(var(--snow-color),.95)) center/100% 1.2px no-repeat;animation:snowSpin var(--sp) linear infinite;}
.snowflake.star b::before,.snowflake.star b::after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(var(--snow-color),.95),rgba(var(--snow-color),.95)) center/100% 1.2px no-repeat;}
.snowflake.star b::before{transform:rotate(60deg);}
.snowflake.star b::after{transform:rotate(120deg);}
@keyframes snowFall{0%{transform:translate3d(0,-6vh,0);}25%{transform:translate3d(var(--w),28vh,0);}50%{transform:translate3d(calc(var(--w) * -.6),55vh,0);}75%{transform:translate3d(var(--w),80vh,0);}100%{transform:translate3d(0,106vh,0);}}
@keyframes snowSpin{to{transform:rotate(360deg);}}
@media(prefers-reduced-motion:reduce){.snowflake,.snowflake.star b{animation:none;}.snowflake{transform:translate3d(0,var(--y),0);}}
:where(.profile-card,.panel,.key-card,.key-list-card,.post-card,.item-card,.udg-gift-card,.udg-chart-panel,.udg-transaction,.subscription-action-card,.chat-row,.ticket-row,.social-profile-gift){position:relative;}
.snow-cap{display:none;}
body.snow-on .snow-cap{display:block;position:absolute;left:16px;right:16px;top:-14px;height:32px;z-index:3;pointer-events:none;filter:drop-shadow(0 2px 1.5px rgba(10,25,50,.45));}
.snow-cap svg{display:block;width:100%;height:100%;overflow:visible;}
body.snow-on .modal-box>.snow-cap{left:22px;right:22px;top:-14px;height:34px;}
.appearance-switch-row{display:flex;align-items:center;gap:14px;width:100%;padding:12px;border:1px solid var(--line);border-radius:16px;background:var(--field);}
.appearance-switch-copy{flex:1;min-width:0;}
.appearance-switch-copy strong{display:block;font-size:.8rem;}
.appearance-switch-copy span{display:block;margin-top:3px;color:var(--muted);font-size:.7rem;line-height:1.4;}
.appearance-switch{position:relative;width:48px;height:28px;flex:0 0 48px;padding:0;border:0;border-radius:100px;background:color-mix(in srgb,var(--ink) 20%,var(--field));cursor:pointer;transition:background .2s;-webkit-tap-highlight-color:transparent;}
.appearance-switch::after{content:'';position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.3);transition:transform .2s;}
.appearance-switch[aria-checked="true"]{background:var(--accent);}
.appearance-switch[aria-checked="true"]::after{transform:translateX(20px);}
.appearance-switch:focus-visible{outline:2px solid var(--accent);outline-offset:3px;}
@media(prefers-reduced-motion:reduce){.appearance-switch,.appearance-switch::after{transition:none;}}

/* ================= ЗИМНИЕ ТЕМЫ: фон с ёлками, горами и луной/солнцем ================= */
.winter-decor{position:fixed;inset:0;z-index:0;pointer-events:none;display:none;overflow:hidden;}
html[data-theme="winterlight"] .winter-decor,html[data-theme="winterdark"] .winter-decor{display:block;}
.winter-decor svg{display:block;width:100%;height:100%;}
.winter-decor .wd-light,.winter-decor .wd-dark{display:none;}
html[data-theme="winterlight"] .winter-decor .wd-light{display:inline;}
html[data-theme="winterdark"] .winter-decor .wd-dark{display:inline;}
html[data-theme="winterlight"] .winter-decor{--wd-m1:#c4d9ed;--wd-m2:#aac5de;--wd-m3:#8eafce;--wd-shade:#3b5f8c;--wd-mist:#f1f8fe;--wd-cap:#ffffff;--wd-h1:#d3e4f2;--wd-h2:#f2f8fe;--wd-hl:#ffffff;--wd-tree-d:#1f4546;--wd-tree-m:#2b5d5c;--wd-tree-l:#3d7a74;--wd-snow:#ffffff;--wd-snow-s:#dbe8f5;--wd-flake:#8db4da;}
html[data-theme="winterdark"] .winter-decor{--wd-m1:#263f66;--wd-m2:#1c3457;--wd-m3:#122440;--wd-shade:#030a18;--wd-mist:#4d6f9e;--wd-cap:#d3e4f6;--wd-h1:#1d385c;--wd-h2:#34587f;--wd-hl:#86acd8;--wd-tree-d:#06161f;--wd-tree-m:#0c2634;--wd-tree-l:#17404f;--wd-snow:#d3e4f6;--wd-snow-s:#8eaacc;--wd-flake:#cfe2f4;}
</style>
<!-- Yandex Autoplacement 20117678 -->
<script src="https://yandex.ru/ads/system/context.js" async></script>
<script data-page-id="20117678" src="https://yandex.ru/ads/system/ap-loader.js" async></script>
</head>
<body>

<!-- ============ AUTH ============ -->
<div id="auth-page" class="page active">
  <div class="auth-wrap">
    <div class="auth-card">

      <div class="form-section" id="section-autologin">
        <div class="autologin-box">
          <div class="spinner"></div>
          <h1 class="auth-title" style="font-size:1.55rem;">Вход в FernieID</h1>
          <p class="auth-subtitle" style="margin-bottom:0;">Проверяем данные входа…</p>
        </div>
      </div>

      <div class="form-section active" id="section-login">
        <h1 class="auth-title">Вход в FernieID</h1>
        <p class="auth-subtitle">Войдите, чтобы управлять аккаунтом FernieX.</p>

        <div class="field">
          <label class="field-label" for="loginUsername">Логин</label>
          <div class="field-input-wrap">
            <input class="field-input" type="text" id="loginUsername" placeholder="Введите логин" autocomplete="username">
          </div>
        </div>

        <div class="field" style="margin-bottom:.5rem;">
          <label class="field-label" for="loginPassword">Пароль</label>
          <div class="field-input-wrap">
            <input class="field-input" type="password" id="loginPassword" placeholder="Введите пароль" autocomplete="current-password">
            <button type="button" class="eye-btn" onclick="toggleVis('loginPassword', this)" aria-label="Показать пароль" aria-controls="loginPassword" aria-pressed="false">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>

        <div class="forgot-row"><a href="password.html" class="forgot-link">Забыли пароль?</a></div>

        <div class="form-msg" id="loginMsg"></div>
        <button class="submit-btn" id="loginSubmit">Войти в аккаунт </button>
        <div class="switch-row">Ещё нет аккаунта? <a class="switch-link" id="go-register">Создать его</a></div>
      </div>

      <div class="form-section" id="section-register">
        <h1 class="auth-title">Создать аккаунт</h1>
        <p class="auth-subtitle">Зарегистрируйтесь, чтобы получить доступ к личному кабинету.</p>

        <div class="field">
          <label class="field-label" for="regUsername">Логин</label>
          <div class="field-input-wrap"><input class="field-input" type="text" id="regUsername" placeholder="Придумайте логин" autocomplete="username"></div>
        </div>
        <div class="field">
          <label class="field-label" for="regPassword">Пароль</label>
          <div class="field-input-wrap">
            <input class="field-input" type="password" id="regPassword" placeholder="Придумайте пароль" autocomplete="new-password">
            <button type="button" class="eye-btn" onclick="toggleVis('regPassword', this)" aria-label="Показать пароль" aria-controls="regPassword" aria-pressed="false">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="regPassword2">Повторите пароль</label>
          <div class="field-input-wrap">
            <input class="field-input" type="password" id="regPassword2" placeholder="Повторите пароль" autocomplete="new-password">
            <button type="button" class="eye-btn" onclick="toggleVis('regPassword2', this)" aria-label="Показать пароль" aria-controls="regPassword2" aria-pressed="false">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>

        <div class="form-msg" id="regMsg"></div>
        <p class="legal-consent">Создавая аккаунт, вы принимаете <a href="/terms.html" target="_blank" rel="noopener noreferrer">Условия использования</a> и подтверждаете, что ознакомились с <a href="/privacy.html" target="_blank" rel="noopener noreferrer">Политикой конфиденциальности</a>.</p>
        <button class="submit-btn" id="regSubmit">Создать аккаунт </button>
        <div class="switch-row">Уже есть аккаунт? <a class="switch-link" id="go-login">Войти</a></div>
      </div>

      <div class="form-section" id="section-login-2fa">
        <h1 class="auth-title">Подтверди вход</h1>
        <p class="auth-subtitle" id="login2faHint">Отправили одноразовый код в привязанный Telegram.</p>
        <div class="field">
          <label class="field-label" for="login2faDigit0">Код из Telegram</label>
          <div class="login-otp" id="login2faCode" role="group" aria-label="Восьмизначный код подтверждения">
            <input class="field-input login-otp-digit" id="login2faDigit0" type="text" inputmode="numeric" pattern="[0-9]{8}" maxlength="8" placeholder="00000000" autocomplete="one-time-code" aria-label="Восьмизначный код подтверждения">
          </div>
        </div>
        <div class="form-msg" id="login2faMsg"></div>
        <button class="submit-btn" id="login2faSubmit">Подтвердить вход </button>
        <div class="switch-row"><a class="switch-link" id="login2faBack">← Вернуться ко входу</a></div>
      </div>

    </div>
  </div>
</div>

<!-- ============ DASHBOARD ============ -->
<div id="dash-page" class="page">
  <div class="dash-shell">

    <aside class="sidebar">
      <div class="brand"><span class="brand-dot"></span>FernieID</div>
      <button type="button" class="mobile-menu-close-btn" id="mobileMenuCloseBtn" aria-label="Закрыть меню"><i class="cico cico-cross"></i></button>

      <div class="profile-card" id="profileCardBtn">
        <div class="profile-avatar" id="profileAvatar">F</div>
        <div class="profile-meta">
          <div class="profile-name" id="profileName">—</div>
          <div class="profile-sub">FernieID аккаунт</div>
        </div>
      </div>

      <div class="nav-group">
        <div class="nav-group-label">Меню</div>
        <div class="nav-block recap-nav-block" data-section="recap"><span class="nav-ico"><i class="cico cico-crown"></i></span>Итоги 2026<span class="nav-badge">NEW</span></div>
        <div class="nav-block active" data-section="overview"><span class="nav-ico"><i class="cico cico-home"></i></span>Главная</div>
        <div class="nav-block" data-section="subscription"><span class="nav-ico"><i class="cico cico-spark"></i></span>Подписка<span class="nav-badge" id="subBadge">Fernie+</span></div>
        <div class="nav-block" data-section="gamestats"><span class="nav-ico"><i class="cico cico-bars"></i></span>Игровая статистика</div>
        <div class="nav-block" data-section="social"><span class="nav-ico"><i class="cico cico-people"></i></span>Социализация</div>
        <div class="nav-block" data-section="udg"><span class="nav-ico"><i class="cico cico-fun"></i></span>Развлечения и финансы</div>
        <div class="nav-block" data-section="security"><span class="nav-ico"><i class="cico cico-shield"></i></span>Безопасность</div>
        <div class="nav-block" data-section="tickets"><span class="nav-ico"><i class="cico cico-mail"></i></span>Обращения</div>
        <div class="nav-block sub" data-section="mytickets"><span class="nav-ico"><i class="cico cico-list"></i></span>Мои обращения</div>
        <div class="nav-block" data-section="adminapply"><span class="nav-ico"><i class="cico cico-doc"></i></span>Заявки на Администратора</div>
      </div>

      <div class="nav-group">
        <div class="nav-group-label">Для разработчиков</div>
        <div class="nav-block" data-section="apikeys"><span class="nav-ico"><i class="cico cico-key"></i></span>API-ключи</div>
        <div class="nav-block" data-section="apikeysdev"><span class="nav-ico"><i class="cico cico-key"></i></span>Руководство API-ключей</div>
      </div>

      <div class="nav-group" id="adminNavGroup" style="display:none;">
        <div class="nav-group-label">Для администрации</div>
        <div class="nav-block" data-section="admin" id="adminNavBlock"><span class="nav-ico"><i class="cico cico-crown"></i></span>Админ-панель</div>
        <div class="nav-block" data-section="admintickets"><span class="nav-ico"><i class="cico cico-mail"></i></span>Обращения<span class="nav-badge" id="adminTicketsBadge">0</span></div>
        <div class="nav-block" data-section="adminapplies"><span class="nav-ico"><i class="cico cico-doc"></i></span>Заявки на Администратора</div>
      </div>
    </aside>

    <main class="content">
      <div class="mobile-content-back" id="mobileContentBack">← Назад в меню</div>

      <!-- ГЛАВНАЯ -->
      <div class="dash-section active" id="section-overview">
        <div class="panel hero-panel">
          <div class="hero-accent"></div>
          <div class="hero-top">
            <div class="hero-avatar" id="ovAvatar">—</div>
            <div>
              <div class="hero-greet">Аккаунт FernieID</div>
              <div class="hero-name" id="ovUsername">—</div>
            </div>
            <div class="pill" id="ovRolePill" style="margin-left:auto;">Пользователь</div>
          </div>
          <div class="overview-subscription" id="overviewSubscriptionCard" role="button" tabindex="0" aria-label="Открыть управление подпиской">
            <div class="overview-subscription-copy">
              <div class="overview-subscription-kicker"><i class="cico cico-spark"></i> Fernie+ · статус подписки</div>
              <div class="overview-subscription-title" id="overviewSubscriptionTitle">Проверяем подписку…</div>
              <div class="overview-subscription-desc" id="overviewSubscriptionDesc">Получаем актуальный статус аккаунта</div>
            </div>
            <div class="overview-subscription-action" aria-hidden="true"><i class="cico cico-spark"></i></div>
          </div>
          <div class="overview-account-grid">
            <div class="overview-account-item"><div class="overview-account-label"><i class="cico cico-user"></i> ID аккаунта</div><div class="overview-account-value" id="ovId">—</div></div>
            <div class="overview-account-item"><div class="overview-account-label"><i class="cico cico-link"></i> Telegram</div><div class="overview-account-value" id="ovTgStatus">—</div></div>
          </div>
        </div>
      </div>

      <!-- ПОДПИСКА -->
      <div class="dash-section" id="section-subscription">
        <div class="subscription-subview" id="subscriptionHomeView">
          <div class="panel" style="padding:1.5rem;">
            <div class="panel-head" style="margin-bottom:.9rem;"><div><div class="panel-title"><i class="cico cico-spark ic"></i>Подписка FernieID</div><div class="panel-sub">Текущий статус и управление</div></div></div>
            <div id="plansBody" class="loader">Загрузка…</div>
          </div>
        </div>
        <div class="subscription-subview" id="subscriptionBackgroundView" hidden>
          <div class="panel" style="padding:1.25rem;">
            <button type="button" class="subscription-back" id="subscriptionBackgroundBack">← Назад к подписке</button>
            <div class="panel-head" style="margin-bottom:.9rem;"><div><div class="panel-title"><i class="cico cico-pencil ic"></i>Фон профиля в боте</div><div class="panel-sub">Выбери фон для своего Telegram-профиля</div></div></div>
            <div class="subscription-bg-toolbar">
              <button type="button" class="subscription-bg-add" id="profileBackgroundCreate" hidden><span aria-hidden="true">＋</span> Добавить фон</button>
            </div>
            <div class="subscription-bg-tabs" id="subscriptionBackgroundTabs">
              <div class="subscription-bg-slider" id="subscriptionBackgroundSlider"></div>
              <button type="button" class="subscription-bg-tab active" data-profile-bg-tab="feed">Лента</button>
              <button type="button" class="subscription-bg-tab" data-profile-bg-tab="mine">Мои фоны</button>
              <button type="button" class="subscription-bg-tab" data-profile-bg-tab="liked">Избранное</button>
            </div>
            <div class="subscription-bg-body" id="profileBackgroundBody" aria-live="polite"></div>
          </div>
        </div>
      </div>

      <!-- ИГРОВАЯ СТАТИСТИКА (Основная статистика / Сторонние игры) -->
      <div class="dash-section" id="section-gamestats">
        <div class="panel">
          <div class="panel-head"><div class="panel-title"><i class="cico cico-bars ic"></i>Игровая статистика</div></div>
          <div class="tabs">
            <div class="tabs-slider"></div>
            <button class="tab-btn active" data-gstab="main">Основная статистика</button>
            <button class="tab-btn" data-gstab="thirdparty">Сторонние игры</button>
          </div>
          <div class="gstab-panel active" data-gstab-panel="main">
            <div class="game-stats-empty">
              <div class="game-stats-empty-head">
                <div class="game-stats-empty-icon" aria-hidden="true"><i class="cico cico-bars"></i></div>
                <div class="game-stats-empty-copy">
                  <div class="game-stats-kicker">Игровой центр · статистика</div>
                  <div class="game-stats-title">Собираем историю твоих игр</div>
                  <div class="game-stats-description">Сводка по игровым сессиям появится здесь, когда подключим сбор статистики. Подключённые игровые аккаунты уже можно посмотреть отдельно.</div>
                </div>
              </div>
              <div class="game-stats-details">
                <div class="game-stats-detail"><span class="game-stats-detail-mark" aria-hidden="true">◷</span><span class="game-stats-detail-copy"><span class="game-stats-detail-title">История сессий</span><span class="game-stats-detail-note">Пока не собирается</span></span></div>
                <div class="game-stats-detail"><span class="game-stats-detail-mark" aria-hidden="true">▥</span><span class="game-stats-detail-copy"><span class="game-stats-detail-title">Время и прогресс</span><span class="game-stats-detail-note">Появится после подключения</span></span></div>
              </div>
              <div class="game-stats-actions">
                <span class="game-stats-note">Это не мешает просматривать игровые аккаунты, связанные с FernieID.</span>
                <button type="button" class="game-stats-open-games" id="openThirdPartyGames">Мои игры <span aria-hidden="true"></span></button>
              </div>
            </div>
          </div>
          <div class="gstab-panel" data-gstab-panel="thirdparty">
            <div class="panel-sub" id="tpSub" style="margin-bottom:.9rem;">Аккаунты, привязанные к FernieID</div>
            <div id="tpBody" class="loader">Загрузка…</div>
          </div>
        </div>
      </div>

      <div class="dash-section recap-section" id="section-recap">
        <div class="recap-stage" id="recapStage">
          <div class="recap-screen recap-cover" id="recapCover">
            <div class="recap-cover-top">
              <div class="recap-brand-mark"><i class="cico cico-spark"></i> FernieID · Year in review</div>
              <div class="recap-cover-year">2026</div>
            </div>
            <div class="recap-welcome" id="recapWelcome">
              <div class="recap-eyebrow"><span class="recap-eyebrow-dot"></span> Год, который был твоим</div>
              <div class="recap-nickname" id="recapNickname">NickName</div>
              <h1 class="recap-cover-title">Ваши итоги <span>2026 года!</span></h1>
              <p class="recap-cover-copy">Собрали яркие моменты, победы и цифры твоего года в FernieX. Листай — впереди твоя личная история.</p>
              <button type="button" class="recap-start-btn" id="recapStartBtn">
                <span>Смотреть итоги</span><span class="recap-start-arrow" aria-hidden="true"></span>
              </button>
            </div>
            <div class="recap-unlinked" id="recapUnlinked" hidden>
              <div class="recap-unlinked-icon"><i class="cico cico-link"></i></div>
              <h2>Telegram не привязан</h2>
              <p>Привяжите свой Telegram, чтобы посмотреть итоги года.</p>
              <button type="button" class="recap-link-btn" id="recapLinkBtn">Привязать Telegram</button>
            </div>
            <div class="recap-cover-foot"><i class="cico cico-spark"></i><span>Собрали главные цифры и моменты твоего года в FernieX.</span></div>
          </div>

          <div class="recap-screen recap-viewer" id="recapViewer" hidden>
            <div class="recap-viewer-top">
              <div class="recap-viewer-label"><i class="cico cico-spark"></i> Твоя история · 2026</div>
              <div class="recap-viewer-year" id="recapViewerNickname"></div>
            </div>
            <div id="recapSlideMount" aria-live="polite"></div>
            <div class="recap-page-indicator" id="recapPageIndicator" aria-label="Страница итогов"></div>
            <div class="recap-controls">
              <button type="button" class="recap-arrow-btn" id="recapPrevBtn" aria-label="Предыдущая страница" title="Назад">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <button type="button" class="recap-arrow-btn" id="recapNextBtn" aria-label="Следующая страница" title="Вперёд">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </div>
          <div class="recap-error" id="recapError" role="status" hidden></div>
        </div>
        <div class="recap-data-note" id="recapDataNote">Статистика собирается с момента запуска системы итогов и может быть неполной.</div>
      </div>

      <!-- СОЦИАЛИЗАЦИЯ -->
      <div class="dash-section" id="section-social">
        <div class="panel" id="socialListPanel">
          <div class="panel-head"><div class="panel-title"><i class="cico cico-people ic"></i>Социализация</div></div>
          <div class="tabs">
            <div class="tabs-slider"></div>
            <button class="tab-btn active" data-soctab="main">Главная</button>
            <button class="tab-btn" data-soctab="chat">Общение</button>
            <button class="tab-btn" data-soctab="myprofile">Мой профиль</button>
          </div>

          <!-- ГЛАВНАЯ: лента постов -->
          <div class="soctab-panel active" data-soctab-panel="main">
            <div class="feed-header">
              <div class="feed-icon-btn feed-search-btn" id="feedSearchBtn"><i class="cico cico-search"></i></div>
              <div class="feed-header-title">Лента</div>
              <div class="feed-icon-btn feed-add-btn" id="feedAddBtn"><i class="cico cico-plus"></i></div>
            </div>
            <div id="feedBody" class="loader">Загрузка…</div>
            <div class="feed-loadmore" id="feedLoadMoreWrap" style="display:none;">
              <button class="btn btn-outline btn-sm" id="feedLoadMoreBtn">Показать ещё</button>
            </div>
          </div>

          <!-- ОБЩЕНИЕ -->
          <div class="soctab-panel" data-soctab-panel="chat">
            <div class="chat-workspace">
              <div class="chat-view" id="chatListView">
                <div class="panel-head"><div><div class="panel-title">Сообщения</div><div class="panel-sub">Личные переписки</div></div></div>
                <div id="socialChatList" class="chat-list" aria-live="polite"></div>
              </div>
              <div class="chat-view" id="chatConversationView" hidden>
                <div class="chat-conversation">
                  <div class="chat-conversation-head">
                    <button type="button" class="chat-back" id="socialChatBack" aria-label="Назад к чатам">‹</button>
                    <button type="button" class="chat-profile-trigger" id="socialChatProfileAvatar" aria-label="Открыть профиль собеседника"><span class="chat-avatar large" id="socialChatAvatar"></span></button>
                    <button type="button" class="chat-head-copy chat-profile-trigger" id="socialChatProfileName" aria-label="Открыть профиль собеседника"><span class="chat-head-name" id="socialChatName"></span><span class="chat-presence" id="socialChatPresence">Оффлайн</span></button>
                  </div>
                  <div class="chat-thread" id="socialChatThread" aria-live="polite"></div>
                  <div class="chat-attachment-preview" id="socialChatAttachmentPreview" hidden></div>
                  <div class="chat-reply-preview" id="socialChatReplyPreview" hidden></div>
                  <form class="chat-compose" id="socialChatCompose">
                    <input type="file" id="socialChatFiles" accept="image/jpeg,image/png,image/webp" multiple hidden>
                    <button type="button" class="chat-attach" id="socialChatAttach" aria-label="Прикрепить фотографии"><i class="cico" aria-hidden="true"></i></button>
                    <textarea class="field-input" id="socialChatInput" rows="1" maxlength="4000" placeholder="Сообщение…" aria-label="Текст сообщения"></textarea>
                    <button type="submit" class="chat-send" id="socialChatSend" aria-label="Отправить сообщение"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.7 2.3a1 1 0 0 0-1.05-.22L2.8 9.1a1.5 1.5 0 0 0 .12 2.83l7.06 2.2 2.2 7.06A1.5 1.5 0 0 0 15 21.3l7.1-17.85a1 1 0 0 0-.4-1.15ZM12 12l7.07-7.07"/></svg></button>
                  </form>
                </div>
              </div>
              <button type="button" class="chat-fab" id="socialNewChatBtn" aria-label="Начать новый чат"><i class="cico" aria-hidden="true"></i></button>
            </div>
          </div>

          <!-- МОЙ ПРОФИЛЬ -->
          <div class="soctab-panel" data-soctab-panel="myprofile">
            <div id="myProfileBody" class="loader">Загрузка…</div>
          </div>
        </div>

        <!-- профиль другого пользователя (открывается из ленты / поиска) -->
        <div class="panel" id="socialProfilePanel" style="display:none;overflow:hidden;">
          <div class="detail-back" id="socialProfileBack">← Назад к ленте</div>
          <div id="socialProfileBody"></div>
        </div>
      </div>

      <!-- UDG -->
      <div class="dash-section" id="section-udg">
        <div class="panel udg-panel">
          <div class="panel-head udg-heading">
            <div>
              <div class="panel-title"><i class="cico cico-fun ic"></i>Развлечения и финансы</div>
              <div class="panel-sub">Биржа, рынок, твои цифровые подарки и другие развлечения</div>
            </div>
            <span class="pill">Новый раздел</span>
          </div>
          <div class="tabs udg-tabs" role="tablist" aria-label="Разделы UDG">
            <div class="tabs-slider"></div>
            <button type="button" class="tab-btn active" data-udgtab="exchange" role="tab" aria-selected="true">Биржа</button>
            <button type="button" class="tab-btn" data-udgtab="market" role="tab" aria-selected="false">Рынок</button>
            <button type="button" class="tab-btn" data-udgtab="cases" role="tab" aria-selected="false">Кейсы</button>
            <button type="button" class="tab-btn" data-udgtab="my" role="tab" aria-selected="false">Моё</button>
          </div>

          <div class="udgtab-panel active" data-udgtab-panel="exchange" role="tabpanel">
            <div class="udg-exchange-shell">
              <div class="udg-exchange-head">
                <div class="udg-exchange-brand">
                  <div class="udg-state-mark">◆</div>
                  <div>
                    <span class="udg-state-kicker">FC · биржа</span>
                    <div class="udg-exchange-name">FernieCoins · FC</div>
                  </div>
                </div>
                <span class="udg-exchange-pill" id="udgExchangePill">…</span>
              </div>

              <div class="udg-exchange-price" id="udgExchangePrice">Загрузка…</div>
              <div class="udg-exchange-meta" id="udgExchangeMeta">Синхронизация данных…</div>
              <div class="udg-exchange-actions">
                <button type="button" class="btn btn-outline" id="udgExchangeRefresh">↻ Обновить курс</button>
                <button type="button" class="btn btn-exchange-buy" id="udgExchangeBuy">Купить FC</button>
                <button type="button" class="btn btn-exchange-sell" id="udgExchangeSell">Продать FC</button>
              </div>
              <div class="udg-exchange-fee" id="udgExchangeVersion">Комиссия биржи: 2,5% · версия курса —</div>

              <div class="udg-chart-panel">
                <div class="udg-chart" id="udgExchangeChart" aria-label="График биржи"></div>
              </div>
              <div class="udg-chart-hint">Телефон: листайте график свайпом · ПК: Ctrl + колесо мыши — масштаб</div>

              <div class="udg-exchange-footer">
                <span id="udgExchangeLow">min —</span>
                <span id="udgExchangeHigh">max —</span>
                <span id="udgExchangeVolume">vol —</span>
              </div>

              <section class="udg-recent-trades" aria-labelledby="udgRecentTradesTitle">
                <div class="udg-recent-trades-head">
                  <div>
                    <span class="udg-state-kicker">Активность рынка</span>
                    <h3 id="udgRecentTradesTitle">Последние сделки</h3>
                  </div>
                  <span class="udg-trades-live"><i></i> Онлайн</span>
                </div>
                <div class="udg-recent-trades-list" id="udgRecentTradesList" aria-live="polite" aria-relevant="additions text">
                  <div class="udg-trades-state">Загружаем сделки…</div>
                </div>
              </section>
            </div>
          </div>

          <div class="udgtab-panel" data-udgtab-panel="market" role="tabpanel" hidden>
            <div class="udg-gift-toolbar">
              <div>
                    <span class="udg-state-kicker">UDG · рынок подарков</span>
                <div class="panel-sub">Подарки пользователей · цены пересчитываются каждые 12 часов</div>
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="udgMarketRefresh">↻ Обновить</button>
            </div>
            <div class="udg-market-controls" aria-label="Поиск и фильтры подарков">
              <div class="udg-market-search-wrap">
                <i class="cico cico-search udg-market-search-icon" aria-hidden="true"></i>
                <input class="field-input udg-market-search" id="udgMarketSearch" type="search" placeholder="Поиск: модель, фон, UID…" autocomplete="off" aria-label="Поиск подарков">
              </div>
              <select class="udg-market-select" id="udgMarketCollection" aria-label="Фильтр по коллекции"><option value="">Все коллекции</option></select>
              <select class="udg-market-select" id="udgMarketModel" aria-label="Фильтр по модели"><option value="">Все модели</option></select>
              <select class="udg-market-select" id="udgMarketBackground" aria-label="Фильтр по фону"><option value="">Все фоны</option></select>
              <select class="udg-market-select" id="udgMarketSort" aria-label="Сортировка">
                <option value="newest">Сначала новые</option>
                <option value="price-asc">Цена: по возрастанию</option>
                <option value="price-desc">Цена: по убыванию</option>
                <option value="model-asc">Модель: А—Я</option>
                <option value="collection-asc">Коллекция: А—Я</option>
                <option value="background-asc">Фон: А—Я</option>
              </select>
            </div>
            <div class="udg-market-filter-row">
              <span class="udg-market-count" id="udgMarketCount" aria-live="polite">Загрузка объявлений…</span>
              <button type="button" class="udg-market-clear" id="udgMarketClear" hidden>Сбросить фильтры</button>
            </div>
            <div id="udgMarketBody"><div class="loader">Загрузка рынка…</div></div>
          </div>

          <div class="udgtab-panel" data-udgtab-panel="cases" role="tabpanel" hidden>
            <div class="udg-cases-soon">
              <div class="udg-cases-box" aria-hidden="true"><div class="css-gift"><i class="css-gift-bow"></i><i class="css-gift-lid"></i><i class="css-gift-body"></i></div></div>
              <div class="udg-cases-title">В разработке<span class="udg-cases-dots" aria-hidden="true"><span>.</span><span>.</span></span></div>
              <div class="udg-cases-sub">Кейсы с подарками и сюрпризами уже на подходе. Скоро здесь можно будет открывать их и забирать награды.</div>
              <div class="udg-cases-badge"><i></i> Скоро</div>
            </div>
          </div>

          <div class="udgtab-panel" data-udgtab-panel="my" role="tabpanel" hidden>
            <div class="udg-balance-card">
              <div class="udg-balance-copy">
                <span class="udg-state-kicker">Твой баланс</span>
                <div class="udg-balance-label">FernieCoins</div>
                <div class="udg-balance-value" id="udgBalanceValue" aria-live="polite">Загрузка…</div>
              </div>
              <div class="udg-coin-mark" aria-hidden="true">F</div>
            </div>

            <div class="udg-my-tabs" role="tablist" aria-label="Мои UDG-данные">
              <button type="button" class="udg-my-tab active" data-udg-my-tab="inventory" aria-selected="true">Инвентарь</button>
              <button type="button" class="udg-my-tab" data-udg-my-tab="transactions" aria-selected="false">Транзакции</button>
            </div>

            <div class="udg-my-panel active" data-udg-my-panel="inventory">
              <div class="udg-inventory-head">
                <div>
                  <div class="panel-title" style="font-size:1rem;"><i class="cico cico-cards ic"></i>Инвентарь</div>
                  <div class="panel-sub">Твои UDG-подарки</div>
                </div>
                <span class="pill">Скоро</span>
              </div>
              <div id="udgInventoryBody"><div class="loader">Загрузка инвентаря…</div></div>
            </div>

            <div class="udg-my-panel" data-udg-my-panel="transactions" hidden>
              <div class="udg-inventory-head">
                <div>
                  <div class="panel-title" style="font-size:1rem;">История операций</div>
                  <div class="panel-sub">Покупки, продажи FC и операции с подарками</div>
                </div>
                <button type="button" class="btn btn-outline btn-sm" id="udgTransactionsRefresh">Обновить</button>
              </div>
              <div id="udgTransactionsList"><div class="loader">Загрузка транзакций…</div></div>
            </div>
          </div>
        </div>
      </div>

      <!-- БЕЗОПАСНОСТЬ -->
      <div class="dash-section" id="section-security">
        <div class="panel">
          <div class="panel-head"><div><div class="panel-title"><i class="cico cico-shield ic"></i>Telegram</div><div class="panel-sub">Двухфакторная защита и уведомления о входах</div></div><div class="pill" id="secTgPill">—</div></div>
          <div id="secTgBody" class="loader">Загрузка…</div>

          <div class="section-divider"></div>

          <div class="panel-head" style="margin-bottom:.9rem;"><div><div class="panel-title"><i class="cico cico-key ic"></i>Пароль</div><div class="panel-sub">Смена пароля от аккаунта FernieID</div></div></div>
          <a class="link-cta" href="/password.html">
            Сменить пароль
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>
          </a>
        </div>
      </div>

      <!-- ОБРАЩЕНИЯ (создание + проверка по номеру, для всех) -->
      <div class="dash-section" id="section-tickets">
        <div class="panel">
          <div class="panel-head"><div><div class="panel-title"><i class="cico cico-mail ic"></i>Новое обращение</div><div class="panel-sub">Опиши проблему или вопрос — ответим в Telegram</div></div></div>
          <div id="ticketCreateBody" class="loader">Загрузка…</div>
        </div>

        <div class="panel">
          <div class="panel-head"><div><div class="panel-title"><i class="cico cico-mail ic"></i>Проверить обращение</div><div class="panel-sub">Введи номер вида TK-00001</div></div></div>
          <div class="field" style="margin-bottom:1rem;">
            <div style="display:flex;gap:.6rem;">
              <input class="field-input" id="ticketLookupInput" type="text" placeholder="TK-00001" style="flex:1;">
              <button class="btn btn-dark" id="ticketLookupBtn" style="flex-shrink:0;">Проверить</button>
            </div>
          </div>
          <div id="myTicketsChips" style="display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.1rem;"></div>
          <div id="ticketResult"></div>
        </div>
      </div>

      <!-- МОИ ОБРАЩЕНИЯ (для всех, статус, Активные/Закрытые) -->
      <div class="dash-section" id="section-mytickets">
        <div class="panel">
          <div class="panel-head"><div><div class="panel-title"><i class="cico cico-list ic"></i>Мои обращения</div><div class="panel-sub">Статус твоих обращений в поддержку</div></div></div>
          <div class="tabs">
            <div class="tabs-slider"></div>
            <button class="tab-btn active" data-mytab="active">Активные</button>
            <button class="tab-btn" data-mytab="closed">Закрытые</button>
          </div>
          <div id="myTicketsListBody" class="loader">Загрузка…</div>
        </div>
        <div class="panel" id="myTicketDetailPanel" style="display:none;">
          <div class="detail-back" id="myTicketDetailBack">← Назад к списку</div>
          <div id="myTicketDetailBody"></div>
        </div>
      </div>

      <!-- ЗАЯВКИ НА АДМИНИСТРАТОРА (для всех — подать заявку) -->
      <div class="dash-section" id="section-adminapply">
        <div class="panel" id="adminApplyPanel">
          <div id="adminApplyContent"></div>
        </div>
      </div>

      <!-- API-КЛЮЧИ -->
      <div class="dash-section" id="section-apikeys">
        <div class="panel" id="apiKeysListPanel">
          <div class="panel-head">
            <div><div class="panel-title"><i class="cico cico-key ic"></i>API-ключи</div><div class="panel-sub">Ключи для сторонних интеграций с твоим аккаунтом</div></div>
            <button class="btn btn-dark btn-sm" id="createKeyBtn">+ Новый ключ</button>
          </div>
          <div id="apiKeysBody" class="loader">Загрузка…</div>
        </div>
        <div class="panel" id="apiKeyDetailPanel" style="display:none;">
          <div class="detail-back" id="apiKeyDetailBack">← Назад к ключам</div>
          <div id="apiKeyDetailBody"></div>
        </div>
      </div>

      <!-- Руководство API-КЛЮЧей -->
      <div class="dash-section" id="section-apikeysdev">
        <div class="panel">
          <div class="panel-head"><div class="panel-title"><i class="cico cico-key ic"></i>Руководство по API</div></div>
          <div class="empty-box" style="padding:2.4rem 1rem 2rem;">
            <div class="emoji-ico"><i class="cico cico-key"></i></div>
            <div class="title">Руководство по API</div>
            <div class="desc" style="margin-bottom:1.5rem;">Полное руководство по API-ключам доступно на сайте по кнопке ниже.</div>
            <a class="link-cta" href="https://fernieai-developers.vercel.app/" target="_blank" rel="noopener noreferrer">
              Открыть документацию API
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>
            </a>
          </div>
        </div>
      </div>

      <!-- АДМИН -->
      <div class="dash-section" id="section-admin">
        <div class="panel">
          <div class="panel-head"><div class="panel-title"><i class="cico cico-crown ic"></i>Статистика проекта</div></div>
          <div id="adminStatsBody" class="loader">Загрузка…</div>
        </div>
        <div class="panel">
          <div class="panel-head"><div class="panel-title">Пользователи</div></div>
          <div id="adminUsersBody" class="loader">Загрузка…</div>
        </div>
      </div>

      <!-- АДМИН: ОБРАЩЕНИЯ (полноценное рассмотрение) -->
      <div class="dash-section" id="section-admintickets">
        <div class="panel" id="adminTicketsListPanel">
          <div class="panel-head"><div><div class="panel-title"><i class="cico cico-mail ic"></i>Обращения</div><div class="panel-sub">Рассмотрение обращений пользователей</div></div></div>
          <div class="tabs">
            <div class="tabs-slider"></div>
            <button class="tab-btn active" data-admtab="active">Активные</button>
            <button class="tab-btn" data-admtab="closed">Закрытые</button>
          </div>
          <div id="adminTicketsListBody" class="loader">Загрузка…</div>
        </div>
        <div class="panel" id="adminTicketDetailPanel" style="display:none;">
          <div class="detail-back" id="adminTicketDetailBack">← Назад к списку</div>
          <div id="adminTicketDetailBody"></div>
        </div>
      </div>

      <!-- АДМИН: ЗАЯВКИ НА АДМИНИСТРАТОРА (рассмотрение) -->
      <div class="dash-section" id="section-adminapplies">
        <div class="panel" id="adminAppliesListPanel">
          <div class="panel-head"><div><div class="panel-title"><i class="cico cico-doc ic"></i>Заявки на Администратора</div><div class="panel-sub">Рассмотрение заявок кандидатов</div></div></div>
          <div id="adminAppliesListBody" class="loader">Загрузка…</div>
        </div>
        <div class="panel" id="adminApplyDetailPanel" style="display:none;">
          <div class="detail-back" id="adminApplyDetailBack">← Назад к списку</div>
          <div id="adminApplyDetailBody"></div>
        </div>
      </div>

      <!-- ПРОФИЛЬ -->
      <div class="dash-section" id="section-profile">
        <div class="panel pf-hero">
          <div class="profile-banner-wrap" id="pfBannerWrap">
            <button class="profile-banner-edit" id="pfBannerEditBtn">Изменить баннер</button>
          </div>
          <div class="profile-head-row">
            <div class="profile-big-avatar-wrap">
              <div class="profile-big-avatar" id="pfBigAvatar">F</div>
              <div class="profile-avatar-edit" id="pfAvatarEditBtn" title="Изменить аватар"><i class="cico cico-pencil"></i></div>
            </div>
            <div class="profile-head-name">
              <div class="nm" id="pfHeadName">—</div>
              <div class="sub">FernieID аккаунт</div>
            </div>
          </div>
          <input type="file" accept="image/*" id="pfAvatarInput" style="display:none;">
          <input type="file" accept="image/*" id="pfBannerInput" style="display:none;">
        </div>

        <div class="panel pf-panel">
          <div class="pf-panel-head">
            <div class="pf-panel-title">Оформление</div>
            <div class="pf-panel-sub">Темы интерфейса и акцентные цвета</div>
          </div>
          <button type="button" class="appearance-launch" id="pfAppearanceBtn" aria-haspopup="dialog">
            <span class="appearance-launch-icon" aria-hidden="true"><svg class="appearance-art-icon" viewBox="0 0 32 32"><path d="M16 3.8C9.2 3.8 3.8 8.7 3.8 15c0 6.4 5.1 11.5 11.5 11.5h2.2a3 3 0 0 0 2.1-5.1 1.6 1.6 0 0 1 1.1-2.7h2.1a5.4 5.4 0 0 0 5.4-5.4C28.2 8.1 22.8 3.8 16 3.8Z"/><circle cx="10" cy="14" r="1.15"/><circle cx="13.5" cy="9.5" r="1.15"/><circle cx="19" cy="9" r="1.15"/><path d="m18 19.2 7.3-7.3a1.85 1.85 0 0 1 2.6 2.6l-7.3 7.3-3.2.7.6-3.3Z"/><path d="m18 19.2 2.6 2.6"/></svg></span>
            <span class="appearance-launch-copy"><strong>Настроить оформление</strong><span id="pfAppearanceSummary">Выберите тему и цвет акцента</span></span>
            <span class="appearance-launch-arrow" aria-hidden="true">›</span>
          </button>
        </div>

        <div class="panel pf-panel">
          <div class="pf-panel-head">
            <div class="pf-panel-title">Управление профилем</div>
            <div class="pf-panel-sub">Данные вашего аккаунта</div>
          </div>
          <div class="pf-list">
            <div class="pf-row pf-row-login">
              <div class="pf-row-label">Логин</div>
              <div class="pf-row-value"><span id="pfUsername">—</span><button class="btn btn-outline btn-sm" id="pfChangeUsernameBtn">Изменить</button></div>
            </div>
            <div class="pf-row"><div class="pf-row-label">ID аккаунта</div><div class="pf-row-value" id="pfId">—</div></div>
            <div class="pf-row"><div class="pf-row-label">Роль</div><div class="pf-row-value" id="pfRole">—</div></div>
            <div class="pf-row"><div class="pf-row-label">Telegram</div><div class="pf-row-value" id="pfTg">—</div></div>
          </div>
          <div class="pf-actions">
            <button class="btn btn-danger" id="pfLogoutBtn">Выйти из аккаунта</button>
          </div>
        </div>
      </div>

    </main>

    <!-- ===== МОБИЛЬНАЯ НИЖНЯЯ ПАНЕЛЬ: Главная / Меню / Профиль ===== -->
    <nav class="mobile-tabbar" id="mobileTabbar">
      <div class="mtab-slider" id="mtabSlider"></div>
      <button type="button" class="mtab active" id="mtabHome" data-mtab="home"><i class="cico cico-home"></i><span>Главная</span></button>
      <button type="button" class="mtab" id="mtabMenu" data-mtab="menu"><i class="cico cico-list"></i><span>Меню</span></button>
      <button type="button" class="mtab" id="mtabProfile" data-mtab="profile"><i class="cico cico-user"></i><span>Профиль</span></button>
    </nav>
  </div>
</div>

<footer class="footer-legal">
  <div class="footer-legal-inner">
    <div><strong>FernieX</strong> — Сервис авторизации и управления профилем</div>
    <div>ИНН: 381807976680 Кирилл Иннокентьевич К.</div>
    <div class="links">
      <a href="https://fernie-x.vercel.app/offer.html" target="_blank" rel="noopener noreferrer">Публичная оферта</a>
      <span class="dot">·</span>
      <a href="/terms.html">Условия использования</a>
      <span class="dot">·</span>
      <a href="/privacy.html">Политика конфиденциальности</a>
      <span class="dot">·</span>
      <a href="mailto:ferniexid@gmail.com">ferniexid@gmail.com</a>
    </div>
  </div>
</footer>

<!-- модалка для API ключей / меток обращений -->
<div class="modal-overlay" id="genericModal">
  <div class="modal-box" id="genericModalBox"></div>
</div>
<div class="toast-stack" id="toastStack" aria-live="polite" aria-atomic="false"></div>

<script>
const telegramWebApp = window.Telegram?.WebApp || null;
if(telegramWebApp){
  telegramWebApp.ready();
  if(!telegramWebApp.isExpanded) telegramWebApp.expand();
}

/* ---------- полный запрет зума страницы (пинч + двойной тап) ---------- */
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('gesturechange', e => e.preventDefault());
document.addEventListener('gestureend', e => e.preventDefault());
document.addEventListener('touchmove', e => { if(e.touches && e.touches.length > 1) e.preventDefault(); }, { passive:false });
let __lastTouchEndTs = 0;
document.addEventListener('touchend', e => {
  const now = Date.now();
  if(now - __lastTouchEndTs <= 300) e.preventDefault();
  __lastTouchEndTs = now;
}, { passive:false });

const API = 'https://ferniex-id.vercel.app';
const $ = id => document.getElementById(id);
const STORE_KEY = 'fid_session';
let pendingLoginChallenge = null;

let currentUser = null; // {id, username, role, telegramLinked, telegram_id, avatar_url, banner_url, theme}
let exchangeMarketData = null;
let exchangeTradeLimit = 10_000;
let recentTradesLoading = false;
let exchangeChartVisibleCandles = null;
let exchangeChartScrollRatio = 1;

/* ---------- цветовые темы интерфейса ---------- */
const THEME_STORE_KEY = 'fid_theme';
const ACCENT_STORE_KEY = 'fid_accent_color';
const THEME_PRESETS = {
  cream:    { label:'Кремовая', swatch:'#b64f3f', accent:'#b64f3f', bg:'#f6f5f1', pageBg:'#f6f5f1', card:'#fffefa', cardGlow:'#e7e4dc', ink:'#242320', inkContrast:'#ffffff', muted:'#65635e', field:'#f2f1ec', fieldBorder:'#e4e2db', line:'#e8e6e0', blobPink:'#b64f3f', blobSage:'#7a8a74' },
  noir:     { label:'Чёрная', swatch:'#141516', accent:'#a34739', bg:'#141516', pageBg:'#141516', card:'#1c1d1e', cardGlow:'#242526', ink:'#f1f0eb', inkContrast:'#171819', muted:'#aaa9a2', field:'#242526', fieldBorder:'#353637', line:'#303132', blobPink:'#a34739', blobSage:'#8b9b84' },
  stone:    { label:'Серая', swatch:'#566b75', accent:'#566b75', bg:'#f1f3f3', pageBg:'#f1f3f3', card:'#ffffff', cardGlow:'#e1e5e5', ink:'#202526', inkContrast:'#ffffff', muted:'#626a6b', field:'#e9eded', fieldBorder:'#d9dfdf', line:'#e0e5e5', blobPink:'#566b75', blobSage:'#778b7f' },
  sage:     { label:'Зелёная', swatch:'#58734f', accent:'#58734f', bg:'#f2f4ef', pageBg:'#f2f4ef', card:'#fffefa', cardGlow:'#e2e8dc', ink:'#222720', inkContrast:'#ffffff', muted:'#626b5d', field:'#e9ede5', fieldBorder:'#dce3d6', line:'#e2e7dd', blobPink:'#58734f', blobSage:'#849678' },
  midnight: { label:'Полночь', swatch:'#171b2a', accent:'#7788e8', bg:'#11131c', pageBg:'#11131c', card:'#191c29', cardGlow:'#24283a', ink:'#f0f1fa', inkContrast:'#11131c', muted:'#a3a8bb', field:'#202333', fieldBorder:'#32364b', line:'#2b2f42', blobPink:'#7788e8', blobSage:'#70b6a0' },
  graphite: { label:'Графит', swatch:'#242629', accent:'#d28d65', bg:'#191a1c', pageBg:'#191a1c', card:'#222427', cardGlow:'#2d3034', ink:'#f1f0ed', inkContrast:'#171819', muted:'#aaa9a5', field:'#2a2c30', fieldBorder:'#3a3d42', line:'#34373b', blobPink:'#d28d65', blobSage:'#8ea18d' },
  forest:   { label:'Лесная', swatch:'#17251f', accent:'#73b28a', bg:'#111a16', pageBg:'#111a16', card:'#19241e', cardGlow:'#24332b', ink:'#eff5ef', inkContrast:'#101713', muted:'#a0b0a5', field:'#202d25', fieldBorder:'#34483b', line:'#2d3d33', blobPink:'#73b28a', blobSage:'#90b379' },
  plum:     { label:'Сливовая', swatch:'#251b2c', accent:'#bd83d6', bg:'#18131d', pageBg:'#18131d', card:'#231b29', cardGlow:'#30243a', ink:'#f4edf6', inkContrast:'#17111b', muted:'#b2a4b8', field:'#2c2232', fieldBorder:'#403246', line:'#382c3e', blobPink:'#bd83d6', blobSage:'#83b9a5' },
  burgundy: { label:'Бордовая', swatch:'#2b191c', accent:'#e17c82', bg:'#1b1215', pageBg:'#1b1215', card:'#27191d', cardGlow:'#382126', ink:'#f7edef', inkContrast:'#1a1013', muted:'#b7a3a7', field:'#302126', fieldBorder:'#493036', line:'#3e292f', blobPink:'#e17c82', blobSage:'#8fb39a' },
  ocean:    { label:'Океан', swatch:'#14232c', accent:'#58b6d2', bg:'#101a20', pageBg:'#101a20', card:'#17242c', cardGlow:'#21343e', ink:'#edf5f7', inkContrast:'#10171b', muted:'#9eb1b9', field:'#1e2d36', fieldBorder:'#30434d', line:'#2a3a43', blobPink:'#58b6d2', blobSage:'#75b99e' },
  winterlight:{ label:'Зимняя светлая', swatch:'#dcecf7', accent:'#3f7fc0', bg:'#e6f1f9', pageBg:'#e6f1f9', card:'#fbfdff', cardGlow:'#d3e4f2', ink:'#1d2b3a', inkContrast:'#ffffff', muted:'#5b6f84', field:'#eaf2f8', fieldBorder:'#cfdfec', line:'#d6e3ee', blobPink:'#3f7fc0', blobSage:'#7fb2c9' },
  winterdark: { label:'Зимняя тёмная', swatch:'#0f1a2e', accent:'#7cb8f0', bg:'#0b1424', pageBg:'#0b1424', card:'#132038', cardGlow:'#1d3050', ink:'#eaf3fc', inkContrast:'#0b1424', muted:'#9fb3c9', field:'#1a2a45', fieldBorder:'#2b4166', line:'#243756', blobPink:'#7cb8f0', blobSage:'#5aa0b8' },
};
const ACCENT_SWATCHES = ['#b64f3f','#e27658','#d18b3e','#b59a43','#5b9870','#439a9b','#6285d6','#9874cf','#c76b9a'];
function isValidAccent(value){ return /^#[\da-f]{6}$/i.test(String(value || '')); }
function getAccentContrast(hex){
  const channels = hex.slice(1).match(/.{2}/g).map(channel => parseInt(channel, 16) / 255);
  const luminance = channels.map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4).reduce((sum, value, index) => sum + value * [0.2126,0.7152,0.0722][index], 0);
  const whiteContrast = 1.05 / (luminance + .05);
  const darkContrast = (luminance + .05) / .05;
  return whiteContrast >= darkContrast ? '#ffffff' : '#171819';
}
function getCurrentAccent(key = document.documentElement.dataset.theme || 'cream'){
  const saved = localStorage.getItem(ACCENT_STORE_KEY);
  return isValidAccent(saved) ? saved : (THEME_PRESETS[key] || THEME_PRESETS.cream).accent;
}

/* ---------- фон зимних тем ---------- */
function ensureWinterDecor(key){
  if(key !== 'winterlight' && key !== 'winterdark') return;
  if(document.querySelector('.winter-decor')) return;
  let seed = 23, uid = 0;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const f = n => Math.round(n*10)/10;
  const pt = p => f(p[0]) + ' ' + f(p[1]);

  let stars = '';
  for(let i=0;i<90;i++) stars += `<circle cx="${f(rnd()*1600)}" cy="${f(rnd()*520)}" r="${f(.6+rnd()*1.6)}" fill="#fff" opacity="${f(.3+rnd()*.65)}"/>`;
  let flakes = '';
  [[170,150,44],[430,300,28],[1390,330,36],[900,100,24],[1510,110,30],[640,200,20],[40,400,26]].forEach(([x,y,r]) => {
    flakes += `<use href="#wd-flake" x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" opacity=".5"/>`;
  });

  /* ---- горы: хребет методом срединного смещения ---- */
  const ridge = (base, amp, peaks) => {
    let ys = [];
    for(let i=0;i<=peaks;i++) ys.push(i%2 ? base - amp*(.3+.7*rnd()) : base + amp*(.05+.2*rnd()));
    let disp = amp*.24;
    for(let it=0; it<5; it++){
      const ny = [];
      for(let i=0;i<ys.length-1;i++){ ny.push(ys[i]); ny.push((ys[i]+ys[i+1])/2 + (rnd()-.5)*2*disp); }
      ny.push(ys[ys.length-1]); ys = ny; disp *= .52;
    }
    return ys.map((y,i) => [i*1600/(ys.length-1), y]);
  };
  const mountain = (pts, varName, line, shadeOp) => {
    const id = 'wdc' + (++uid);
    const top = pts.map(pt).join('L');
    const poly = 'M0 900L' + top + 'L1600 900Z';
    let bot = pts.map(([x,y]) => { const d = line - y; return d > 0 ? y + d*(.5+.4*rnd()) + 3 : y; });
    bot = bot.map((v,i) => (i>0 && i<bot.length-1) ? (bot[i-1]+v+bot[i+1])/3 : v);
    const snow = 'M' + top + 'L' + pts.map((p,i) => [p[0], bot[i]]).reverse().map(pt).join('L') + 'Z';
    let shade = '';
    for(let i=4;i<pts.length-4;i++){
      const y = pts[i][1];
      if(y > line + 90) continue;
      let isPeak = true;
      for(let j=-5;j<=5;j++){ if(pts[i+j] && pts[i+j][1] < y){ isPeak = false; break; } }
      if(!isPeak) continue;
      let v = i; while(v > 0 && pts[v-1][1] >= pts[v][1]) v--;
      if(i - v < 3) continue;
      const px = pts[i][0], py = y, vx = pts[v][0], vy = pts[v][1];
      let jag = '';
      for(let k=1;k<=4;k++){ const t = k/5; jag += `L${f(px+(vx-px)*t+(rnd()-.5)*14)} ${f(py+(vy+34-py)*t+(rnd()-.5)*10)}`; }
      shade += `<path d="M${pts.slice(v,i+1).map(pt).join('L')}${jag}L${f(vx)} ${f(vy+34)}Z"/>`;
    }
    return `<clipPath id="${id}"><path d="${poly}"/></clipPath><path d="${poly}" style="fill:var(${varName})"/>` +
      `<g clip-path="url(#${id})"><path d="${snow}" style="fill:var(--wd-cap)" opacity=".92"/><g style="fill:var(--wd-shade)" opacity="${shadeOp}">${shade}</g></g>`;
  };
  const m1 = mountain(ridge(520, 300, 8), '--wd-m1', 400, .16);
  const m2 = mountain(ridge(610, 240, 8), '--wd-m2', 480, .2);
  const m3 = mountain(ridge(700, 150, 10), '--wd-m3', 610, .24);

  /* ---- ели: ярусы провисающих лап, снег на ветках, свет справа ---- */
  const H = 230;
  const makeTree = (idx) => {
    const n = 9 + Math.floor(rnd()*5), maxW = 44 + rnd()*14, T = H/(n+.6);
    const half = (sgn) => {
      let d = `M${f(-sgn*.6)} 0`, snow = '', pw = 0, py = 0;
      for(let k=1;k<=n;k++){
        const tf = k/n;
        const wt = maxW*(.12+.88*Math.pow(tf,.85))*(.88+.24*rnd());
        const yt = 10 + (H-34)*Math.pow(tf,.95) + (rnd()-.5)*T*.2;
        const nx = k === 1 ? wt*.3 : pw*(.45+.15*rnd());
        const ny = yt - T*(.7+.25*rnd());
        if(k > 1) d += `Q${f(sgn*pw*.86)} ${f(py+T*.4)} ${f(sgn*nx)} ${f(ny)}`; else d += `L${f(sgn*nx)} ${f(ny)}`;
        const cx = nx + (wt-nx)*.5, cy = ny + (yt-ny)*.2;
        d += `Q${f(sgn*cx)} ${f(cy)} ${f(sgn*wt)} ${f(yt)}`;
        const th = T*.3, lp = u => [sgn*(wt+(nx-wt)*u), yt+(ny-yt)*u];
        const A = lp(.2), B = lp(.45), C = lp(.72);
        snow += `M${f(sgn*nx)} ${f(ny)}Q${f(sgn*cx)} ${f(cy)} ${f(sgn*wt)} ${f(yt)}L${pt([A[0],A[1]+th*.45])}L${pt([B[0],B[1]+th*.95])}L${pt([C[0],C[1]+th*.75])}L${pt([sgn*nx,ny+th*.3])}Z`;
        pw = wt; py = yt;
      }
      d += `Q${f(sgn*pw*.6)} ${f(py+T*.5)} ${f(-sgn*.6)} ${H}Z`;
      return {d, snow};
    };
    const L = half(-1), R = half(1);
    return `<symbol id="wd-t${idx}" viewBox="-64 -4 128 254"><rect x="-3.5" y="${H-10}" width="7" height="22" fill="#3d2f27"/>`+
      `<path d="${L.d}" fill="url(#wdTL)"/><path d="${R.d}" fill="url(#wdTR)"/>`+
      `<path d="${L.snow}" style="fill:var(--wd-snow-s)" stroke-linejoin="round"/><path d="${R.snow}" style="fill:var(--wd-snow)" stroke-linejoin="round"/></symbol>`;
  };
  const trees = [0,1,2,3].map(makeTree).join('');
  const tr = (v, cx, base, h, o, flip) => {
    const w = h*.504, u = `<use href="#wd-t${v}" x="${f(cx-w/2)}" y="${f(base-h)}" width="${f(w)}" height="${f(h)}"${o && o < 1 ? ` opacity="${o}"` : ''}/>`;
    return flip ? `<g transform="translate(${f(2*cx)} 0) scale(-1 1)">${u}</g>` : u;
  };
  let far = '';
  for(let x=-20;x<1640;x+=12+rnd()*20) far += tr(Math.floor(rnd()*4), x, 708+rnd()*28, 34+rnd()*36, .8, rnd()<.5);
  const mid = [
    [330,792,140],[392,800,104],[268,800,96],[450,806,80],[210,810,70],
    [1190,792,150],[1130,802,108],[1250,800,100],[1310,808,78],[1070,810,66],
    [770,792,70],[818,798,54],[1000,796,60]
  ].map((t,i) => tr(i%4, t[0], t[1], t[2], 1, i%3===0)).join('');
  const front = [
    [40,905,440,0],[160,890,320,1],[-40,915,380,0],[262,880,210,1],[340,872,130,0],
    [1560,905,450,1],[1440,890,330,0],[1650,915,390,1],[1340,880,220,0],[1262,872,140,1]
  ].map((t,i) => tr((i+1)%4, t[0], t[1], t[2], 1, !!t[3])).join('');
  let drifts = '';
  for(let i=0;i<9;i++) drifts += `<ellipse cx="${f(60+rnd()*1480)}" cy="${f(815+rnd()*70)}" rx="${f(60+rnd()*140)}" ry="${f(5+rnd()*9)}" style="fill:var(--wd-hl)" opacity="${f(.12+rnd()*.18)}"/>`;

  const arm = '<g id="wd-arm"><path d="M0 0V-44M0 -18L-9 -28M0 -18L9 -28M0 -30L-7 -38M0 -30L7 -38"/></g>';
  const svg = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="wdSkyL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cdea"/><stop offset=".55" stop-color="#dcecf8"/><stop offset="1" stop-color="#f6fbff"/></linearGradient>
      <linearGradient id="wdSkyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a18"/><stop offset=".55" stop-color="#0e1f3f"/><stop offset="1" stop-color="#1b3a63"/></linearGradient>
      <radialGradient id="wdSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8dd" stop-opacity=".95"/><stop offset=".35" stop-color="#fff3c8" stop-opacity=".4"/><stop offset="1" stop-color="#fff3c8" stop-opacity="0"/></radialGradient>
      <radialGradient id="wdMoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#dfeaff" stop-opacity=".55"/><stop offset=".4" stop-color="#9ec0ff" stop-opacity=".18"/><stop offset="1" stop-color="#9ec0ff" stop-opacity="0"/></radialGradient>
      <linearGradient id="wdAur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3ddc97" stop-opacity="0"/><stop offset=".25" stop-color="#3ddc97" stop-opacity=".7"/><stop offset=".6" stop-color="#2ea6c9" stop-opacity=".6"/><stop offset=".85" stop-color="#8a6cf0" stop-opacity=".5"/><stop offset="1" stop-color="#8a6cf0" stop-opacity="0"/></linearGradient>
      <linearGradient id="wdMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--wd-mist)" stop-opacity="0"/><stop offset=".5" style="stop-color:var(--wd-mist)" stop-opacity=".55"/><stop offset="1" style="stop-color:var(--wd-mist)" stop-opacity="0"/></linearGradient>
      <linearGradient id="wdTL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--wd-tree-d)"/><stop offset="1" style="stop-color:var(--wd-tree-m)"/></linearGradient>
      <linearGradient id="wdTR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--wd-tree-m)"/><stop offset="1" style="stop-color:var(--wd-tree-l)"/></linearGradient>
      <filter id="wdBlur" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="26"/></filter>
      ${trees}
      <symbol id="wd-flake" viewBox="-50 -50 100 100"><g fill="none" style="stroke:var(--wd-flake)" stroke-width="3" stroke-linecap="round">${arm}<use href="#wd-arm" transform="rotate(60)"/><use href="#wd-arm" transform="rotate(120)"/><use href="#wd-arm" transform="rotate(180)"/><use href="#wd-arm" transform="rotate(240)"/><use href="#wd-arm" transform="rotate(300)"/></g></symbol>
    </defs>
    <g class="wd-light">
      <rect width="1600" height="900" fill="url(#wdSkyL)"/>
      <circle cx="1250" cy="170" r="230" fill="url(#wdSun)"/>
      <circle cx="1250" cy="170" r="34" fill="#fffbe9"/>
    </g>
    <g class="wd-dark">
      <rect width="1600" height="900" fill="url(#wdSkyD)"/>
      ${stars}
      <g filter="url(#wdBlur)" opacity=".6"><path d="M-60 250C260 90 560 330 880 170S1400 110 1700 230L1700 330C1400 230 1100 340 850 280S300 240 -60 370Z" fill="url(#wdAur)"/></g>
      <circle cx="1240" cy="170" r="190" fill="url(#wdMoon)"/>
      <circle cx="1240" cy="170" r="44" fill="#f1f5ff"/>
      <circle cx="1226" cy="160" r="9" fill="#d5def5" opacity=".7"/><circle cx="1255" cy="184" r="6" fill="#d5def5" opacity=".6"/>
    </g>
    ${flakes}
    ${m1}
    <rect x="0" y="470" width="1600" height="190" fill="url(#wdMist)"/>
    ${m2}
    <rect x="0" y="560" width="1600" height="170" fill="url(#wdMist)"/>
    ${m3}
    <path d="M0 720Q300 640 600 700T1200 690T1600 700V900H0Z" style="fill:var(--wd-h1)"/>
    ${far}
    <rect x="0" y="660" width="1600" height="140" fill="url(#wdMist)" opacity=".7"/>
    <path d="M0 800Q250 740 520 790T1100 780T1600 770V900H0Z" style="fill:var(--wd-h2)"/>
    <path d="M0 800Q250 740 520 790T1100 780T1600 770" fill="none" style="stroke:var(--wd-hl)" stroke-width="2.5" opacity=".8"/>
    ${drifts}
    ${mid}
    ${front}
  </svg>`;
  const el = document.createElement('div');
  el.className = 'winter-decor'; el.setAttribute('aria-hidden','true'); el.innerHTML = svg;
  document.body.insertBefore(el, document.body.firstChild);
}
function applyTheme(key){
  const t = THEME_PRESETS[key] || THEME_PRESETS.cream;
  const activeKey = THEME_PRESETS[key] ? key : 'cream';
  const accent = getCurrentAccent(activeKey);
  const r = document.documentElement.style;
  document.documentElement.dataset.theme = activeKey;
  ensureWinterDecor(activeKey);
  r.setProperty('--bg', t.bg);
  r.setProperty('--page-bg', t.pageBg);
  r.setProperty('--card-bg', t.card);
  r.setProperty('--card', t.card);
  r.setProperty('--card-glow-color', t.cardGlow);
  r.setProperty('--ink', t.ink);
  r.setProperty('--ink-contrast', t.inkContrast || '#ffffff');
  r.setProperty('--accent', accent);
  r.setProperty('--accent-contrast', getAccentContrast(accent));
  r.setProperty('--muted', t.muted);
  r.setProperty('--field', t.field);
  r.setProperty('--field-border', t.fieldBorder);
  r.setProperty('--line', t.line);
  r.setProperty('--blob-pink', accent);
  r.setProperty('--blob-sage', t.blobSage);
  document.querySelectorAll('.theme-option').forEach(sw => {
    const on = sw.dataset.theme === activeKey;
    sw.classList.toggle('active', on);
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  updateAppearanceSummary(activeKey, accent);
}
async function setProfileTheme(key){
  if(!THEME_PRESETS[key]) return;
  applyTheme(key);
  localStorage.setItem(THEME_STORE_KEY, key);
  renderAppearanceThemes();
  renderAccentControls();
  if(!currentUser) return;
  currentUser.theme = key;
  try{
    await fetch(`${API}/api/profile/theme`, {
      method:'PATCH', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ userId: currentUser.id, theme: key })
    });
  } catch(e){}
}
function setAccentColor(color){
  if(color){
    if(!isValidAccent(color)) return;
    localStorage.setItem(ACCENT_STORE_KEY, color.toLowerCase());
  } else localStorage.removeItem(ACCENT_STORE_KEY);
  applyTheme(document.documentElement.dataset.theme || 'cream');
  syncAppearanceAccentControls();
}
function updateAppearanceSummary(themeKey, accent){
  const summary = $('pfAppearanceSummary');
  if(summary) summary.textContent = `${(THEME_PRESETS[themeKey] || THEME_PRESETS.cream).label} · ${accent.toUpperCase()}`;
}
// применяем сохранённую тему сразу, ещё до входа, чтобы не было "мигания"
applyTheme(localStorage.getItem(THEME_STORE_KEY) || 'cream');

/* ---------- icon helper ---------- */
function icon(name, cls){
  return `<i class="cico cico-${name}${cls ? ' '+cls : ''}"></i>`;
}

/* ---------- helpers ---------- */
let gameModalCloseTimer = null;
function toggleVis(inputId, button){
  const inp = $(inputId);
  if(!inp || !button) return;
  const visible = inp.type === 'password';
  inp.setAttribute('type', visible ? 'text' : 'password');
  button.setAttribute('aria-pressed', String(visible));
  button.setAttribute('aria-label', visible ? 'Скрыть пароль' : 'Показать пароль');
  const svg = button.querySelector('svg');
  if(svg) svg.innerHTML = visible
    ? '<path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5.5 0 9 7 9 7a15.7 15.7 0 0 1-3.1 3.9M6.2 6.2C3.9 7.7 2 12 2 12s3.5 7 10 7a10.7 10.7 0 0 0 3-.4"/>'
    : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
}
function setBtnLoading(btn, loading, defaultText){
  btn.disabled = loading;
  btn.textContent = loading ? 'Подождите…' : defaultText;
}
function showSection(name){
  $('section-login').classList.toggle('active', name==='login');
  $('section-register').classList.toggle('active', name==='register');
  $('section-login-2fa').classList.toggle('active', name==='login-2fa');
  $('section-autologin').classList.toggle('active', name==='autologin');
  $('loginMsg').textContent=''; $('regMsg').textContent='';
}
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function closeModal(){
  const modal = $('genericModal');
  if(modal.classList.contains('api-key-tester-active')) apiKeyTesterState = null;
  modal.classList.remove('api-log-detail-active','api-key-tester-active','appearance-modal-active');
  if(modal.classList.contains('game-details-active')){
    if(modal.classList.contains('game-details-closing')) return;
    modal.classList.add('game-details-closing');
    gameModalCloseTimer = setTimeout(() => {
      modal.classList.remove('active','game-details-active','game-details-closing');
      $('genericModalBox').innerHTML = '';
      gameModalCloseTimer = null;
    }, 180);
    return;
  }
  modal.classList.remove('active','confirm-active','author-active','game-details-active','game-details-closing','appearance-modal-active');
  $('genericModalBox').innerHTML = '';
}
function openModal(html){
  clearTimeout(gameModalCloseTimer);
  gameModalCloseTimer = null;
  const modal = $('genericModal');
  modal.classList.remove('confirm-active','author-active','game-details-active','game-details-closing','api-log-detail-active','appearance-modal-active');
  $('genericModalBox').innerHTML = html;
  modal.classList.add('active');
}
$('genericModal').addEventListener('click', e => { if(e.target === $('genericModal')) closeModal(); });
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && ($('genericModal').classList.contains('game-details-active') || $('genericModal').classList.contains('api-key-tester-active') || $('genericModal').classList.contains('appearance-modal-active'))) closeModal();
});

function confirmModal(message, opts){
  opts = opts || {};
  return new Promise(resolve => {
    openModal(`
      <div class="confirm-ico">${icon(opts.danger ? 'warn' : opts.icon || 'warn')}</div>
      <div class="modal-title" style="text-align:center;">${escapeHtml(opts.title || 'Подтвердите действие')}</div>
      <div class="confirm-desc">${escapeHtml(message)}</div>
      <div class="modal-actions">
        <button class="btn btn-outline" id="confirmNoBtn">${escapeHtml(opts.cancelLabel || 'Отмена')}</button>
        <button class="btn ${opts.danger ? 'btn-danger-solid' : 'btn-dark'}" id="confirmYesBtn">${escapeHtml(opts.okLabel || 'Да')}</button>
      </div>`);
    $('genericModal').classList.add('confirm-active');
    const cleanup = (result) => { closeModal(); resolve(result); };
    $('confirmNoBtn').onclick = () => cleanup(false);
    $('confirmYesBtn').onclick = () => cleanup(true);
  });
}

/* ---------- auth: login / register ---------- */
$('go-register').onclick = () => showSection('register');
$('go-login').onclick = () => showSection('login');

$('loginSubmit').onclick = async () => {
  const username = $('loginUsername').value.trim();
  const password = $('loginPassword').value;
  const msg = $('loginMsg');
  msg.textContent = '';
  if(!username || !password){ msg.textContent = 'Введите логин и пароль'; return; }

  setBtnLoading($('loginSubmit'), true, 'Войти в аккаунт ');
  try{
    const res = await fetch(`${API}/api/login`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if(data.success && data.require2fa && data.challengeId){
      pendingLoginChallenge = { challengeId:data.challengeId, username };
      $('login2faHint').textContent = `Код отправлен в Telegram ${data.telegramHint || ''}. Он действует 5 минут.`;
      clearLoginOtp();
      showSection('login-2fa');
      $('login2faDigit0').focus();
    } else if(data.success && data.userId && data.sessionToken){
      await finishLogin(data, username);
    } else {
      msg.style.color = 'var(--red)';
      msg.textContent = data.error || 'Не удалось подтвердить вход';
    }
  } catch(e){
    msg.style.color = 'var(--red)';
    msg.textContent = 'Ошибка соединения с сервером';
  } finally {
    setBtnLoading($('loginSubmit'), false, 'Войти в аккаунт ');
  }
};

function readLoginOtp(){
  return $('login2faDigit0').value;
}

function clearLoginOtp(){
  $('login2faDigit0').value = '';
}

const loginOtpInput = $('login2faDigit0');
loginOtpInput.addEventListener('input', () => {
  loginOtpInput.value = loginOtpInput.value.replace(/\D/g, '').slice(0, 8);
});
loginOtpInput.addEventListener('keydown', event => {
  if(event.key === 'Enter') $('login2faSubmit').click();
});

$('login2faSubmit').onclick = async () => {
  const msg = $('login2faMsg');
  const code = readLoginOtp();
  msg.textContent = '';
  if(!pendingLoginChallenge){ showSection('login'); return; }
  if(!/^\d{8}$/.test(code)){ msg.textContent = 'Введи 8 цифр из сообщения FernieXBot'; return; }
  const button = $('login2faSubmit');
  setBtnLoading(button, true, 'Подтвердить вход ');
  try{
    const res = await fetch(`${API}/api/login/verify-2fa`, {
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({challengeId:pendingLoginChallenge.challengeId,code})
    });
    const data = await res.json();
    if(!res.ok || !data.success || !data.sessionToken) throw new Error(data.error || 'Не удалось подтвердить вход');
    await finishLogin(data, data.username || pendingLoginChallenge.username);
    pendingLoginChallenge = null;
  } catch(error){
    msg.textContent = error.message || 'Ошибка соединения';
  } finally {
    setBtnLoading(button, false, 'Подтвердить вход ');
  }
};
$('login2faBack').addEventListener('click', () => { pendingLoginChallenge = null; showSection('login'); });

async function finishLogin(data, username){
  localStorage.setItem(STORE_KEY, JSON.stringify({ userId:data.userId, username, sessionToken:data.sessionToken }));
  await bootDashboard();
}
$('loginPassword').addEventListener('keydown', e => { if(e.key==='Enter') $('loginSubmit').click(); });
$('loginUsername').addEventListener('keydown', e => { if(e.key==='Enter') $('loginPassword').focus(); });

$('regSubmit').onclick = async () => {
  const username = $('regUsername').value.trim();
  const password = $('regPassword').value;
  const password2 = $('regPassword2').value;
  const msg = $('regMsg');
  msg.style.color = 'var(--red)'; msg.textContent = '';

  if(!username || !password || !password2){ msg.textContent = 'Заполните все поля'; return; }
  if(password !== password2){ msg.textContent = 'Пароли не совпадают'; return; }
  if(password.length < 6){ msg.textContent = 'Пароль должен быть не короче 6 символов'; return; }

  setBtnLoading($('regSubmit'), true, 'Создать аккаунт ');
  try{
    const res = await fetch(`${API}/api/register`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if(data.success){
      msg.style.color = 'var(--green)';
      msg.textContent = 'Аккаунт создан, входим…';
      const loginRes = await fetch(`${API}/api/login`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ username, password })
      });
      const loginData = await loginRes.json();
      if(loginData.success && loginData.require2fa && loginData.challengeId){
        pendingLoginChallenge = { challengeId:loginData.challengeId, username };
        $('login2faHint').textContent = `Код отправлен в Telegram ${loginData.telegramHint || ''}. Он действует 5 минут.`;
        clearLoginOtp();
        showSection('login-2fa');
        $('login2faDigit0').focus();
      } else if(loginData.success && loginData.userId && loginData.sessionToken){
        await finishLogin(loginData, username);
      } else {
        showSection('login'); $('loginUsername').value = username;
      }
    } else {
      msg.style.color = 'var(--red)';
      msg.textContent = data.error || 'Ошибка регистрации';
    }
  } catch(e){
    msg.style.color = 'var(--red)';
    msg.textContent = 'Ошибка соединения с сервером';
  } finally {
    setBtnLoading($('regSubmit'), false, 'Создать аккаунт ');
  }
};
$('regPassword2').addEventListener('keydown', e => { if(e.key==='Enter') $('regSubmit').click(); });

/* ---------- logout ---------- */
function logout(){
  localStorage.removeItem(STORE_KEY);
  currentUser = null;
  $('dash-page').classList.remove('active');
  $('auth-page').classList.add('active');
  showSection('login');
}
$('pfLogoutBtn').onclick = logout;

/* ---------- смена ника ---------- */
$('pfChangeUsernameBtn').onclick = () => {
  openModal(`
    <div class="modal-title">Сменить никнейм</div>
    <div class="field" style="margin-bottom:0;">
      <label class="field-label" for="newUsernameInput">Новый логин</label>
      <input class="field-input" id="newUsernameInput" placeholder="Новый логин" maxlength="20" value="${escapeHtml(currentUser.username)}" autocomplete="off">
    </div>
    <div class="form-msg" id="newUsernameMsg"></div>
    <div class="modal-actions">
      <button class="btn btn-outline" onclick="closeModal()">Отмена</button>
      <button class="btn btn-dark" id="newUsernameSubmit">Сохранить</button>
    </div>
  `);
  $('newUsernameInput').focus();
  $('newUsernameInput').select();
  const submit = async () => {
    const newUsername = $('newUsernameInput').value.trim();
    const msg = $('newUsernameMsg');
    msg.style.color = 'var(--red)'; msg.textContent = '';
    if(!newUsername){ msg.textContent = 'Введите логин'; return; }
    if(newUsername === currentUser.username){ closeModal(); return; }
    if(!/^(?=.{3,20}$)[\p{L}\p{N}_]+$/u.test(newUsername)){
      msg.textContent = 'От 3 до 20 символов: буквы, цифры, подчёркивание';
      return;
    }
    const btn = $('newUsernameSubmit');
    setBtnLoading(btn, true, 'Сохранить');
    try{
      const res = await fetch(`${API}/api/profile/username`, {
        method:'PATCH', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ userId: currentUser.id, newUsername })
      });
      const data = await res.json();
      if(data.success){
        currentUser.username = data.username || newUsername;
        const session = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
        localStorage.setItem(STORE_KEY, JSON.stringify({ ...session, userId:currentUser.id, username:currentUser.username }));
        renderProfile();
        closeModal();
      } else {
        msg.textContent = data.error || 'Не удалось сменить никнейм';
      }
    } catch(e){
      msg.textContent = 'Ошибка соединения с сервером';
    } finally {
      setBtnLoading(btn, false, 'Сохранить');
    }
  };
  $('newUsernameSubmit').onclick = submit;
  $('newUsernameInput').addEventListener('keydown', e => { if(e.key === 'Enter') submit(); });
};

/* ---------- dashboard nav ---------- */
document.querySelectorAll('.nav-block[data-section]').forEach(el=>{
  el.addEventListener('click', ()=> switchSection(el.dataset.section));
});
document.querySelectorAll('[data-goto]').forEach(el=>{
  el.addEventListener('click', ()=> switchSection(el.dataset.goto));
});
$('profileCardBtn').onclick = () => switchSection('profile');
$('recapStartBtn').addEventListener('click', startYearlyRecap);
$('recapLinkBtn').addEventListener('click', () => switchSection('security'));
$('recapPrevBtn').addEventListener('click', () => renderRecapSlide(yearlyRecapIndex - 1));
$('recapNextBtn').addEventListener('click', () => renderRecapSlide(yearlyRecapIndex + 1));
document.addEventListener('keydown', event => {
  if(activeNavSection !== 'recap' || $('recapViewer').hidden || event.altKey || event.ctrlKey || event.metaKey) return;
  if(event.key === 'ArrowLeft') renderRecapSlide(yearlyRecapIndex - 1);
  if(event.key === 'ArrowRight') renderRecapSlide(yearlyRecapIndex + 1);
});
$('overviewSubscriptionCard').addEventListener('click', () => switchSection('subscription'));
$('overviewSubscriptionCard').addEventListener('keydown', event => {
  if(event.key === 'Enter' || event.key === ' '){
    event.preventDefault();
    switchSection('subscription');
  }
});

let activeNavSection = null;
let hoveredNavSection = null;

/* ---------- плавный "слайдер" фона для .tabs (Активные/Закрытые) ---------- */
function positionTabSlider(tabsEl){
  if(!tabsEl) return;
  const slider = tabsEl.querySelector('.tabs-slider');
  const active = tabsEl.querySelector('.tab-btn.active');
  if(!slider || !active) return;
  const tabsRect = tabsEl.getBoundingClientRect();
  const btnRect = active.getBoundingClientRect();
  if(!btnRect.width) return; // секция ещё скрыта — размеры нулевые, попробуем позже
  slider.style.width = btnRect.width + 'px';
  slider.style.transform = `translateX(${btnRect.left - tabsRect.left - 4}px)`;
}
document.querySelectorAll('.tabs').forEach(tabsEl => {
  tabsEl.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => requestAnimationFrame(() => positionTabSlider(tabsEl)));
  });
  window.addEventListener('resize', () => positionTabSlider(tabsEl));
});

/* ---------- переключатель ИГРОВАЯ СТАТИСТИКА: Основная статистика / Сторонние игры ---------- */
document.querySelectorAll('#section-gamestats .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#section-gamestats .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('#section-gamestats .gstab-panel').forEach(p => p.classList.toggle('active', p.dataset.gstabPanel === btn.dataset.gstab));
    if(btn.dataset.gstab === 'thirdparty') loadThirdParty();
  });
});
$('openThirdPartyGames').addEventListener('click', () => document.querySelector('#section-gamestats .tab-btn[data-gstab="thirdparty"]')?.click());

/* ---------- переключатель UDG: Биржа / Рынок / Моё ---------- */
document.querySelectorAll('#section-udg .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#section-udg .tab-btn').forEach(tab => {
      const active = tab === btn;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('#section-udg .udgtab-panel').forEach(panel => {
      const active = panel.dataset.udgtabPanel === btn.dataset.udgtab;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    if(btn.dataset.udgtab === 'my') loadUdgBalance();
    if(btn.dataset.udgtab === 'exchange') loadExchangeMarket();
    if(btn.dataset.udgtab === 'market') loadUdgMarket();
    if(btn.dataset.udgtab === 'my') loadUdgInventory();
    requestAnimationFrame(() => positionTabSlider(btn.closest('.tabs')));
  });
});

document.querySelectorAll('#section-udg [data-udg-my-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#section-udg [data-udg-my-tab]').forEach(tab => {
      const active = tab === btn;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('#section-udg [data-udg-my-panel]').forEach(panel => {
      const active = panel.dataset.udgMyPanel === btn.dataset.udgMyTab;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    if(btn.dataset.udgMyTab === 'transactions') loadUdgTransactions();
  });
});
$('udgTransactionsRefresh').addEventListener('click', () => loadUdgTransactions(true));
$('udgMarketRefresh').addEventListener('click', () => loadUdgMarket(true));

/* ---------- переключатель СОЦИАЛИЗАЦИЯ: Главная / Общение / Мой профиль ---------- */
document.querySelectorAll('#section-social .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#section-social .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('#section-social .soctab-panel').forEach(p => p.classList.toggle('active', p.dataset.soctabPanel === btn.dataset.soctab));
    if(btn.dataset.soctab === 'myprofile' && !loaded.myprofile){ loaded.myprofile = true; loadMyProfileTab(); }
    if(btn.dataset.soctab === 'chat'){
      stopSocialChatPolling();
      showSocialChatList();
      loadSocialChats();
    } else {
      stopSocialChatPolling();
      stopSocialChatPresence();
    }
  });
});

let activeSocialChat = null;
let socialChatPolling = null;
const animatedSocialGiftMessages = new Set();
let socialChatLoading = false;
let socialChatPresencePolling = null;
let socialChatPresenceStopPromise = Promise.resolve();
let socialChatTypingTimer = null;
let socialChatIsTyping = false;
let socialChatSearchTimer = null;
let socialChatSearchSequence = 0;
let socialChatAttachments = [];
let socialChatReplyTo = null;
let socialChatLongPressTimer = null;

function socialChatHeaders(){
  let session = {};
  try{ session = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch{}
  return session.sessionToken ? { Authorization:`Bearer ${session.sessionToken}` } : {};
}

async function socialChatRequest(path, options = {}){
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers:{ ...socialChatHeaders(), ...(options.body ? { 'Content-Type':'application/json' } : {}), ...(options.headers || {}) }
  });
  const data = await response.json();
  if(!response.ok || !data.success) throw new Error(data.error || 'Ошибка чата');
  return data;
}

function socialChatAvatar(user, large = false){
  const initial = escapeHtml((user?.username || '?')[0].toUpperCase());
  const image = user?.avatar_url ? `<img src="${escapeHtml(user.avatar_url)}" alt="" loading="lazy">` : initial;
  return `<div class="chat-avatar${large ? ' large' : ''}">${image}</div>`;
}

function chatTime(value){
  if(!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleTimeString('ru-RU', { hour:'2-digit', minute:'2-digit' });
}

async function loadSocialChats(showLoading = true){
  const container = $('socialChatList');
  if(!container) return;
  if(showLoading) container.innerHTML = '<div class="loader">Загружаем чаты…</div>';
  try{
    const data = await socialChatRequest('/api/social/chats');
    const chats = data.chats || [];
    if(!chats.length){
      container.innerHTML = `<div class="chat-empty"><div class="chat-empty-icon"><i class="cico" aria-hidden="true"></i></div><div class="chat-empty-title">Начните свое общение!</div><div class="chat-empty-desc">Найдите человека и отправьте ему первое сообщение.</div></div>`;
      return;
    }
    container.innerHTML = chats.map(chat => {
      const preview = `${String(chat.lastMessageSenderId) === String(currentUser.id) ? 'Вы: ' : ''}${chat.lastMessage || ''}`;
      return `<button type="button" class="chat-row" data-open-social-chat="${escapeHtml(chat.id)}">
        ${socialChatAvatar(chat.partner)}
        <span class="chat-row-main">
          <span class="chat-row-top"><span class="chat-row-name">${escapeHtml(chat.partner.username || 'Пользователь')}</span><span class="chat-row-time">${chatTime(chat.lastMessageAt)}</span></span>
          <span class="chat-row-preview">${escapeHtml(preview)}</span>
        </span>
        ${chat.unreadCount ? `<span class="chat-unread">${chat.unreadCount > 99 ? '99+' : chat.unreadCount}</span>` : ''}
      </button>`;
    }).join('');
    container.querySelectorAll('[data-open-social-chat]').forEach(button => {
      const chat = chats.find(item => String(item.id) === button.dataset.openSocialChat);
      button.addEventListener('click', () => chat && openSocialChat(chat.id, chat.partner));
    });
  } catch(error){
    container.innerHTML = `<div class="empty-box"><div class="title">Не удалось загрузить чаты</div><div class="desc">${escapeHtml(error.message || 'Ошибка соединения')}</div></div>`;
  }
}

function showSocialChatList(){
  stopSocialChatPolling();
  stopSocialChatPresence();
  activeSocialChat = null;
  $('chatConversationView').hidden = true;
  $('chatListView').hidden = false;
  $('socialNewChatBtn').hidden = false;
}

function stopSocialChatPolling(){
  if(socialChatPolling){ clearInterval(socialChatPolling); socialChatPolling = null; }
}

function updateSocialChatPresenceLabel(inChat, isTyping = false){
  const label = $('socialChatPresence');
  if(!label) return;
  label.innerHTML = inChat && isTyping
    ? 'Печатает<span class="chat-presence-typing" aria-hidden="true"><i></i><i></i><i></i></span>'
    : inChat ? 'В чате с вами' : 'Оффлайн';
  label.classList.toggle('active', inChat);
}

async function refreshSocialChatPresence(conversationId){
  if(!activeSocialChat || activeSocialChat.id !== conversationId) return;
  try{
    const data = await socialChatRequest(`/api/social/chats/${encodeURIComponent(conversationId)}/presence`);
    if(activeSocialChat?.id === conversationId) updateSocialChatPresenceLabel(Boolean(data.inChat), Boolean(data.typing));
  } catch{}
}

function setSocialChatTyping(isTyping){
  if(!activeSocialChat) return;
  clearTimeout(socialChatTypingTimer);
  if(socialChatIsTyping !== isTyping){
    socialChatIsTyping = isTyping;
    socialChatRequest(`/api/social/chats/${encodeURIComponent(activeSocialChat.id)}/presence`, {
      method:'POST', body:JSON.stringify({ typing:isTyping })
    }).catch(() => {});
  }
  if(isTyping) socialChatTypingTimer = setTimeout(() => setSocialChatTyping(false), 1400);
}

function startSocialChatPresence(conversationId){
  updateSocialChatPresenceLabel(false);
  const heartbeat = async () => {
    if(!activeSocialChat || activeSocialChat.id !== conversationId) return;
    try{
      await socialChatRequest(`/api/social/chats/${encodeURIComponent(conversationId)}/presence`, {
        method:'POST', body:JSON.stringify({ typing:socialChatIsTyping })
      });
    } catch{}
    refreshSocialChatPresence(conversationId);
  };
  heartbeat();
  socialChatPresencePolling = setInterval(heartbeat, 10000);
}

async function stopSocialChatPresence(){
  if(socialChatPresencePolling){ clearInterval(socialChatPresencePolling); socialChatPresencePolling = null; }
  clearTimeout(socialChatTypingTimer);
  socialChatTypingTimer = null;
  socialChatIsTyping = false;
  const conversationId = activeSocialChat?.id;
  if(conversationId){
    socialChatPresenceStopPromise = socialChatPresenceStopPromise.then(async () => {
      try{ await socialChatRequest(`/api/social/chats/${encodeURIComponent(conversationId)}/presence`, { method:'DELETE' }); } catch{}
    });
  }
  await socialChatPresenceStopPromise;
  updateSocialChatPresenceLabel(false);
}

async function openOrCreateSocialChat(user){
  try{
    const data = await socialChatRequest('/api/social/chats', {
      method:'POST', body:JSON.stringify({ recipientId:user.id })
    });
    await openSocialChat(data.conversation.id, data.partner || user);
  } catch(error){
    showToastSafe(error.message || 'Не удалось открыть чат');
  }
}

async function openSocialChat(conversationId, partner){
  stopSocialChatPolling();
  await stopSocialChatPresence();
  activeSocialChat = { id:conversationId, partner, renderedSignature:null };
  socialChatAttachments = [];
  socialChatReplyTo = null;
  $('chatListView').hidden = true;
  $('chatConversationView').hidden = false;
  $('socialNewChatBtn').hidden = true;
  renderSocialChatAttachments();
  clearSocialChatReply();
  $('socialChatAvatar').innerHTML = partner?.avatar_url
    ? `<img src="${escapeHtml(partner.avatar_url)}" alt="" loading="lazy">`
    : escapeHtml((partner?.username || '?')[0].toUpperCase());
  $('socialChatName').textContent = partner.username || 'Пользователь';
  updateSocialChatPresenceLabel(false);
  $('socialChatThread').innerHTML = '<div class="loader"></div>';
  $('socialChatInput').value = '';
  await loadSocialMessages(true);
  socialChatPolling = setInterval(() => loadSocialMessages(false), 4500);
  startSocialChatPresence(conversationId);
}

function socialGiftMessageHtml(message){
  const gift = message.gift_payload || {};
  const senderLabel = String(message.sender_id) === String(currentUser.id) ? 'Вы передали подарок' : 'Вам передали подарок';
  const title = gift.model_name || gift.gift_id || 'Подарок UDG';
  const art = gift.image_url
    ? `<img src="${escapeHtml(gift.image_url)}" alt="${escapeHtml(title)}" loading="lazy">`
    : `<span class="chat-gift-no-image">${escapeHtml(String(title)[0] || 'G')}</span>`;
  return `<div class="chat-gift-service">${senderLabel}</div>
    <article class="chat-gift-card" data-social-gift-card data-gift-index="${escapeHtml(message.id)}">
      <div class="chat-gift-art">${art}<span class="chat-gift-ribbon">ПОДАРОК</span></div>
      <div class="chat-gift-copy">
        <div class="chat-gift-heading">${escapeHtml(title)}</div>
        <div class="chat-gift-collection">${escapeHtml(gift.collection_name || 'UDG')}</div>
        <div class="chat-gift-meta">
          <div class="chat-gift-meta-row"><span>Модель</span><b>${escapeHtml(gift.model_name || gift.gift_id || '—')}</b></div>
          ${gift.symbol_name ? `<div class="chat-gift-meta-row"><span>Узор</span><b>${escapeHtml(gift.symbol_name)}</b></div>` : ''}
          <div class="chat-gift-meta-row"><span>Фон</span><b>${escapeHtml(gift.background_name || '—')}</b></div>
        </div>
        <button type="button" class="chat-gift-view" data-open-social-gift="${escapeHtml(message.id)}">Просмотр</button>
      </div>
    </article>`;
}

function animateSocialGiftTransfer(messageElement){
  const giftCard = messageElement.querySelector('[data-social-gift-card]');
  const messageId = messageElement.dataset.chatMessage;
  const createdAt = new Date(messageElement.dataset.messageTime).getTime();
  if(!giftCard || animatedSocialGiftMessages.has(messageId) || !Number.isFinite(createdAt) || Date.now() - createdAt > 120000) return;
  const rect = giftCard.getBoundingClientRect();
  if(rect.bottom < 0 || rect.top > innerHeight || rect.right < 0 || rect.left > innerWidth) return;
  animatedSocialGiftMessages.add(messageId);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const centerX = innerWidth / 2;
  const centerY = innerHeight / 2;
  const offsetX = centerX - (rect.left + rect.width / 2);
  const offsetY = centerY - (rect.top + rect.height / 2);
  const entrance = giftCard.animate([
    { opacity:0, transform:`translate3d(${offsetX}px,${offsetY}px,0) scale(1.24) rotate(-6deg)` },
    { opacity:1, transform:'translate3d(0,-5px,0) scale(1.025) rotate(1deg)', offset:.72 },
    { opacity:1, transform:'translate3d(0,2px,0) scale(.99) rotate(-.3deg)', offset:.88 },
    { opacity:1, transform:'translate3d(0,0,0) scale(1) rotate(0deg)' }
  ], { duration:620, easing:'cubic-bezier(.16,1,.3,1)', fill:'both' });
  entrance.onfinish = () => {
    giftCard.style.transform = 'none';
    giftCard.style.opacity = '1';
    entrance.cancel();
    const wave = document.createElement('span');
    wave.className = 'chat-gift-wave';
    wave.style.left = `${rect.left + rect.width / 2}px`;
    wave.style.top = `${rect.top + rect.height / 2}px`;
    document.body.appendChild(wave);
    const ripple = wave.animate([
      { opacity:.48, transform:'translate(-50%,-50%) scale(.15)' },
      { opacity:0, transform:'translate(-50%,-50%) scale(150)' }
    ], { duration:760, easing:'cubic-bezier(.16,1,.3,1)' });
    ripple.onfinish = () => wave.remove();
  };
}

async function loadSocialMessages(showLoading){
  if(!activeSocialChat || socialChatLoading) return;
  socialChatLoading = true;
  const conversationId = activeSocialChat.id;
  const thread = $('socialChatThread');
  const wasNearBottom = thread.scrollHeight - thread.scrollTop - thread.clientHeight < 100;
  const oldScrollTop = thread.scrollTop;
  if(showLoading && !thread.querySelector('.chat-message,.chat-start-prompt')) thread.innerHTML = '<div class="loader"></div>';
  try{
    const data = await socialChatRequest(`/api/social/chats/${encodeURIComponent(conversationId)}/messages`);
    if(!activeSocialChat || activeSocialChat.id !== conversationId) return;
    const messages = data.messages || [];
    const unreadIncoming = messages.some(message => String(message.recipient_id) === String(currentUser.id) && !message.read_at);
    if(unreadIncoming){
      await socialChatRequest(`/api/social/chats/${encodeURIComponent(conversationId)}/read`, { method:'PATCH' });
      messages.forEach(message => {
        if(String(message.recipient_id) === String(currentUser.id) && !message.read_at) message.read_at = new Date().toISOString();
      });
      loadSocialChats(false);
    }
    const signature = JSON.stringify(messages.map(message => [
      message.id, message.body, message.image_url, message.message_type, message.gift_payload, message.reply_to_message_id,
      message.read_at, message.deleted_at
    ]));
    if(signature === activeSocialChat.renderedSignature) return;
    activeSocialChat.renderedSignature = signature;
    if(!messages.length){
      thread.innerHTML = `<div class="chat-start-prompt"><div class="chat-empty-icon"><i class="cico" aria-hidden="true"></i></div><span>Отправьте любое первое сообщение с пользователем «${escapeHtml(activeSocialChat.partner.username || 'Пользователь')}»</span></div>`;
      return;
    }
    const messagesById = new Map(messages.map(message => [String(message.id), message]));
    thread.innerHTML = messages.map(message => {
      const mine = String(message.sender_id) === String(currentUser.id);
      const status = mine ? `<span class="chat-message-status${message.read_at ? ' read' : ''}" aria-label="${message.read_at ? 'Прочитано' : message.delivered_at ? 'Доставлено' : 'Отправлено'}">${message.read_at ? '✓✓' : message.delivered_at ? '✓' : '◷'}</span>` : '';
      const reply = messagesById.get(String(message.reply_to_message_id));
      const replyHtml = message.reply_to_message_id ? `<div class="chat-reply-quote" data-scroll-to-message="${escapeHtml(message.reply_to_message_id)}"><strong>${reply ? String(reply.sender_id) === String(currentUser.id) ? 'Вы' : escapeHtml(activeSocialChat.partner.username) : 'Ответ на сообщение'}</strong>${escapeHtml(reply?.deleted_at ? 'Сообщение удалено' : reply?.body || (reply?.image_url ? 'Фото' : 'Сообщение'))}</div>` : '';
      const photo = message.image_url && !message.deleted_at ? `<img class="chat-message-image" src="${escapeHtml(message.image_url)}" alt="Фото из сообщения" loading="lazy" data-open-chat-image>` : '';
      const isGift = message.message_type === 'udg_gift' && message.gift_payload && !message.deleted_at;
      const body = message.deleted_at ? '<span class="chat-deleted">Сообщение удалено</span>'
        : isGift ? socialGiftMessageHtml(message) : escapeHtml(message.body || '');
      return `<div class="chat-message${mine ? ' mine' : ''}${message.deleted_at ? ' deleted' : ''}${isGift ? ' gift-transfer' : ''}" data-chat-message="${escapeHtml(message.id)}" data-message-mine="${mine}" data-message-read="${escapeHtml(message.read_at || '')}" data-message-time="${escapeHtml(message.created_at)}">${isGift ? '' : replyHtml + photo}${body}<div class="chat-message-meta"><time>${chatTime(message.created_at)}</time>${status}</div></div>`;
    }).join('');
    bindSocialChatMessageInteractions(messages);
    thread.querySelectorAll('.chat-message.gift-transfer').forEach(element => {
      const message = messagesById.get(element.dataset.chatMessage);
      const art = element.querySelector('.chat-gift-art');
      if(message?.gift_payload?.background_url) art.style.setProperty('--gift-background', `url("${message.gift_payload.background_url.replace(/["\\]/g, '\\$&')}")`);
      element.querySelector('[data-open-social-gift]')?.addEventListener('click', () => openUdgGiftDetails(message.gift_payload.uid, false, message.gift_payload));
    });
    requestAnimationFrame(() => {
      if(!activeSocialChat || activeSocialChat.id !== conversationId) return;
      thread.scrollTop = showLoading || wasNearBottom ? thread.scrollHeight : oldScrollTop;
      requestAnimationFrame(() => thread.querySelectorAll('.chat-message.gift-transfer').forEach(animateSocialGiftTransfer));
    });
  } catch(error){
    if(activeSocialChat?.id === conversationId){
      activeSocialChat.renderedSignature = null;
      if(!thread.querySelector('.chat-message,.chat-start-prompt')) thread.innerHTML = `<div class="empty-box"><div class="title">Не удалось загрузить сообщения</div><div class="desc">${escapeHtml(error.message || 'Ошибка соединения')}</div></div>`;
    }
  } finally{
    socialChatLoading = false;
  }
}

async function sendSocialMessage(event){
  event.preventDefault();
  if(!activeSocialChat) return;
  const input = $('socialChatInput');
  const body = input.value.trim();
  if(!body && !socialChatAttachments.length) return;
  const button = $('socialChatSend');
  const files = [...socialChatAttachments];
  const replyToMessageId = socialChatReplyTo?.id || null;
  button.disabled = true;
  try{
    if(files.length){
      for(let index = 0; index < files.length; index++){
        await socialChatRequest(`/api/social/chats/${encodeURIComponent(activeSocialChat.id)}/messages`, {
          method:'POST', body:JSON.stringify({
            body:index === 0 ? body : '',
            imageBase64:files[index].dataUrl,
            replyToMessageId:index === 0 ? replyToMessageId : null
          })
        });
      }
    } else {
      await socialChatRequest(`/api/social/chats/${encodeURIComponent(activeSocialChat.id)}/messages`, {
        method:'POST', body:JSON.stringify({ body, replyToMessageId })
      });
    }
    input.value = '';
    input.style.height = '';
    clearSocialChatAttachments();
    clearSocialChatReply();
    await loadSocialMessages(false);
    loadSocialChats(false);
  } catch(error){
    showToastSafe(error.message || 'Не удалось отправить сообщение');
  } finally{
    button.disabled = false;
    input.focus();
  }
}

function renderSocialChatAttachments(){
  const preview = $('socialChatAttachmentPreview');
  if(!preview) return;
  preview.hidden = !socialChatAttachments.length;
  preview.innerHTML = socialChatAttachments.map((file, index) => `<div class="chat-attachment-thumb"><img src="${file.dataUrl}" alt="Предпросмотр фотографии"><button type="button" class="chat-attachment-remove" data-remove-chat-image="${index}" aria-label="Убрать фотографию">×</button></div>`).join('');
  preview.querySelectorAll('[data-remove-chat-image]').forEach(button => button.addEventListener('click', () => {
    socialChatAttachments.splice(Number(button.dataset.removeChatImage), 1);
    renderSocialChatAttachments();
  }));
}

function clearSocialChatAttachments(){
  socialChatAttachments = [];
  $('socialChatFiles').value = '';
  renderSocialChatAttachments();
}

async function addSocialChatAttachments(files){
  const allowed = files.filter(file => ['image/jpeg', 'image/png', 'image/webp'].includes(file.type));
  if(allowed.length !== files.length) showToastSafe('Можно прикреплять только JPG, PNG или WEBP');
  for(const file of allowed){
    if(socialChatAttachments.length >= 8){ showToastSafe('К одному сообщению можно прикрепить до 8 фотографий'); break; }
    if(file.size > 12 * 1024 * 1024){ showToastSafe(`«${file.name}» больше 12 МБ`); continue; }
    try{
      const dataUrl = await compressImageForPost(file, 1600, .82);
      const totalSize = socialChatAttachments.reduce((sum, item) => sum + item.dataUrl.length, 0);
      if(totalSize + dataUrl.length > 10 * 1024 * 1024){ showToastSafe('Общий размер фотографий слишком большой'); break; }
      socialChatAttachments.push({ name:file.name, dataUrl });
    } catch(error){
      showToastSafe(`Не удалось обработать «${file.name}»`);
    }
  }
  renderSocialChatAttachments();
}

function setSocialChatReply(message){
  if(message.deleted_at) return;
  socialChatReplyTo = message;
  const preview = $('socialChatReplyPreview');
  const excerpt = message.body || (message.image_url ? 'Фото' : 'Сообщение');
  preview.innerHTML = `<div class="chat-reply-copy"><strong>Ответ ${String(message.sender_id) === String(currentUser.id) ? 'на своё сообщение' : `пользователю ${escapeHtml(activeSocialChat.partner.username)}`}</strong><span>${escapeHtml(excerpt)}</span></div><button type="button" class="chat-reply-cancel" id="socialChatReplyCancel" aria-label="Отменить ответ">×</button>`;
  preview.hidden = false;
  $('socialChatReplyCancel').addEventListener('click', clearSocialChatReply);
  $('socialChatInput').focus();
}

function clearSocialChatReply(){
  socialChatReplyTo = null;
  const preview = $('socialChatReplyPreview');
  if(preview){ preview.hidden = true; preview.innerHTML = ''; }
}

function closeSocialChatContextMenu(){
  document.querySelector('.chat-context-menu')?.remove();
}

function openSocialChatContextMenu(message, anchor, point){
  closeSocialChatContextMenu();
  const menu = document.createElement('div');
  menu.className = 'chat-context-menu';
  const readAt = message.read_at ? new Date(message.read_at) : null;
  const readLabel = readAt ? `${readAt.toLocaleDateString('ru-RU') === new Date().toLocaleDateString('ru-RU') ? 'сегодня' : readAt.toLocaleDateString('ru-RU', { day:'2-digit', month:'long' })} в ${readAt.toLocaleTimeString('ru-RU', { hour:'2-digit', minute:'2-digit' })}` : '';
  const own = String(message.sender_id) === String(currentUser.id);
  const receipt = readAt ? `<div class="chat-context-read"><svg viewBox="0 0 40 32" aria-hidden="true"><path d="m3 16 8 8L29 5M15 16l8 8L39 5"/></svg><span>${escapeHtml(readLabel)}</span></div>` : '';
  menu.innerHTML = `${receipt}
    <button type="button" class="chat-context-action" data-chat-action="reply"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M14 8 4 18l10 10v-6c10-1 15 3 18 9-1-12-6-18-18-19V8Z"/></svg><span>Ответить</span></button>
    <button type="button" class="chat-context-action" data-chat-action="copy"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M13 11V5h14l6 6v19H13zM27 5v7h6M8 11H5v20h19v-3M13 18h12M13 23h12"/></svg><span>Скопировать сообщение</span></button>
    <button type="button" class="chat-context-action danger" data-chat-action="delete" ${own && !message.deleted_at ? '' : 'disabled'}><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M7 10h22M14 10V6h8v4m4 0-1 20H11l-1-20m6 5v10m6-10v10"/></svg><span>Удалить</span></button>`;
  document.body.appendChild(menu);
  menu.querySelector('[data-chat-action="copy"]').addEventListener('click', async () => {
    const text = [message.body, message.image_url ? message.image_url : ''].filter(Boolean).join('\n');
    try{ await navigator.clipboard.writeText(text); showToastSafe('Сообщение скопировано'); }
    catch{ showToastSafe('Не удалось скопировать сообщение'); }
    closeSocialChatContextMenu();
  });
  menu.querySelector('[data-chat-action="reply"]').addEventListener('click', () => { setSocialChatReply(message); closeSocialChatContextMenu(); });
  menu.querySelector('[data-chat-action="delete"]').addEventListener('click', async () => {
    closeSocialChatContextMenu();
    if(!own || message.deleted_at) return;
    if(!(await confirmModal('Удалить это сообщение? Оно будет скрыто в переписке.', { title:'Удалить сообщение?', okLabel:'Удалить', danger:true, icon:'cross' }))) return;
    try{
      await socialChatRequest(`/api/social/chats/${encodeURIComponent(activeSocialChat.id)}/messages/${encodeURIComponent(message.id)}`, { method:'DELETE' });
      await loadSocialMessages(true);
      loadSocialChats(false);
    } catch(error){ showToastSafe(error.message || 'Не удалось удалить сообщение'); }
  });
  menu.style.visibility = 'hidden';
  menu.style.left = '0px';
  menu.style.top = '0px';
  menu.style.maxHeight = `calc(100dvh - var(--app-safe-top) - var(--app-safe-bottom) - 24px)`;
  const bounds = menu.getBoundingClientRect();
  const x = point?.clientX ?? anchor.getBoundingClientRect().left;
  const y = point?.clientY ?? anchor.getBoundingClientRect().bottom;
  const left = Math.max(8, Math.min(x, innerWidth - bounds.width - 8));
  const top = Math.max(8, Math.min(y, innerHeight - bounds.height - 8));
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
  menu.style.visibility = '';
}

function bindSocialChatMessageInteractions(messages){
  const messagesById = new Map(messages.map(message => [String(message.id), message]));
  $('socialChatThread').querySelectorAll('[data-chat-message]').forEach(element => {
    const message = messagesById.get(element.dataset.chatMessage);
    if(!message) return;
    element.addEventListener('contextmenu', event => {
      event.preventDefault();
      openSocialChatContextMenu(message, element, event);
    });
    let startX = 0;
    let startY = 0;
    let longPressTriggered = false;
    element.addEventListener('pointerdown', event => {
      if(event.pointerType === 'mouse' && event.button !== 0) return;
      startX = event.clientX;
      startY = event.clientY;
      longPressTriggered = false;
      socialChatLongPressTimer = setTimeout(() => {
        longPressTriggered = true;
        openSocialChatContextMenu(message, element, { clientX:startX, clientY:startY });
      }, 560);
    });
    element.addEventListener('pointermove', event => {
      if(Math.abs(event.clientX - startX) > 12 || Math.abs(event.clientY - startY) > 12) clearTimeout(socialChatLongPressTimer);
    });
    const clearPress = () => clearTimeout(socialChatLongPressTimer);
    element.addEventListener('pointerup', clearPress);
    element.addEventListener('pointercancel', clearPress);
    element.addEventListener('pointerleave', clearPress);
    element.addEventListener('click', event => {
      if(longPressTriggered){ event.preventDefault(); event.stopPropagation(); return; }
      const quote = event.target.closest('[data-scroll-to-message]');
      if(quote){
        const target = $('socialChatThread').querySelector(`[data-chat-message="${CSS.escape(quote.dataset.scrollToMessage)}"]`);
        target?.scrollIntoView({ behavior:'smooth', block:'center' });
        target?.animate([{ transform:'scale(1)' },{ transform:'scale(1.035)' },{ transform:'scale(1)' }], { duration:420 });
      }
      const image = event.target.closest('[data-open-chat-image]');
      if(image) window.open(image.src, '_blank', 'noopener');
    });
    let swipeStartX = 0;
    let swipeStartY = 0;
    element.addEventListener('touchstart', event => {
      swipeStartX = event.touches[0].clientX;
      swipeStartY = event.touches[0].clientY;
    }, { passive:true });
    element.addEventListener('touchend', event => {
      const touch = event.changedTouches[0];
      const dx = touch.clientX - swipeStartX;
      const dy = touch.clientY - swipeStartY;
      if(dx > 72 && Math.abs(dy) < 44) setSocialChatReply(message);
    }, { passive:true });
  });
}

document.addEventListener('click', event => {
  if(!event.target.closest('.chat-context-menu')) closeSocialChatContextMenu();
});

document.addEventListener('keydown', event => {
  if(event.key === 'Escape') closeSocialChatContextMenu();
});

function renderSocialChatUsers(users){
  const results = $('socialChatSearchResults');
  if(!users.length){ results.innerHTML = '<div class="chat-search-empty">Пользователи не найдены</div>'; return; }
  results.innerHTML = users.map(user => `<div class="chat-search-row" data-chat-user="${escapeHtml(user.id)}">
    ${socialChatAvatar(user)}<span class="chat-row-name">${escapeHtml(user.username)}</span>
    <button type="button" class="btn btn-dark btn-sm" data-start-chat="${escapeHtml(user.id)}">Написать</button>
  </div>`).join('');
  results.querySelectorAll('[data-start-chat]').forEach(button => {
    const user = users.find(candidate => String(candidate.id) === button.dataset.startChat);
    button.addEventListener('click', async () => {
      if(!user) return;
      button.disabled = true;
      closeModal();
      await openOrCreateSocialChat(user);
    });
  });
}

function openSocialChatSearch(){
  openModal(`<div class="modal-title">Новое сообщение</div>
    <div class="chat-modal-search"><input class="field-input" id="socialChatSearchInput" type="search" placeholder="Введите ник пользователя" autocomplete="off" aria-label="Поиск по нику"></div>
    <div class="chat-search-results" id="socialChatSearchResults"><div class="chat-search-empty">Начните вводить ник пользователя</div></div>`);
  const input = $('socialChatSearchInput');
  input.focus();
  input.addEventListener('input', () => {
    clearTimeout(socialChatSearchTimer);
    const query = input.value.trim();
    const sequence = ++socialChatSearchSequence;
    if(!query){ $('socialChatSearchResults').innerHTML = '<div class="chat-search-empty">Начните вводить ник пользователя</div>'; return; }
    $('socialChatSearchResults').innerHTML = '<div class="loader">Ищем пользователей…</div>';
    socialChatSearchTimer = setTimeout(async () => {
      try{
        const data = await socialChatRequest(`/api/social/chat-users?q=${encodeURIComponent(query)}`);
        if(sequence === socialChatSearchSequence && $('socialChatSearchResults')) renderSocialChatUsers(data.users || []);
      } catch(error){
        if(sequence === socialChatSearchSequence && $('socialChatSearchResults')) $('socialChatSearchResults').innerHTML = `<div class="chat-search-empty">${escapeHtml(error.message || 'Ошибка поиска')}</div>`;
      }
    }, 250);
  });
}

function goToSocialChatTab(user){
  const chatBtn = document.querySelector('#section-social .tab-btn[data-soctab="chat"]');
  if(chatBtn) chatBtn.click();
  if(user) openOrCreateSocialChat(user);
}

function openSocialChatFromLink(userId){
  if(!/^\d+$/.test(userId)) return;
  const url = new URL(location.href);
  url.searchParams.delete('section');
  url.searchParams.delete('socialTab');
  url.searchParams.delete('chatWith');
  history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  switchSection('social');
  const chatButton = document.querySelector('#section-social .tab-btn[data-soctab="chat"]');
  chatButton?.click();
  openOrCreateSocialChat({ id:userId, username:'Пользователь' });
}

$('socialNewChatBtn').addEventListener('click', openSocialChatSearch);
$('socialChatBack').addEventListener('click', () => {
  showSocialChatList();
  loadSocialChats();
});
$('socialChatProfileAvatar').addEventListener('click', () => {
  if(activeSocialChat?.partner?.id) openAuthorModal(activeSocialChat.partner.id);
});
$('socialChatProfileName').addEventListener('click', () => {
  if(activeSocialChat?.partner?.id) openAuthorModal(activeSocialChat.partner.id);
});
$('socialChatCompose').addEventListener('submit', sendSocialMessage);
$('socialChatAttach').addEventListener('click', () => $('socialChatFiles').click());
$('socialChatFiles').addEventListener('change', async event => {
  const files = [...(event.currentTarget.files || [])];
  event.currentTarget.value = '';
  await addSocialChatAttachments(files);
});
$('socialChatInput').addEventListener('paste', async event => {
  const items = [...(event.clipboardData?.items || [])];
  const images = items.filter(item => item.kind === 'file' && /^image\/(jpeg|png|webp)$/.test(item.type))
    .map(item => item.getAsFile())
    .filter(Boolean);
  if(!images.length) return;
  event.preventDefault();
  await addSocialChatAttachments(images);
});
$('socialChatInput').addEventListener('input', event => {
  event.currentTarget.style.height = 'auto';
  event.currentTarget.style.height = `${Math.min(event.currentTarget.scrollHeight, 120)}px`;
  setSocialChatTyping(Boolean(event.currentTarget.value.trim()));
});
$('socialChatInput').addEventListener('blur', () => setSocialChatTyping(false));
$('socialChatInput').addEventListener('keydown', event => {
  if(event.key === 'Enter' && !event.shiftKey && !event.isComposing){
    event.preventDefault();
    $('socialChatCompose').requestSubmit();
  }
});

function animateApiKeysSection(){
  if(!window.anime || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const section = $('section-apikeys');
  const panels = [...section.querySelectorAll(':scope > .panel')].filter(panel => panel.offsetParent !== null);
  if(!panels.length) return;
  anime.remove(panels);
  anime.set(panels, { opacity: 0 });
  anime({ targets:panels, opacity:[0,1], delay:anime.stagger(90), duration:520, easing:'easeOutCubic' });
}

function animateApiKeyCards(){
  if(!window.anime || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cards = $('apiKeysBody')?.querySelectorAll('.key-list-card');
  if(!cards?.length) return;
  anime.remove(cards);
  anime.set(cards, { opacity: 0, translateY: 10 });
  anime({ targets:cards, opacity:[0,1], translateY:[10,0], delay:anime.stagger(55), duration:420, easing:'easeOutCubic' });
}

function animateApiKeyDetail(){
  if(!window.anime || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const elements = $('apiKeyDetailBody')?.querySelectorAll('.key-card-top, .key-value-box, .key-stats, .key-actions, .section-divider, .panel-sub, .api-log-row');
  const parts = elements ? [...elements].slice(0, 28) : [];
  if(!parts.length) return;
  anime.remove(parts);
  anime.set(parts, { opacity:0, translateY:8 });
  anime({ targets:parts, opacity:[0,1], translateY:[8,0], delay:anime.stagger(35), duration:360, easing:'easeOutCubic' });
}

function switchSection(name){
  if(name === 'subscription'){
    $('subscriptionBackgroundView').hidden = true;
    $('subscriptionHomeView').hidden = false;
  } else if(!$('subscriptionBackgroundView').hidden){
    $('subscriptionBackgroundView').hidden = true;
    $('subscriptionHomeView').hidden = false;
  }
  document.querySelectorAll('.nav-block[data-section]').forEach(n=>n.classList.toggle('active', n.dataset.section===name));
  document.querySelectorAll('.dash-section').forEach(s=>s.classList.remove('active'));
  const target = $('section-'+name);
  if(target) target.classList.add('active');
  if(name === 'apikeys') requestAnimationFrame(animateApiKeysSection);
  activeNavSection = name;
  updateNavCascade(name);
  loadSectionData(name);
  const tabsEl = target?.querySelector('.tabs');
  if(tabsEl) requestAnimationFrame(() => positionTabSlider(tabsEl));
  closeMobileMenu();
  syncMobileTabbar(name);
  const backBtn = $('mobileContentBack');
  if(backBtn) backBtn.style.display = (name === 'overview') ? 'none' : '';
  window.scrollTo(0, 0);
}

async function loadRecentExchangeTrades(){
  const list = $('udgRecentTradesList');
  if(!list || recentTradesLoading) return;
  recentTradesLoading = true;
  try{
    const response = await fetch(`${API}/api/exchange/recent-trades`);
    const data = await response.json();
    if(!response.ok || !data.success) throw new Error(data.error || 'Не удалось загрузить сделки');
    const trades = Array.isArray(data.trades) ? data.trades.slice(0, 5) : [];
    if(!trades.length){
      list.replaceChildren(Object.assign(document.createElement('div'), { className:'udg-trades-state', textContent:'Пока сделок нет — здесь появятся последние покупки и продажи FC.' }));
      return;
    }

    list.querySelector('.udg-trades-state')?.remove();
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const oldRows = new Map([...list.querySelectorAll('.udg-trade-row')].map(row => [row.dataset.tradeId, row]));
    const oldPositions = new Map([...oldRows].map(([id, row]) => [id, row.getBoundingClientRect()]));
    const retainedIds = new Set();

    for(const trade of trades){
      const id = String(trade.id);
      retainedIds.add(id);
      let row = oldRows.get(id);
      const isNew = !row;
      if(!row){
        row = document.createElement('article');
        row.className = 'udg-trade-row';
        row.dataset.tradeId = id;
        const sideIcon = document.createElement('span');
        sideIcon.className = 'udg-trade-side';
        sideIcon.setAttribute('aria-hidden', 'true');
        const main = document.createElement('div');
        main.className = 'udg-trade-main';
        const user = document.createElement('div');
        user.className = 'udg-trade-user';
        const detail = document.createElement('div');
        detail.className = 'udg-trade-detail';
        main.append(user, detail);
        const amount = document.createElement('div');
        amount.className = 'udg-trade-amount';
        const amountValue = document.createElement('strong');
        const time = document.createElement('span');
        amount.append(amountValue, time);
        row.append(sideIcon, main, amount);
        row._tradeElements = { sideIcon, user, detail, amountValue, time };
      }

      const side = trade.side === 'buy' ? 'buy' : 'sell';
      const elements = row._tradeElements;
      row.classList.toggle('buy', side === 'buy');
      row.classList.toggle('sell', side === 'sell');
      elements.sideIcon.textContent = side === 'buy' ? '' : '↘';
      elements.user.textContent = String(trade.username || 'Игрок');
      elements.detail.textContent = `${side === 'buy' ? 'Купил' : 'Продал'} ${Number(trade.amount).toLocaleString('ru-RU')} FC · курс ${Number(trade.price).toLocaleString('ru-RU')} ¤`;
      elements.amountValue.textContent = `${Number(trade.amount).toLocaleString('ru-RU')} FC`;
      elements.time.textContent = new Date(Number(trade.created_at) * 1000).toLocaleTimeString('ru-RU', { hour:'2-digit', minute:'2-digit' });
      elements.time.dateTime = new Date(Number(trade.created_at) * 1000).toISOString();
      list.append(row);

      if(!reduceMotion){
        const previous = oldPositions.get(id);
        if(isNew){
          row.animate([
            { opacity:0, transform:'translateY(12px) scale(.985)', filter:'blur(4px)' },
            { opacity:1, transform:'translateY(0) scale(1)', filter:'blur(0)' }
          ], { duration:520, easing:'cubic-bezier(.2,.8,.2,1)' });
        } else if(previous){
          const current = row.getBoundingClientRect();
          const deltaY = previous.top - current.top;
          if(deltaY) row.animate([{ transform:`translateY(${deltaY}px)` }, { transform:'translateY(0)' }], { duration:420, easing:'cubic-bezier(.2,.8,.2,1)' });
        }
      }
    }

    for(const [id, row] of oldRows){
      if(retainedIds.has(id)) continue;
      if(reduceMotion){ row.remove(); continue; }
      const animation = row.animate([
        { opacity:1, transform:'translateY(0)', maxHeight:'80px' },
        { opacity:0, transform:'translateY(-8px)', maxHeight:'0px' }
      ], { duration:260, easing:'ease-in', fill:'forwards' });
      animation.onfinish = () => row.remove();
    }
  } catch(error){
    if(!list.querySelector('.udg-trade-row')){
      list.replaceChildren(Object.assign(document.createElement('div'), { className:'udg-trades-state', textContent:'Лента сделок временно недоступна.' }));
    }
  } finally {
    recentTradesLoading = false;
  }
}

async function loadExchangeMarket(refresh = false, redraw = false){
  const chartEl = $('udgExchangeChart');
  const refreshButton = $('udgExchangeRefresh');
  if(!chartEl) return;
  void loadRecentExchangeTrades();
  try{
    if(refreshButton && refresh){ refreshButton.disabled = true; refreshButton.textContent = 'Проверяю…'; }
    let data = exchangeMarketData;
    if(!redraw){
      const res = await fetch(`${API}${refresh ? '/api/exchange/refresh' : '/api/exchange/summary'}`, refresh ? {
        method:'POST', headers:{'Content-Type':'application/json'}, body:'{}'
      } : {});
      data = await res.json();
      if(!res.ok || !data.success) throw new Error(data.error || 'Биржа недоступна');
      if(exchangeMarketData && Number(exchangeMarketData.version) === Number(data.version)) return;
    }

    exchangeMarketData = data;
    const candles = Array.isArray(data.candles) ? data.candles : [];
    const price = Number(data.rate ?? 0);
    const delta = Number(data.day_change ?? 0);
    const pct = Number(data.change_percent ?? 0);
    const rising = delta >= 0;
    const sign = rising ? '+' : '';
    const changeClass = rising ? 'up' : 'down';
    const priceText = price.toLocaleString('ru-RU');

    $('udgExchangePrice').textContent = `${priceText}¤ за 1 FC`;
    $('udgExchangeMeta').innerHTML = `<span class="${changeClass}">${sign}${pct.toFixed(2)}%</span> · ${sign}${delta.toLocaleString('ru-RU')} ферников за период`;
    $('udgExchangePill').textContent = `Версия #${data.version}`;
    $('udgExchangePill').style.color = rising ? 'var(--success)' : 'var(--danger)';
    $('udgExchangeLow').textContent = `min ${Number(data.low).toLocaleString('ru-RU')} ¤`;
    $('udgExchangeHigh').textContent = `max ${Number(data.high).toLocaleString('ru-RU')} ¤`;
    $('udgExchangeVolume').textContent = `Объём ${Number(data.volume).toLocaleString('ru-RU')} FC · ${Number(data.history_points || 0)}/288 обновлений`;
    $('udgExchangeVersion').textContent = `Автообновление каждые 5 минут · комиссия ${String(data.fee_percent).replace('.', ',')}% · курс #${data.version}`;

    if(!candles.length){
      chartEl.innerHTML = '<div style="display:grid;place-items:center;height:100%;color:var(--muted);">Нет данных графика</div>';
      return;
    }

    if(exchangeChartVisibleCandles === null){
      exchangeChartVisibleCandles = matchMedia('(max-width:720px), (pointer:coarse)').matches ? 36 : 288;
    }
    const width = Math.max(chartEl.clientWidth, 320) * candles.length / Math.min(candles.length, exchangeChartVisibleCandles);
    const height = 280;
    const left = 58;
    const right = 76;
    const top = 18;
    const bottom = 34;
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;
    const min = Math.min(...candles.map(item => Number(item.low)));
    const max = Math.max(...candles.map(item => Number(item.high)));
    const padding = Math.max((max - min) * 0.12, 8);
    const floor = min - padding;
    const ceiling = max + padding;
    const range = ceiling - floor;
    const y = value => top + ((ceiling - Number(value)) / range) * plotHeight;
    const step = plotWidth / Math.max(candles.length - 1, 1);
    const bodyWidth = Math.min(18, Math.max(2, step * 0.54));
    const xAt = index => candles.length === 1 ? left + plotWidth / 2 : left + step * index;
    const linePoints = candles.map((item, index) => `${xAt(index)},${y(item.close)}`).join(' ');
    const areaPoints = `${linePoints} ${left + plotWidth},${height - bottom} ${left},${height - bottom}`;
    const grid = Array.from({ length: 5 }, (_, index) => {
      const value = ceiling - (range * index / 4);
      const gridY = top + plotHeight * index / 4;
      return `<g><line x1="${left}" y1="${gridY}" x2="${left + plotWidth}" y2="${gridY}" /><text class="udg-chart-label" x="${left - 9}" y="${gridY + 3}" text-anchor="end">${Math.round(value).toLocaleString('ru-RU')}</text></g>`;
    }).join('');
    const candlesSvg = candles.map((item, index) => {
      const x = xAt(index);
      const openY = y(item.open);
      const closeY = y(item.close);
      const highY = y(item.high);
      const lowY = y(item.low);
      const bodyY = Math.min(openY, closeY);
      const bodyHeight = Math.max(Math.abs(closeY - openY), 2);
      const candleClass = Number(item.close) >= Number(item.open) ? 'up' : 'down';
      const timeLabel = new Date(Number(item.time) * 1000).toLocaleString('ru-RU', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' });
      const tooltip = `${timeLabel} · O ${item.open} · H ${item.high} · L ${item.low} · C ${item.close}`;
      return `<g class="udg-candle ${candleClass}" style="--delay:${Math.min(index * 28, 650)}ms"><title>${tooltip}</title><line class="udg-candle-wick" pathLength="1" x1="${x}" y1="${highY}" x2="${x}" y2="${lowY}" /><rect class="udg-candle-body" x="${x - bodyWidth / 2}" y="${bodyY}" width="${bodyWidth}" height="${bodyHeight}" rx="2" /></g>`;
    }).join('');
    const currentY = y(price);
    const firstTime = new Date(Number(candles[0].time) * 1000).toLocaleTimeString('ru-RU', { hour:'2-digit', minute:'2-digit' });
    const lastTime = new Date(Number(candles[candles.length - 1].time) * 1000).toLocaleTimeString('ru-RU', { hour:'2-digit', minute:'2-digit' });
    const color = rising ? '#42bd76' : '#ef5264';

    chartEl.innerHTML = `
      <svg style="width:${width}px;min-width:${width}px" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="График FernieCoins: каждая свеча соответствует пятиминутному обновлению курса">
        <defs><linearGradient id="udgChartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="${color}" stop-opacity="0.32" /><stop offset="100%" stop-color="${color}" stop-opacity="0.02" /></linearGradient></defs>
        <g class="udg-chart-grid">${grid}</g>
        <polygon class="udg-chart-fill" points="${areaPoints}" />
        <polyline class="udg-chart-line" pathLength="1" points="${linePoints}" style="stroke:${color}" />
        <line class="udg-chart-current" x1="${left}" y1="${currentY}" x2="${left + plotWidth}" y2="${currentY}" />
        <g>${candlesSvg}</g>
        <line class="udg-chart-segment-highlight" visibility="hidden" />
        <g class="udg-chart-hover" visibility="hidden">
          <line class="udg-chart-hover-line" y1="${top}" y2="${height - bottom}" />
          <circle class="udg-chart-hover-dot" r="5" />
        </g>
        <rect class="udg-chart-price-bg" x="${left + plotWidth + 7}" y="${currentY - 11}" width="64" height="22" rx="11" />
        <text class="udg-chart-price" x="${left + plotWidth + 39}" y="${currentY + 4}" text-anchor="middle">${price.toLocaleString('ru-RU')}</text>
        <text class="udg-chart-axis" x="${left}" y="${height - 9}" text-anchor="start">${firstTime}</text>
        <text class="udg-chart-axis" x="${left + plotWidth}" y="${height - 9}" text-anchor="end">${lastTime}</text>
        <rect class="udg-chart-interaction" x="${left}" y="${top}" width="${plotWidth}" height="${plotHeight}" />
      </svg>
      <div class="udg-chart-tooltip" aria-hidden="true"></div>`;

    const svg = chartEl.querySelector('svg');
    const tooltip = chartEl.querySelector('.udg-chart-tooltip');
    chartEl.scrollLeft = (chartEl.scrollWidth - chartEl.clientWidth) * exchangeChartScrollRatio;
    if(!chartEl.dataset.chartControlsBound){
      chartEl.dataset.chartControlsBound = 'true';
      chartEl.addEventListener('scroll', () => {
        const maxScroll = chartEl.scrollWidth - chartEl.clientWidth;
        exchangeChartScrollRatio = maxScroll > 0 ? chartEl.scrollLeft / maxScroll : 1;
      }, { passive:true });
      chartEl.addEventListener('wheel', event => {
        if(!event.ctrlKey) return;
        event.preventDefault();
        const current = Math.min(exchangeMarketData?.candles?.length || 288, exchangeChartVisibleCandles || 288);
        const next = Math.max(12, Math.min(288, Math.round(current * (event.deltaY < 0 ? .8 : 1.25))));
        if(next === current) return;
        exchangeChartVisibleCandles = next;
        exchangeChartScrollRatio = 1;
        loadExchangeMarket(false, true);
      }, { passive:false });
      window.addEventListener('resize', () => {
        if(chartEl.isConnected && exchangeMarketData) loadExchangeMarket(false, true);
      });
    }
    const candleElements = [...svg.querySelectorAll('.udg-candle')];
    const hoverGroup = svg.querySelector('.udg-chart-hover');
    const hoverLine = hoverGroup.querySelector('.udg-chart-hover-line');
    const hoverDot = hoverGroup.querySelector('.udg-chart-hover-dot');
    const segmentHighlight = svg.querySelector('.udg-chart-segment-highlight');
    const interactionArea = svg.querySelector('.udg-chart-interaction');
    const formatChartPrice = value => Number(value).toLocaleString('ru-RU');

    interactionArea.addEventListener('pointermove', event => {
      const point = svg.createSVGPoint();
      point.x = event.clientX;
      point.y = event.clientY;
      const chartPoint = point.matrixTransform(svg.getScreenCTM().inverse());
      const index = Math.max(0, Math.min(candles.length - 1, Math.round((chartPoint.x - left) / step)));
      const candle = candles[index];
      const close = Number(candle.close);
      const previousClose = index ? Number(candles[index - 1].close) : Number(candle.open);
      const change = close - previousClose;
      const changePercent = previousClose ? change / previousClose * 100 : 0;
      const direction = change > 0 ? 'up' : change < 0 ? 'down' : 'flat';
      const directionLabel = change > 0 ? 'Рост' : change < 0 ? 'Снижение' : 'Без изменений';
      const directionArrow = change > 0 ? '↑' : change < 0 ? '↓' : '';
      const changeSign = change > 0 ? '+' : '';
      const candleTime = Number(candle.time);
      const timeRange = `${new Date(candleTime * 1000).toLocaleTimeString('ru-RU', { hour:'2-digit', minute:'2-digit' })}–${new Date((candleTime + 300) * 1000).toLocaleTimeString('ru-RU', { hour:'2-digit', minute:'2-digit' })}`;
      const closeY = y(close);
      const x = xAt(index);

      candleElements.forEach((element, candleIndex) => element.classList.toggle('is-active', candleIndex === index));
      hoverGroup.setAttribute('visibility', 'visible');
      hoverLine.setAttribute('x1', String(x));
      hoverLine.setAttribute('x2', String(x));
      hoverDot.setAttribute('cx', String(x));
      hoverDot.setAttribute('cy', String(closeY));
      hoverDot.setAttribute('fill', direction === 'down' ? '#ef5264' : '#42bd76');
      if(index){
        segmentHighlight.setAttribute('visibility', 'visible');
        segmentHighlight.setAttribute('x1', String(xAt(index - 1)));
        segmentHighlight.setAttribute('y1', String(y(candles[index - 1].close)));
        segmentHighlight.setAttribute('x2', String(x));
        segmentHighlight.setAttribute('y2', String(closeY));
        segmentHighlight.style.color = direction === 'down' ? '#ef5264' : '#42bd76';
      } else {
        segmentHighlight.setAttribute('visibility', 'hidden');
      }

      tooltip.innerHTML = `
        <div class="udg-chart-tooltip-time">${timeRange} · 5 минут</div>
        <div class="udg-chart-tooltip-course">${formatChartPrice(close)} ¤ за 1 FC</div>
        <div class="udg-chart-tooltip-change ${direction}">${directionArrow} ${directionLabel}: ${changeSign}${formatChartPrice(change)} ¤ (${changeSign}${changePercent.toLocaleString('ru-RU', { maximumFractionDigits:2 })}%)</div>
        <div class="udg-chart-tooltip-ohlc">
          <span>Открытие <b>${formatChartPrice(candle.open)}</b></span>
          <span>Максимум <b>${formatChartPrice(candle.high)}</b></span>
          <span>Минимум <b>${formatChartPrice(candle.low)}</b></span>
          <span>Закрытие <b>${formatChartPrice(candle.close)}</b></span>
        </div>`;
      tooltip.classList.add('active');
      tooltip.setAttribute('aria-hidden', 'false');

      const svgRect = svg.getBoundingClientRect();
      const chartRect = chartEl.getBoundingClientRect();
      const pointX = chartEl.scrollLeft + svgRect.left - chartRect.left + x / width * svgRect.width;
      const pointY = svgRect.top - chartRect.top + closeY / height * svgRect.height;
      const tooltipWidth = tooltip.offsetWidth;
      const tooltipHeight = tooltip.offsetHeight;
      tooltip.style.left = `${Math.max(chartEl.scrollLeft + 8, Math.min(chartEl.scrollLeft + chartEl.clientWidth - tooltipWidth - 8, pointX + 14))}px`;
      tooltip.style.top = `${Math.max(8, Math.min(chartEl.clientHeight - tooltipHeight - 8, pointY > chartEl.clientHeight * .55 ? pointY - tooltipHeight - 12 : pointY + 12))}px`;
    });

    interactionArea.addEventListener('pointerleave', () => {
      candleElements.forEach(element => element.classList.remove('is-active'));
      hoverGroup.setAttribute('visibility', 'hidden');
      segmentHighlight.setAttribute('visibility', 'hidden');
      tooltip.classList.remove('active');
      tooltip.setAttribute('aria-hidden', 'true');
    });
  } catch(error){
    $('udgExchangePrice').textContent = 'Биржа недоступна';
    $('udgExchangeMeta').textContent = error.message || 'Ошибка загрузки';
    chartEl.innerHTML = '<div style="display:grid;place-items:center;height:100%;color:var(--muted);">Данные недоступны</div>';
  } finally {
    if(refreshButton){ refreshButton.disabled = false; refreshButton.textContent = '↻ Обновить курс'; }
  }
}

async function openExchangeTrade(side){
  if(!currentUser?.telegramLinked){
    showToastSafe('Для торговли сначала привяжите Telegram');
    return;
  }
  if(!exchangeMarketData){
    showToastSafe('Сначала загрузите актуальный курс');
    return;
  }
  exchangeTradeLimit = 10_000;
  const telegramId = currentUser.telegram_id || currentUser.id;
  try{
    const statusRes = await fetch(`${API}/api/subscriptions/status/${encodeURIComponent(telegramId)}`);
    const status = await statusRes.json();
    if(statusRes.ok && status.success) exchangeTradeLimit = status.pro ? 1_000_000 : status.plus ? 100_000 : 10_000;
  }catch(error){ console.warn('subscription lookup for exchange limit failed', error); }
  const tradeLimitText = exchangeTradeLimit.toLocaleString('ru-RU');
  const title = side === 'buy' ? 'Купить FernieCoins' : 'Продать FernieCoins';
  openModal(`
    <div class="modal-title" style="color:${side === 'buy' ? '#15945d' : '#d94352'};">${title}</div>
    <div style="color:var(--muted);font-size:.84rem;line-height:1.55;margin-bottom:1rem;">Курс: 1 FC = ${Number(exchangeMarketData.rate).toLocaleString('ru-RU')} ферников · комиссия ${String(exchangeMarketData.fee_percent).replace('.', ',')}%<br>\u041b\u0438\u043c\u0438\u0442 \u043f\u043e\u0434\u043f\u0438\u0441\u043a\u0438: ${tradeLimitText} FC</div>
    <label class="field-label" for="exchangeTradeAmount">Количество FC</label>
    <div class="exchange-trade-input-wrap">
      <input class="field-input exchange-trade-input" id="exchangeTradeAmount" type="number" min="1" max="${exchangeTradeLimit}" step="1" value="1" inputmode="numeric">
      <span class="exchange-trade-unit">FC</span>
    </div>
    <div class="exchange-trade-preview" id="exchangeTradePreview"></div>
    <div class="modal-actions">
      <button type="button" class="btn btn-outline" id="exchangeTradeCancel">Отмена</button>
      <button type="button" class="btn ${side === 'buy' ? 'btn-exchange-buy' : 'btn-exchange-sell'}" id="exchangeTradeSubmit">${side === 'buy' ? 'Купить FC' : 'Продать FC'}</button>
    </div>`);
  $('exchangeTradeCancel').addEventListener('click', closeModal);
  $('exchangeTradeAmount').addEventListener('input', () => updateExchangeTradePreview(side));
  $('exchangeTradeSubmit').addEventListener('click', () => submitExchangeTrade(side));
  updateExchangeTradePreview(side);
}

function updateExchangeTradePreview(side){
  const input = $('exchangeTradeAmount');
  const preview = $('exchangeTradePreview');
  if(!input || !preview || !exchangeMarketData) return;
  const amount = Number(input.value);
  if(!Number.isSafeInteger(amount) || amount <= 0){
    preview.textContent = 'Введите целое количество FC больше нуля.';
    return;
  }
  if(amount > exchangeTradeLimit){
    preview.textContent = `\u041b\u0438\u043c\u0438\u0442 \u0432\u0430\u0448\u0435\u0439 \u043f\u043e\u0434\u043f\u0438\u0441\u043a\u0438 \u2014 ${exchangeTradeLimit.toLocaleString('ru-RU')} FC \u0437\u0430 \u0441\u0434\u0435\u043b\u043a\u0443.`;
    return;
  }
  const fcReserve = BigInt(exchangeMarketData.fc_reserve || 0);
  const fernikReserve = BigInt(exchangeMarketData.fernik_reserve || 0);
  const fcAmount = BigInt(amount);
  if(side === 'buy' && fcAmount >= fcReserve){
    preview.textContent = 'В пуле недостаточно FC для такой покупки.';
    return;
  }
  const gross = side === 'buy'
    ? (fernikReserve * fcAmount + fcReserve - fcAmount - 1n) / (fcReserve - fcAmount)
    : fernikReserve * fcAmount / (fcReserve + fcAmount);
  const nextFcReserve = side === 'buy' ? fcReserve - fcAmount : fcReserve + fcAmount;
  const nextFernikReserve = side === 'buy' ? fernikReserve + gross : fernikReserve - gross;
  const nextRate = (nextFernikReserve + nextFcReserve / 2n) / nextFcReserve;
  const currentRate = BigInt(exchangeMarketData.rate || 0);
  if ((nextRate > currentRate ? nextRate - currentRate : currentRate - nextRate) * 10000n > currentRate * 250n) {
    preview.textContent = 'Сделка слишком сильно изменит курс. Уменьшите количество FC.';
    return;
  }
  const fee = (gross * 250n + 9999n) / 10000n;
  const total = side === 'buy' ? gross + fee : gross - fee;
  preview.innerHTML = `Комиссия: <b>${fee.toLocaleString('ru-RU')} ферников</b><br>${side === 'buy' ? 'К оплате' : 'К получению'}: <b>${total.toLocaleString('ru-RU')} ферников</b>`;
}

async function submitExchangeTrade(side){
  const amount = Number($('exchangeTradeAmount')?.value);
  if(!Number.isSafeInteger(amount) || amount <= 0 || amount > exchangeTradeLimit){
    const input = $('exchangeTradeAmount');
    const preview = $('exchangeTradePreview');
    if(preview) preview.innerHTML = `<span style="color:var(--red);font-weight:700;">\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043a\u043e\u043b\u0438\u0447\u0435\u0441\u0442\u0432\u043e FC \u043e\u0442 1 \u0434\u043e ${exchangeTradeLimit.toLocaleString('ru-RU')}.</span>`;
    input?.focus();
    return;
  }
  const transactionId = createTransactionId();
  showExchangeTransactionProgress(transactionId, side, amount);
  try{
    const res = await fetch(`${API}/api/exchange/trade`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({userId:currentUser.id,side,amount,transactionId})
    });
    const data = await res.json();
    const returnedId = /^[a-f\d]{32}$/i.test(data.transaction_id || '') ? data.transaction_id : transactionId;
    if(!res.ok || !data.success){
      showExchangeTransactionResult(returnedId, false, data.error || 'Недостаточно средств или операция недоступна.');
      loadUdgTransactions(true);
      return;
    }
    const details = `${side === 'buy' ? 'Куплено' : 'Продано'} ${Number(data.amount).toLocaleString('ru-RU')} FC по курсу ${Number(data.rate).toLocaleString('ru-RU')} ¤. Комиссия: ${Number(data.fee).toLocaleString('ru-RU')} ферников.`;
    showExchangeTransactionResult(returnedId, true, details);
    loadUdgBalance();
    loadUdgTransactions(true);
    void loadRecentExchangeTrades();
    loadExchangeMarket();
  } catch{
    let operation = null;
    try{
      const historyRes = await fetch(`${API}/api/exchange/transactions/${encodeURIComponent(currentUser.id)}`);
      const history = await historyRes.json();
      operation = history.transactions?.find(tx => tx.transaction_id === transactionId) || null;
    } catch{}
    if(operation?.status === 'success'){
      showExchangeTransactionResult(transactionId, true, `${side === 'buy' ? 'Покупка' : 'Продажа'} ${Number(operation.fc_amount).toLocaleString('ru-RU')} FC завершена.`);
      loadUdgBalance();
      void loadRecentExchangeTrades();
      loadExchangeMarket();
    } else if(operation){
      showExchangeTransactionResult(transactionId, false, operation.details || 'Операция отклонена.');
    } else {
      showExchangeTransactionResult(transactionId, false, 'Не удалось получить ответ сервера. Проверьте историю транзакций перед повторной попыткой.');
    }
    loadUdgTransactions(true);
  }
}

$('udgExchangeRefresh').addEventListener('click', () => loadExchangeMarket(true));
$('udgExchangeBuy').addEventListener('click', () => openExchangeTrade('buy'));
$('udgExchangeSell').addEventListener('click', () => openExchangeTrade('sell'));
setInterval(() => {
  const exchangeTabActive = document.querySelector('#section-udg .udgtab-panel.active')?.dataset.udgtabPanel === 'exchange';
  if(activeNavSection === 'udg' && exchangeTabActive) loadExchangeMarket();
}, 30000);

/* ---------- цепочка: боковые блоки сдвигаются "стрелкой" к активному/наведённому пункту ---------- */
function updateNavCascade(focusSection){
  if(window.matchMedia('(max-width:900px)').matches){
    document.querySelectorAll('.sidebar .nav-block').forEach(b => b.style.transform = '');
    return;
  }
  const all = Array.from(document.querySelectorAll('.sidebar .nav-block'));
  const visible = all.filter(b => getComputedStyle(b).display !== 'none');
  const focusIndex = visible.findIndex(b => b.dataset.section === focusSection);

  const PEAK = 16;   // максимальный сдвиг у активного/наведённого пункта (px)
  const STEP = 6;    // на сколько уменьшается сдвиг с каждым шагом от него

  visible.forEach((b, i) => {
    if(focusIndex === -1){
      b.style.transform = '';
      return;
    }
    const dist = Math.abs(i - focusIndex);
    const shift = Math.max(0, PEAK - dist * STEP);
    b.style.transform = shift ? `translateX(${shift}px)` : '';
  });
}

/* при наведении на любой пункт меню — временно подсвечиваем цепочку под курсором,
   при уходе курсора — возвращаем цепочку к реально открытому разделу */
function attachNavHoverCascade(){
  const sidebar = document.querySelector('.sidebar');
  if(!sidebar) return;
  sidebar.addEventListener('pointermove', event => {
    const navBlock = event.target.closest('.nav-block[data-section]');
    if(!navBlock || navBlock.dataset.section === hoveredNavSection) return;
    hoveredNavSection = navBlock.dataset.section;
    updateNavCascade(hoveredNavSection);
  });
  sidebar.addEventListener('pointerleave', () => {
    if(hoveredNavSection === null) return;
    hoveredNavSection = null;
    updateNavCascade(activeNavSection);
  });
}
attachNavHoverCascade();

/* ---------- мобильная нижняя панель: Главная / Меню / Профиль ---------- */
function openMobileMenu(){ document.body.classList.add('mobile-menu-open'); }
function closeMobileMenu(){ document.body.classList.remove('mobile-menu-open'); }
function positionMobileTabSlider(){
  const slider = $('mtabSlider');
  const active = document.querySelector('.mtab.active');
  const bar = $('mobileTabbar');
  if(!slider || !active || !bar) return;
  const barRect = bar.getBoundingClientRect();
  const btnRect = active.getBoundingClientRect();
  if(!btnRect.width) return;
  slider.style.width = btnRect.width + 'px';
  slider.style.transform = `translateX(${btnRect.left - barRect.left - 7}px)`;
}
function syncMobileTabbar(section){
  const primary = { overview:'home', profile:'profile' };
  setActiveMobileTab(primary[section] || 'menu');
}
function setActiveMobileTab(tab){
  document.querySelectorAll('.mtab').forEach(button => button.classList.toggle('active', button.dataset.mtab === tab));
  requestAnimationFrame(positionMobileTabSlider);
}
$('mtabHome').addEventListener('click', () => switchSection('overview'));
$('mtabProfile').addEventListener('click', () => switchSection('profile'));
$('mobileContentBack').addEventListener('click', () => {
  openMobileMenu();
  setActiveMobileTab('menu');
});
window.addEventListener('resize', () => requestAnimationFrame(positionMobileTabSlider));
$('mtabMenu').addEventListener('click', () => {
  setActiveMobileTab('menu');
  openMobileMenu();
});
$('mobileMenuCloseBtn').addEventListener('click', () => { closeMobileMenu(); syncMobileTabbar(activeNavSection); });

/* ---------- boot / verify session ---------- */
async function bootDashboard(){
  const raw = localStorage.getItem(STORE_KEY);
  if(!raw) return logout();
  const { userId, username, sessionToken } = JSON.parse(raw);
  if(!sessionToken) return logout();

  try{
    const res = await fetch(`${API}/api/verify-token`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ sessionToken })
    });
    const data = await res.json();
    if(!data.success) return logout();

    currentUser = {
      id: data.userId, username: data.username, role: data.role, sessionToken,
      telegramLinked: data.telegramLinked, telegram_id: data.telegram_id,
      avatar_url: data.avatarUrl || null, banner_url: data.bannerUrl || null,
      theme: data.theme || localStorage.getItem(THEME_STORE_KEY) || 'cream'
    };
    applyTheme(currentUser.theme);
    localStorage.setItem(THEME_STORE_KEY, currentUser.theme);

    renderProfile();
    $('auth-page').classList.remove('active');
    $('dash-page').classList.add('active');
    const chatWith = new URL(location.href).searchParams.get('chatWith');
    if(chatWith && /^\d+$/.test(chatWith)) openSocialChatFromLink(chatWith);
    else switchSection('overview');
  } catch(e){
    logout();
  }
}

function renderProfile(){
  const initial = (currentUser.username||'?')[0].toUpperCase();
  $('profileAvatar').textContent = initial;
  $('profileAvatar').style.backgroundImage = currentUser.avatar_url ? `url('${currentUser.avatar_url}')` : '';
  if(currentUser.avatar_url) $('profileAvatar').textContent = '';
  $('profileName').textContent = currentUser.username;
  $('ovUsername').textContent = currentUser.username;
  $('ovId').textContent = currentUser.id;
  $('ovRolePill').textContent = currentUser.role === 'admin' ? 'Администратор' : 'Пользователь';
  $('ovTgStatus').innerHTML = currentUser.telegramLinked || currentUser.telegram_id ? icon('check','ic')+'Привязан' : 'Не привязан';
  $('ovAvatar').textContent = initial;
  $('ovAvatar').style.backgroundImage = currentUser.avatar_url ? `url('${currentUser.avatar_url}')` : '';
  if(currentUser.avatar_url) $('ovAvatar').textContent = '';
  $('pfUsername').textContent = currentUser.username;
  $('pfId').textContent = currentUser.id;
  $('pfRole').textContent = currentUser.role === 'admin' ? 'Администратор' : 'Пользователь';
  $('pfTg').innerHTML = currentUser.telegramLinked ? icon('check','ic')+'Привязан' : 'Не привязан';
  $('adminNavGroup').style.display = currentUser.role === 'admin' ? 'flex' : 'none';

  $('pfHeadName').textContent = currentUser.username;
  $('pfBigAvatar').style.backgroundImage = currentUser.avatar_url ? `url('${currentUser.avatar_url}')` : '';
  $('pfBigAvatar').textContent = currentUser.avatar_url ? '' : initial;
  $('pfBannerWrap').classList.toggle('has-img', !!currentUser.banner_url);
  $('pfBannerWrap').style.backgroundImage = currentUser.banner_url ? `url('${currentUser.banner_url}')` : '';

  renderThemeSwatches();
}

/* ---------- свотчи тем в профиле ---------- */
function renderThemeSwatches(){
  const key = currentUser?.theme || localStorage.getItem(THEME_STORE_KEY) || 'cream';
  updateAppearanceSummary(key, getCurrentAccent(key));
}
function renderAppearanceThemes(){
  const current = document.documentElement.dataset.theme || 'cream';
  const accent = getCurrentAccent(current);
  const wrap = $('appearanceThemeSwatches');
  if(!wrap) return;
  wrap.innerHTML = Object.entries(THEME_PRESETS).map(([key, t]) => `
    <button type="button" class="theme-option${key===current?' active':''}" data-theme="${key}" role="radio" aria-checked="${key===current}" title="${t.label}">
      <span class="theme-preview" style="--tp-bg:${t.bg};--tp-card:${t.card};--tp-ink:${t.ink};--tp-muted:${t.muted};--tp-line:${t.line};--tp-accent:${accent};">
        <span class="tp-side"><i></i><i></i><i></i></span>
        <span class="tp-main">
          <span class="tp-card"><b></b><em></em></span>
          <span class="tp-card tp-card-sm"><b></b></span>
        </span>
        <span class="tp-check" aria-hidden="true"></span>
      </span>
      <span class="theme-name">${t.label}</span>
    </button>`).join('');
  wrap.querySelectorAll('.theme-option').forEach(sw => {
    sw.addEventListener('click', () => setProfileTheme(sw.dataset.theme));
  });
}
function renderAccentControls(){
  const wrap = $('appearanceAccentSwatches');
  if(!wrap) return;
  const current = getCurrentAccent();
  wrap.innerHTML = `<button type="button" class="appearance-accent-swatch${localStorage.getItem(ACCENT_STORE_KEY) ? '' : ' active'}" data-accent="" title="Цвет темы по умолчанию" aria-label="Цвет темы по умолчанию" style="--swatch:conic-gradient(#e27658,#d18b3e,#5b9870,#439a9b,#6285d6,#9874cf,#c76b9a,#e27658)"></button>` + ACCENT_SWATCHES.map(color => `
    <button type="button" class="appearance-accent-swatch${color.toLowerCase()===current.toLowerCase() && localStorage.getItem(ACCENT_STORE_KEY) ? ' active' : ''}" data-accent="${color}" title="${color}" aria-label="Акцентный цвет ${color}" style="--swatch:${color}"></button>`).join('');
  wrap.querySelectorAll('[data-accent]').forEach(swatch => swatch.addEventListener('click', () => setAccentColor(swatch.dataset.accent)));
  syncAppearanceAccentControls();
}
function hexToHsv(hex){
  const [r,g,b] = hex.slice(1).match(/.{2}/g).map(value => parseInt(value,16)/255);
  const max = Math.max(r,g,b), min = Math.min(r,g,b), delta = max-min;
  let hue = 0;
  if(delta){
    if(max===r) hue = 60*(((g-b)/delta)%6);
    else if(max===g) hue = 60*((b-r)/delta+2);
    else hue = 60*((r-g)/delta+4);
  }
  return { h:(hue+360)%360, s:max ? delta/max : 0, v:max };
}
function hsvToHex({h,s,v}){
  const chroma = v*s;
  const x = chroma*(1-Math.abs((h/60)%2-1));
  const offset = v-chroma;
  const rgb = h<60 ? [chroma,x,0] : h<120 ? [x,chroma,0] : h<180 ? [0,chroma,x] : h<240 ? [0,x,chroma] : h<300 ? [x,0,chroma] : [chroma,0,x];
  return '#'+rgb.map(value => Math.round((value+offset)*255).toString(16).padStart(2,'0')).join('');
}
let appearanceColorHsv = {h:0,s:0,v:0};
function syncAppearanceAccentControls(){
  const current = getCurrentAccent();
  const stored = localStorage.getItem(ACCENT_STORE_KEY);
  const toggle = $('appearancePickerToggle');
  const wrap = $('appearanceAccentSwatches');
  if(!toggle || !wrap) return;
  appearanceColorHsv = hexToHsv(current);
  toggle.style.setProperty('--swatch',current);
  $('appearanceAccentValue').textContent = current.toUpperCase();
  $('appearanceHexInput').value = current.toUpperCase();
  $('appearancePickerColor').style.background = current;
  $('appearanceSaturationPad').style.setProperty('--picker-hue',appearanceColorHsv.h);
  $('appearancePickerCursor').style.left = `${appearanceColorHsv.s*100}%`;
  $('appearancePickerCursor').style.top = `${(1-appearanceColorHsv.v)*100}%`;
  $('appearanceHueThumb').style.top = `${(1-appearanceColorHsv.h/360)*100}%`;
  $('appearanceHueRail').setAttribute('aria-valuenow',String(Math.round(appearanceColorHsv.h)));
  $('appearanceSaturationPad').setAttribute('aria-valuetext',`${Math.round(appearanceColorHsv.s*100)}% насыщенности, ${Math.round(appearanceColorHsv.v*100)}% яркости`);
  wrap.querySelectorAll('[data-accent]').forEach(swatch => {
    const active = stored ? swatch.dataset.accent.toLowerCase()===current.toLowerCase() : swatch.dataset.accent==='';
    swatch.classList.toggle('active',active);
    swatch.setAttribute('aria-pressed',String(active));
  });
}
function setupCustomAccentPicker(){
  const pad = $('appearanceSaturationPad');
  const hueRail = $('appearanceHueRail');
  const popover = $('appearancePickerPopover');
  const toggle = $('appearancePickerToggle');
  const updateFromPointer = (element,event) => {
    const rect = element.getBoundingClientRect();
    const ratio = Math.max(0,Math.min(1,(event.clientY-rect.top)/rect.height));
    if(element===pad){
      appearanceColorHsv.s = Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width));
      appearanceColorHsv.v = 1-ratio;
    } else appearanceColorHsv.h = (1-ratio)*360;
    setAccentColor(hsvToHex(appearanceColorHsv));
  };
  toggle.addEventListener('click',() => {
    popover.hidden = !popover.hidden;
    toggle.setAttribute('aria-expanded',String(!popover.hidden));
  });
  [pad,hueRail].forEach(element => {
    element.addEventListener('pointerdown',event => {
      event.preventDefault();
      element.setPointerCapture(event.pointerId);
      updateFromPointer(element,event);
    });
    element.addEventListener('pointermove',event => {
      if(event.buttons) updateFromPointer(element,event);
    });
    element.addEventListener('keydown',event => {
      const step = event.shiftKey ? .1 : .02;
      if(element===pad){
        if(event.key==='ArrowRight') appearanceColorHsv.s = Math.min(1,appearanceColorHsv.s+step);
        else if(event.key==='ArrowLeft') appearanceColorHsv.s = Math.max(0,appearanceColorHsv.s-step);
        else if(event.key==='ArrowUp') appearanceColorHsv.v = Math.min(1,appearanceColorHsv.v+step);
        else if(event.key==='ArrowDown') appearanceColorHsv.v = Math.max(0,appearanceColorHsv.v-step);
        else return;
      } else {
        if(event.key==='ArrowUp' || event.key==='ArrowRight') appearanceColorHsv.h = (appearanceColorHsv.h+1)%360;
        else if(event.key==='ArrowDown' || event.key==='ArrowLeft') appearanceColorHsv.h = (appearanceColorHsv.h+359)%360;
        else return;
      }
      event.preventDefault();
      setAccentColor(hsvToHex(appearanceColorHsv));
    });
  });
  $('appearanceHexInput').addEventListener('input',event => {
    if(isValidAccent(event.target.value)) setAccentColor(event.target.value);
  });
  $('appearanceHexInput').addEventListener('change',event => {
    if(!isValidAccent(event.target.value)) syncAppearanceAccentControls();
  });
  $('appearancePickerReset').addEventListener('click',() => setAccentColor(''));
}
function openAppearanceSettings(){
  openModal(`
    <div class="appearance-head">
      <div class="appearance-heading"><span class="appearance-heading-icon" aria-hidden="true"><svg class="appearance-art-icon" viewBox="0 0 32 32"><path d="M16 3.8C9.2 3.8 3.8 8.7 3.8 15c0 6.4 5.1 11.5 11.5 11.5h2.2a3 3 0 0 0 2.1-5.1 1.6 1.6 0 0 1 1.1-2.7h2.1a5.4 5.4 0 0 0 5.4-5.4C28.2 8.1 22.8 3.8 16 3.8Z"/><circle cx="10" cy="14" r="1.15"/><circle cx="13.5" cy="9.5" r="1.15"/><circle cx="19" cy="9" r="1.15"/><path d="m18 19.2 7.3-7.3a1.85 1.85 0 0 1 2.6 2.6l-7.3 7.3-3.2.7.6-3.3Z"/><path d="m18 19.2 2.6 2.6"/></svg></span><div><div class="appearance-eyebrow">Персонализация</div><h2 class="appearance-modal-title">Оформление</h2></div></div>
      <button type="button" class="appearance-close" id="appearanceCloseBtn" aria-label="Закрыть">×</button>
    </div>
    <p class="appearance-intro">Настройте внешний вид FernieID: выберите готовую тему и подберите акцентный цвет для кнопок и важных элементов.</p>
    <section class="appearance-section">
      <div class="appearance-section-head"><div><div class="appearance-section-title">Темы интерфейса</div><div class="appearance-section-note">Выбор применяется сразу</div></div></div>
      <div class="theme-grid appearance-theme-grid" id="appearanceThemeSwatches" role="radiogroup" aria-label="Темы интерфейса"></div>
    </section>
    <section class="appearance-section">
      <div class="appearance-section-head"><div><div class="appearance-section-title">Акцентный цвет</div><div class="appearance-section-note">Цвет ссылок, кнопок и выделений</div></div></div>
      <div class="appearance-accent-layout">
        <button type="button" class="appearance-color-picker" id="appearancePickerToggle" aria-label="Открыть палитру своего цвета" aria-expanded="false">✦</button>
        <div class="appearance-accent-copy"><strong>Свой цвет</strong><span>Нажмите на палитру или выберите готовый оттенок</span></div>
        <span class="appearance-accent-value" id="appearanceAccentValue">#B64F3F</span>
      </div>
      <div class="appearance-picker-popover" id="appearancePickerPopover" hidden>
        <div class="appearance-picker-head"><strong>Настройте оттенок</strong><span>Изменения применяются сразу</span></div>
        <div class="appearance-picker-controls">
          <div class="appearance-saturation-pad" id="appearanceSaturationPad" role="slider" tabindex="0" aria-label="Насыщенность и яркость" aria-valuemin="0" aria-valuemax="100"><span class="appearance-picker-cursor" id="appearancePickerCursor"></span></div>
          <div class="appearance-hue-rail" id="appearanceHueRail" role="slider" tabindex="0" aria-label="Цветовой тон" aria-valuemin="0" aria-valuemax="360"><span class="appearance-hue-thumb" id="appearanceHueThumb"></span></div>
        </div>
        <div class="appearance-picker-footer">
          <span class="appearance-picker-color" id="appearancePickerColor" aria-hidden="true"></span>
          <label class="appearance-hex-field">HEX<input type="text" id="appearanceHexInput" value="#B64F3F" maxlength="7" spellcheck="false" autocomplete="off" aria-label="HEX-код цвета"></label>
          <button type="button" class="appearance-picker-reset" id="appearancePickerReset">По теме</button>
        </div>
      </div>
      <div class="appearance-accent-swatches" id="appearanceAccentSwatches" aria-label="Готовые акцентные цвета"></div>
    </section>
    <section class="appearance-section">
      <div class="appearance-section-head"><div><div class="appearance-section-title">Зимнее настроение</div><div class="appearance-section-note">Падающий снег и сугробы на карточках</div></div></div>
      <div class="appearance-switch-row">
        <div class="appearance-switch-copy"><strong>Снег и сугробы</strong><span>Украшает интерфейс снежинками. По умолчанию выключено</span></div>
        <button type="button" class="appearance-switch" id="appearanceSnowSwitch" role="switch" aria-checked="false" aria-label="Снег и сугробы"></button>
      </div>
    </section>
    <div class="appearance-live-preview"><div class="appearance-live-copy"><strong>Так будет выглядеть акцент</strong><span>Изменения уже применены к интерфейсу</span></div><button type="button" class="appearance-live-button">Пример кнопки</button></div>
    <div class="appearance-modal-actions"><button type="button" class="btn btn-dark" id="appearanceDoneBtn">Готово</button></div>
  `);
  $('genericModal').classList.add('appearance-modal-active');
  renderAppearanceThemes();
  renderAccentControls();
  $('appearanceCloseBtn').addEventListener('click', closeModal);
  $('appearanceDoneBtn').addEventListener('click', closeModal);
  setupCustomAccentPicker();
  const snowSw = $('appearanceSnowSwitch');
  snowSw.setAttribute('aria-checked', isSnowEnabled() ? 'true' : 'false');
  snowSw.addEventListener('click', () => {
    const next = !isSnowEnabled();
    setSnowEnabled(next);
    snowSw.setAttribute('aria-checked', next ? 'true' : 'false');
  });
}
$('pfAppearanceBtn').addEventListener('click', openAppearanceSettings);


/* ================= Снег и сугробы ================= */
const SNOW_STORE_KEY = 'fid_snow';
const SNOW_SELECTOR = '.panel,.hero-panel,.modal-box';
function isSnowEnabled(){ try{ return localStorage.getItem(SNOW_STORE_KEY) === '1'; }catch(e){ return false; } }
let snowGradId = 0;
function snowDriftSvg(w){
  const W = Math.max(140, Math.min(1400, Math.round(w || 420)));
  const H = 32, top = 13, sc = W < 260 ? .75 : 1, id = 'sg' + (++snowGradId);
  const pts = []; let x = 0;
  while(x < W){ pts.push(x); x += 14 + Math.random()*22; }
  pts.push(W);
  const edge = Math.min(56, W*.2);
  const topY = [], botY = [];
  pts.forEach((px, i) => {
    const d = Math.min(px, W-px), k = Math.min(1, d/edge), tp = k*k*(3-2*k);
    let t = (11 + Math.random()*8) * sc;
    if(Math.random() < .25) t += (5 + Math.random()*6) * sc;
    const lift = (3 + Math.random()*4) * sc;
    topY.push(top - lift*tp);
    botY.push(top + Math.max(1.6, t*tp));
  });
  const f = n => n.toFixed(1);
  const curve = (xs, ys) => {
    let d = '';
    for(let i=0;i<xs.length-1;i++){
      const i0 = Math.max(0,i-1), i3 = Math.min(xs.length-1,i+2);
      d += `C${f(xs[i]+(xs[i+1]-xs[i0])/6)} ${f(ys[i]+(ys[i+1]-ys[i0])/6)} ${f(xs[i+1]-(xs[i3]-xs[i])/6)} ${f(ys[i+1]-(ys[i3]-ys[i])/6)} ${f(xs[i+1])} ${f(ys[i+1])}`;
    }
    return d;
  };
  const rx = pts.slice().reverse(), rb = botY.slice().reverse();
  const body = `M${f(pts[0])} ${f(topY[0])}${curve(pts, topY)}L${f(rx[0])} ${f(rb[0])}${curve(rx, rb)}Z`;
  const under = `M${f(pts[0])} ${f(botY[0])}${curve(pts, botY)}`;
  const hi = `M${f(pts[0])} ${f(topY[0]-.4)}${curve(pts, topY.map(v => v-.4))}`;
  let blobs = '';
  for(let i=0;i<Math.round(W/90);i++){
    const bx = edge + Math.random()*(W-2*edge);
    blobs += `<ellipse cx="${f(bx)}" cy="${f(top+2)}" rx="${f(7+Math.random()*12)}" ry="${f(2.5+Math.random()*2)}" fill="#fff" opacity=".75"/>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#eaf2fa"/><stop offset="1" stop-color="#b5cbe0"/></linearGradient></defs>`+
    `<path d="${body}" fill="url(#${id})" stroke="#e4eef8" stroke-width="2.4" stroke-linejoin="round"/>${blobs}`+
    `<path d="${under}" fill="none" stroke="#8fb0d0" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`+
    `<path d="${hi}" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
}
const Snow = (() => {
  let layer = null, observer = null, themeObs = null;
  function updateTone(){
    const hex = (getComputedStyle(document.documentElement).getPropertyValue('--bg') || '').trim();
    const m = /^#([\da-f]{6})$/i.exec(hex);
    let light = false;
    if(m){ const n = parseInt(m[1],16); light = (0.299*(n>>16) + 0.587*((n>>8)&255) + 0.114*(n&255)) > 150; }
    document.body.classList.toggle('snow-light', light);
  }
  function build(){
    layer = document.createElement('div'); layer.className = 'snow-layer'; layer.setAttribute('aria-hidden','true');
    const count = Math.max(26, Math.min(70, Math.round(innerWidth*innerHeight/16000)));
    const frag = document.createDocumentFragment();
    for(let i=0;i<count;i++){
      const star = Math.random() < .16;
      const el = document.createElement('i');
      el.className = 'snowflake' + (star ? ' star' : '');
      const size = star ? 7 + Math.random()*6 : 2 + Math.random()*3.5;
      const dur = 9 + Math.random()*13;
      el.style.cssText = `--x:${(Math.random()*100).toFixed(1)}%;--s:${size.toFixed(1)}px;--o:${(.4+Math.random()*.55).toFixed(2)};` +
        `--d:${dur.toFixed(1)}s;--dl:${(-Math.random()*dur).toFixed(1)}s;--w:${((Math.random()-.5)*60).toFixed(0)}px;` +
        `--sp:${(5+Math.random()*7).toFixed(1)}s;--y:${(Math.random()*100).toFixed(0)}vh;`;
      el.appendChild(document.createElement('b'));
      frag.appendChild(el);
    }
    layer.appendChild(frag);
    document.body.appendChild(layer);
  }
  function addCaps(root){
    const list = [];
    if(root.nodeType === 1 && root.matches && root.matches(SNOW_SELECTOR)) list.push(root);
    if(root.querySelectorAll) root.querySelectorAll(SNOW_SELECTOR).forEach(el => list.push(el));
    list.forEach(el => {
      if(el.querySelector(':scope > .snow-cap')) return;
      if(el.parentElement && el.parentElement.closest(SNOW_SELECTOR)) return;
      if(getComputedStyle(el).position === 'static') el.style.position = 'relative';
      const c = document.createElement('span'); c.className = 'snow-cap'; c.setAttribute('aria-hidden','true');
      c.innerHTML = snowDriftSvg(el.offsetWidth);
      el.insertBefore(c, el.firstChild);
    });
  }
  function start(){
    if(!layer) build();
    document.body.classList.add('snow-on');
    updateTone();
    themeObs = themeObs || new MutationObserver(updateTone);
    themeObs.observe(document.documentElement, {attributes:true, attributeFilter:['data-theme','style']});
    addCaps(document.body);
    observer = observer || new MutationObserver(muts => {
      for(const m of muts) m.addedNodes.forEach(n => { if(n.nodeType === 1 && !n.classList.contains('snow-cap') && !n.classList.contains('snow-layer')) addCaps(n); });
    });
    observer.observe(document.body, {childList:true, subtree:true});
  }
  function stop(){
    if(observer) observer.disconnect();
    if(themeObs) themeObs.disconnect();
    document.body.classList.remove('snow-on','snow-light');
    document.querySelectorAll('.snow-cap').forEach(n => n.remove());
  }
  return { start, stop };
})();
function setSnowEnabled(on){
  try{ localStorage.setItem(SNOW_STORE_KEY, on ? '1' : '0'); }catch(e){}
  if(on) Snow.start(); else Snow.stop();
}
if(isSnowEnabled()) Snow.start();

/* ---------- загрузка аватара / баннера ---------- */
function fileToDataUrl(file){
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ---------- сжатие фото перед отправкой (чтобы не упираться в лимит тела запроса и не таскать лишние мегабайты с телефона) ---------- */
function compressImageForPost(file, maxDim = 1600, quality = 0.82){
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if(width > maxDim || height > maxDim){
        if(width >= height){ height = Math.round(height * (maxDim / width)); width = maxDim; }
        else { width = Math.round(width * (maxDim / height)); height = maxDim; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width; canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);
      // PNG со скруглёнными углами/прозрачностью не пережимаем в JPEG, чтобы не потерять альфу
      const isPng = /png/i.test(file.type);
      const mime = isPng ? 'image/png' : 'image/jpeg';
      resolve(canvas.toDataURL(mime, quality));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Не удалось прочитать изображение')); };
    img.src = url;
  });
}

$('pfAvatarEditBtn').addEventListener('click', () => $('pfAvatarInput').click());
$('pfBannerEditBtn').addEventListener('click', () => $('pfBannerInput').click());

$('pfAvatarInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if(!file || !currentUser) return;
  if(file.size > 5*1024*1024){ showToastSafe('Файл слишком большой (макс. 5МБ)'); return; }
  const dataUrl = await fileToDataUrl(file);
  const btn = $('pfAvatarEditBtn'); // визуально не блокируем, просто ждём
  try{
    const res = await fetch(`${API}/api/profile/avatar`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ userId: currentUser.id, imageBase64: dataUrl })
    });
    const data = await res.json();
    if(data.success){
      currentUser.avatar_url = data.avatarUrl;
      renderProfile();
    } else { showToastSafe(data.error || 'Не удалось загрузить аватар'); }
  } catch(err){ showToastSafe('Ошибка соединения'); }
});

$('pfBannerInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if(!file || !currentUser) return;
  if(file.size > 8*1024*1024){ showToastSafe('Файл слишком большой (макс. 8МБ)'); return; }
  const dataUrl = await fileToDataUrl(file);
  try{
    const res = await fetch(`${API}/api/profile/banner`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ userId: currentUser.id, imageBase64: dataUrl })
    });
    const data = await res.json();
    if(data.success){
      currentUser.banner_url = data.bannerUrl;
      renderProfile();
    } else { showToastSafe(data.error || 'Не удалось загрузить баннер'); }
  } catch(err){ showToastSafe('Ошибка соединения'); }
});

function showToastSafe(msg){
  const stack = $('toastStack');
  if(!stack) return;
  const text = String(msg || '').trim();
  if(!text) return;
  const isError = /ошиб|не удалось|недоступ|отказ|слишком|некоррект|нет доступа/i.test(text);
  const toast = document.createElement('div');
  toast.className = `toast-card${isError ? ' error' : ''}`;
  toast.setAttribute('role', isError ? 'alert' : 'status');
  toast.style.setProperty('--toast-duration', '3.4s');
  const mark = document.createElement('span');
  mark.className = 'toast-mark';
  mark.textContent = isError ? '!' : '✓';
  const copy = document.createElement('span');
  copy.className = 'toast-copy';
  copy.textContent = text;
  const close = document.createElement('button');
  close.className = 'toast-close';
  close.type = 'button';
  close.setAttribute('aria-label', 'Закрыть уведомление');
  close.textContent = '×';
  const progress = document.createElement('span');
  progress.className = 'toast-progress';
  toast.append(mark, copy, close, progress);
  stack.appendChild(toast);

  const dismiss = () => {
    if(!toast.isConnected) return;
    toast.style.animation = 'toastOut .18s ease both';
    toast.addEventListener('animationend', () => toast.remove(), { once:true });
    setTimeout(() => toast.remove(), 220);
  };
  close.addEventListener('click', dismiss);
  setTimeout(dismiss, 3400);
  while(stack.children.length > 4) stack.firstElementChild.remove();
}

/* ---------- section data loaders ---------- */
const loaded = {};
async function loadSectionData(name){
  if(!currentUser) return;
  if(name === 'overview') return loadOverviewSubscription();
  if(name === 'udg') {
    loadExchangeMarket();
    return;
  }
  if(name === 'recap') return loadYearlyRecapSection();
  if(name === 'subscription') return loadSubscription();
  if(name === 'social') return loadSocial();
  if(name === 'security') return loadSecurity();
  if(name === 'tickets') return loadTickets();
  if(name === 'mytickets') return loadMyTickets();
  if(name === 'adminapply') return loadAdminApplyPage();
  if(name === 'apikeys') return loadApiKeys();
  if(name === 'admin' && currentUser.role === 'admin') return loadAdmin();
  if(name === 'admintickets' && currentUser.role === 'admin') return loadAdminTicketsList();
  if(name === 'adminapplies' && currentUser.role === 'admin') return loadAdminAppliesList();
}

let yearlyRecapData = null;
let yearlyRecapSlides = [];
let yearlyRecapIndex = 0;
let yearlyRecapLoading = false;
let yearlyRecapCounterFrames = [];

function loadYearlyRecapSection(){
  if(!currentUser) return;
  const linked = hasTelegramLinked();
  $('recapNickname').textContent = currentUser.username || 'NickName';
  $('recapViewerNickname').textContent = currentUser.username || '';
  $('recapWelcome').hidden = !linked;
  $('recapUnlinked').hidden = linked;
  $('recapCover').hidden = false;
  $('recapViewer').hidden = true;
  $('recapError').hidden = true;
  $('recapDataNote').textContent = yearlyRecapData?.note || 'Статистика собирается с момента запуска системы итогов и может быть неполной.';
  if(window.anime && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const cover = $('recapWelcome');
    anime.remove(cover);
    anime({ targets:cover, opacity:[0,1], translateY:[16,0], scale:[.985,1], duration:620, easing:'easeOutExpo' });
  }
}

function recapNumber(value){
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.trunc(number)) : 0;
}

function buildYearlyRecapSlides(data){
  const stats = data.stats || {};
  const duels = data.duels || {};
  const debts = data.debts || {};
  const birthdays = data.birthdays || {};
  const weather = data.weather || {};
  const chats = Array.isArray(data.active_chats) ? data.active_chats : [];
  const cities = Array.isArray(weather.cities) ? weather.cities : [];
  const birthdayChats = Array.isArray(birthdays.top) ? birthdays.top : [];
  const actions = Array.isArray(data.relationships?.actions) ? data.relationships.actions : [];
  const relationshipPartner = String(data.relationships?.longest_partner || '').trim();
  const metrics = (rows) => rows.map(([label, value, unit = '']) => ({ label, value:recapNumber(value), unit }));
  const amount = value => recapNumber(value).toLocaleString('ru-RU');
  const casinoNet = Math.trunc(Number(stats.casino_won || 0) - Number(stats.casino_lost || 0));
  const casinoNetText = `${casinoNet >= 0 ? '+' : '−'}${Math.abs(casinoNet).toLocaleString('ru-RU')} ¤`;
  const relCount = recapNumber(data.relationships?.uses);
  return [
    {
      skin:'casino', glyph:'🎰', kicker:'Глава 1 · Казино', title:'Год на красном.', copy:'Каждая ставка — отдельная история.',
      hero:{ value:stats.casino_games, label:'игр сыграно в казино' },
      metrics:metrics([['Побед',stats.casino_wins,'раз'],['Поражений',stats.casino_losses,'раз']])
    },
    {
      skin:'neon', glyph:'🎲', kicker:'Глава 1 · Ставки и куш', title:'Вот это размах.', copy:'Сколько денег прошло через твой стол за год.',
      metrics:metrics([['Поставлено',stats.casino_bet_total,'¤'],['Выиграно',stats.casino_won,'¤'],['Проиграно',stats.casino_lost,'¤']]),
      highlight:{ label:'Итог казино за год', value:casinoNetText }
    },
    {
      skin:'chats', glyph:'💬', kicker:'Глава 2 · Чаты', title:'Где кипела жизнь.', copy:'Самые активные чаты из тех, где бот собирал статистику.',
      metrics:metrics([['Активных чатов',chats.length,'чатов']]),
      list:chats.slice(0,4).map(chat => ({ title:chat.title, value:recapNumber(chat.messages), suffix:'сообщ.' })),
      empty:'Пока нет сохранённой активности в чатах за этот год.'
    },
    {
      skin:'economy', glyph:'💰', kicker:'Глава 3 · Ферники', title:'Деньги были в движении.', copy:'Заработок и переводы, которые меняли твой баланс.',
      hero:{ value:stats.money_earned, unit:'¤', label:'заработано за год' },
      metrics:metrics([['Получено переводами',stats.money_received,'¤'],['Отправлено',stats.money_sent,'¤']])
    },
    {
      skin:'ledger', glyph:'🏛️', kicker:'Глава 3 · Администрация', title:'Рука администрации.', copy:'Выдачи и изъятия, которые тоже повлияли на баланс.',
      metrics:metrics([['Выдано администрацией',stats.money_granted,'¤'],['Изъято',stats.money_confiscated,'¤']])
    },
    {
      skin:'seeds', glyph:'🌱', kicker:'Глава 4 · Семена', title:'Урожайный год.', copy:'Сколько семян выросло, пришло и ушло дальше.',
      hero:{ value:stats.seeds_earned, label:'семян заработано' },
      metrics:metrics([['Получено',stats.seeds_received,'🌱'],['Отправлено',stats.seeds_sent,'🌱']])
    },
    {
      skin:'fc', glyph:'💎', kicker:'Глава 4 · FC', title:'FC в обороте.', copy:'Заработок и переводы во второй валюте.',
      hero:{ value:stats.fc_earned, unit:'FC', label:'заработано за год' },
      metrics:metrics([['Получено',stats.fc_received,'FC'],['Отправлено',stats.fc_sent,'FC']])
    },
    {
      skin:'debts', glyph:'🤝', kicker:'Глава 5 · Займы', title:'Давать и брать в долг.', copy:'Кому ты помог и кто помог тебе.',
      metrics:[], details:[
        { title:'Займы выданные', cells:[['Количество',recapNumber(debts.given)],['Сумма',`${amount(debts.amount_given)} ¤`]] },
        { title:'Займы полученные', cells:[['Количество',recapNumber(debts.taken)],['Сумма',`${amount(debts.amount_taken)} ¤`]] },
      ]
    },
    {
      skin:'ai', glyph:'🤖', kicker:'Глава 6 · AI', title:'Ты звал AI.', copy:'Сколько раз за год ты спрашивал совета у бота.',
      hero:{ value:stats.ai_requests, label:'запросов к AI' },
      metrics:metrics([['Проверок погоды',weather.uses,'раз']])
    },
    {
      skin:'sky', glyph:'🌤️', kicker:'Глава 6 · Погода', title:'Любимые города.', copy:'Для каких городов ты чаще всего смотрел прогноз.',
      metrics:[], list:cities.slice(0,3).map(city => ({ title:city.name, value:recapNumber(city.requests), suffix:'прогн.' })),
      empty:'Городов для прогноза в статистике пока нет.'
    },
    {
      skin:'farm', glyph:'🌾', kicker:'Глава 6 · Ритм года', title:'Всё по расписанию.', copy:'Фарм и PayDay — твоя ежедневная привычка.',
      metrics:metrics([['Сборов фарма',stats.farm_claims,'раз'],['PayDay',stats.paydays,'раз']])
    },
    {
      skin:'duel', glyph:'⚔️', kicker:'Глава 7 · Дуэли', title:'Один на один.', copy:'Соперники, риск и характер.',
      hero:{ value:duels.games, label:'дуэлей сыграно' },
      metrics:metrics([['Побед',duels.wins,'раз'],['Поражений',duels.losses,'раз'],['Ничьих',duels.draws,'раз']])
    },
    {
      skin:'heist', glyph:'🕶️', kicker:'Глава 7 · Ограбления', title:'Ты шёл ва-банк.', copy:'Рискованные дела и то, чем они закончились.',
      hero:{ value:stats.robbery_stolen, unit:'¤', label:'украдено за год' },
      metrics:metrics([['Попыток',stats.robbery_attempts,'раз'],['Успешно',stats.robbery_successes,'раз'],['Неудачно',stats.robbery_failures,'раз']])
    },
    {
      skin:'law', glyph:'🛡️', kicker:'Глава 8 · Модерация', title:'Порядок тоже часть истории.', copy:'Сколько раз правила коснулись тебя или ты следил за ними сам.',
      metrics:metrics([
        ['Мутов за год',recapNumber(stats.mutes_issued)+recapNumber(stats.mutes_received)+recapNumber(stats.mutes_removed),''],
        ['Банов за год',recapNumber(stats.bans_issued)+recapNumber(stats.bans_received)+recapNumber(stats.bans_removed),''],
        ['Варнов за год',recapNumber(stats.warns_issued)+recapNumber(stats.warns_received)+recapNumber(stats.warns_removed),''],
      ])
    },
    {
      skin:'law', glyph:'📋', kicker:'Глава 8 · В деталях', title:'Кто, кого и сколько.', copy:'Выдал, получил и снял — по каждому наказанию.',
      metrics:[], details:[
        { title:'Муты', cells:[['Выдал',recapNumber(stats.mutes_issued)],['Получил',recapNumber(stats.mutes_received)],['Снял',recapNumber(stats.mutes_removed)]] },
        { title:'Баны', cells:[['Выдал',recapNumber(stats.bans_issued)],['Получил',recapNumber(stats.bans_received)],['Снял',recapNumber(stats.bans_removed)]] },
        { title:'Варны', cells:[['Выдал',recapNumber(stats.warns_issued)],['Получил',recapNumber(stats.warns_received)],['Снял',recapNumber(stats.warns_removed)]] },
      ]
    },
    {
      skin:'family', glyph:'💍', kicker:'Глава 9 · Семья', title:'Истории не только в игре.', copy:'Новые главы, которые появились в течение года.',
      metrics:metrics([['Браков',stats.marriages,'раз'],['Разводов',stats.divorces,'раз'],['Детей родилось',stats.children_born,''],['Детей сдано',stats.children_surrendered,'']])
    },
    {
      skin:'love', glyph:'💞', kicker:'Глава 9 · Отношения', title:'Дольше всех.', copy:'Самая длинная история из твоего года.',
      hero:{ value:stats.marriage_longest_seconds, duration:true, partner:relationshipPartner, label:'самые долгие отношения' },
      metrics:[]
    },
    {
      skin:'love', glyph:'💌', kicker:'Глава 9 · Действия', title:'Что вы делали чаще всего.', copy:'Любимые действия из раздела отношений.',
      metrics:metrics([['Действий в отношениях',relCount,'раз']]),
      list:actions.slice(0,3).map(action => ({ title:action.name, value:recapNumber(action.uses), suffix:'раз' })),
      empty:'Действий в разделе отношений пока нет в сохранённой статистике.'
    },
    {
      skin:'birthday', glyph:'🎂', kicker:'Тебя помнят · финал', title:'Это был твой 2026.', copy:'Спасибо, что был частью FernieX. Забирай эту историю с собой в следующий год.',
      metrics:metrics([['Чатов отметили твой день рождения',birthdays.chat_count,''],['Упоминаний',birthdays.mentions,'раз']]),
      list:birthdayChats.slice(0,3).map(chat => ({ title:chat.title, value:recapNumber(chat.mentions), suffix:'упом.' })),
      empty:'Пусть следующий год принесёт ещё больше историй.'
    }
  ];
}

function formatRecapDuration(value){
  let seconds = recapNumber(value);
  const days = Math.floor(seconds / 86400);
  seconds %= 86400;
  const hours = Math.floor(seconds / 3600);
  const parts = [];
  if(days) parts.push(`${days} дн.`);
  if(hours || !parts.length) parts.push(`${hours} ч.`);
  return parts.join(' ');
}

function makeRecapMetric(metric){
  const card = document.createElement('div');
  card.className = 'recap-metric';
  const value = document.createElement('span');
  value.className = 'recap-metric-value';
  value.dataset.count = String(metric.value);
  value.dataset.unit = metric.unit || '';
  if(`${metric.value.toLocaleString('ru-RU')} ${metric.unit || ''}`.trim().length > 7) value.classList.add('compact');
  value.textContent = `0${metric.unit ? ` ${metric.unit}` : ''}`;
  const label = document.createElement('span');
  label.className = 'recap-metric-label';
  label.textContent = metric.label;
  card.append(value,label);
  return card;
}

function animateRecapCounters(container){
  yearlyRecapCounterFrames.forEach(cancelAnimationFrame);
  yearlyRecapCounterFrames = [];
  const values = [...container.querySelectorAll('[data-count],[data-duration-count]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  values.forEach((element,index) => {
    const isDuration = element.hasAttribute('data-duration-count');
    const target = recapNumber(isDuration ? element.dataset.durationCount : element.dataset.count);
    const unit = element.dataset.unit || '';
    const print = value => isDuration
      ? formatRecapDuration(value)
      : `${Math.max(0,Math.round(value)).toLocaleString('ru-RU')}${unit ? ` ${unit}` : ''}`;
    if(reduceMotion || !target){ element.textContent = print(target); return; }
    const started = performance.now() + index * 75;
    const duration = target <= 20
      ? Math.min(1500,Math.max(560,target*90))
      : Math.min(1150,Math.max(560,Math.log10(target+1)*320));
    let previousText = element.textContent;
    let displayedValue = 0;
    const tick = now => {
      const elapsed = now-started;
      if(elapsed < 0){
        yearlyRecapCounterFrames.push(requestAnimationFrame(tick));
        return;
      }
      const progress = Math.min(1,elapsed/duration);
      const eased = 1-Math.pow(1-progress,3);
      let value = target*eased;
      if(!isDuration && target <= 20){
        displayedValue = Math.min(target,Math.max(displayedValue,Math.min(Math.floor(target*progress),displayedValue+1)));
        value = displayedValue;
      }
      const nextText = print(progress === 1 && (isDuration || target > 20) ? target : value);
      if(nextText !== previousText){
        element.textContent = nextText;
        previousText = nextText;
      }
      if(progress < 1 || (!isDuration && target <= 20 && displayedValue < target))
        yearlyRecapCounterFrames.push(requestAnimationFrame(tick));
    };
    yearlyRecapCounterFrames.push(requestAnimationFrame(tick));
  });
}

function animateRecapSlide(slide){
  const elements = [...slide.querySelectorAll('.recap-slide-kicker,.recap-slide-title,.recap-slide-copy,.recap-metric,.recap-hero,.recap-detail-card,.recap-highlight,.recap-top-row,.recap-empty-note')];
  if(!elements.length || !window.anime || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  anime.remove(elements);
  anime.set(elements,{opacity:0,translateY:15,rotate:0});
  anime({targets:elements,opacity:[0,1],translateY:[15,0],delay:anime.stagger(65),duration:570,easing:'easeOutExpo'});
}

function renderRecapPageIndicator(){
  const indicator = $('recapPageIndicator');
  indicator.replaceChildren();
  const count = document.createElement('span');
  count.className = 'recap-page-count';
  count.textContent = `${String(yearlyRecapIndex+1).padStart(2,'0')} / ${String(yearlyRecapSlides.length).padStart(2,'0')}`;
  const track = document.createElement('span');
  track.className = 'recap-page-track';
  track.setAttribute('aria-hidden','true');
  yearlyRecapSlides.forEach((_slide,index) => {
    const dot = document.createElement('span');
    dot.className = `recap-page-dot${index===yearlyRecapIndex?' active':''}`;
    track.appendChild(dot);
  });
  indicator.append(count,track);
  $('recapPrevBtn').disabled = yearlyRecapIndex === 0;
  $('recapNextBtn').disabled = yearlyRecapIndex === yearlyRecapSlides.length-1;
}

function renderRecapSlide(index){
  if(!yearlyRecapSlides.length) return;
  yearlyRecapIndex = Math.max(0,Math.min(index,yearlyRecapSlides.length-1));
  const slideData = yearlyRecapSlides[yearlyRecapIndex];
  const slide = document.createElement('article');
  slide.className = 'recap-slide';
  slide.dataset.skin = slideData.skin;
  const head = document.createElement('header');
  head.className = 'recap-slide-head';
  const kicker = document.createElement('div');
  kicker.className = 'recap-slide-kicker';
  kicker.textContent = slideData.kicker;
  const title = document.createElement('h2');
  title.className = 'recap-slide-title';
  title.textContent = slideData.title;
  const copy = document.createElement('p');
  copy.className = 'recap-slide-copy';
  copy.textContent = slideData.copy;
  head.append(kicker,title,copy);
  if(slideData.glyph){
    const glyph = document.createElement('span');
    glyph.className = 'recap-glyph';
    glyph.setAttribute('aria-hidden','true');
    glyph.textContent = slideData.glyph;
    slide.appendChild(glyph);
  }
  let heroBox = null;
  if(slideData.hero){
    heroBox = document.createElement('div');
      heroBox.className = slideData.hero.duration ? 'recap-hero recap-love-story' : 'recap-hero';
      if(slideData.hero.duration){
        const eyebrow = document.createElement('span');
        eyebrow.className = 'recap-love-caption';
        eyebrow.textContent = 'Самая долгая история';
        heroBox.appendChild(eyebrow);
      }
    const heroValue = document.createElement('span');
      heroValue.className = slideData.hero.duration ? 'recap-love-duration' : 'recap-hero-value';
    const unit = slideData.hero.unit || '';
    if(slideData.hero.duration){
      const duration = recapNumber(slideData.hero.value);
      heroValue.dataset.durationCount = String(duration);
      heroValue.textContent = '0 ч.';
      if(formatRecapDuration(duration).length > 9) heroValue.classList.add('long');
    } else if(slideData.hero.text !== undefined){
      heroValue.textContent = slideData.hero.text;
      if(slideData.hero.text.length > 9) heroValue.classList.add('long');
    } else {
      const num = recapNumber(slideData.hero.value);
      heroValue.dataset.count = String(num);
      heroValue.dataset.unit = unit;
      if(`${num.toLocaleString('ru-RU')} ${unit}`.trim().length > 9) heroValue.classList.add('long');
      heroValue.textContent = `0${unit ? ` ${unit}` : ''}`;
    }
    const heroLabel = document.createElement('span');
    heroLabel.className = 'recap-hero-label';
    heroLabel.textContent = slideData.hero.label || '';
    heroBox.append(heroValue,heroLabel);
    if(slideData.hero.partner){
      const rule = document.createElement('span');
      rule.className = 'recap-love-rule';
      const couple = document.createElement('div');
      couple.className = 'recap-love-couple';
      const avatars = document.createElement('span');
      avatars.className = 'recap-love-avatars';
      const selfAvatar = document.createElement('span');
      selfAvatar.className = 'recap-love-avatar';
      selfAvatar.textContent = 'Я';
      const partnerAvatar = document.createElement('span');
      partnerAvatar.className = 'recap-love-avatar';
      partnerAvatar.textContent = Array.from(slideData.hero.partner.trim())[0]?.toLocaleUpperCase('ru') || '•';
      avatars.append(selfAvatar,partnerAvatar);
      const person = document.createElement('span');
      person.className = 'recap-love-person';
      const personLabel = document.createElement('span');
      personLabel.textContent = 'Вместе с';
      const personName = document.createElement('strong');
      personName.textContent = slideData.hero.partner;
      person.append(personLabel,personName);
      couple.append(avatars,person);
      heroBox.append(rule,couple);
    } else if(slideData.hero.duration){
      const rule = document.createElement('span');
      rule.className = 'recap-love-rule';
      const partner = document.createElement('span');
      partner.className = 'recap-love-partner';
      partner.textContent = 'Имя партнёра для этой истории не сохранилось';
      heroBox.append(rule,partner);
    }
  }
  const grid = document.createElement('div');
  grid.className = 'recap-metric-grid';
  slideData.metrics.forEach(metric => grid.appendChild(makeRecapMetric(metric)));
  slide.append(head);
  if(heroBox) slide.appendChild(heroBox);
  if(slideData.metrics.length) slide.appendChild(grid);
  if(slideData.details?.length){
    const details = document.createElement('div');
    details.className = 'recap-details';
    slideData.details.forEach(item => {
      const card = document.createElement('div');
      card.className = 'recap-detail-card';
      const dTitle = document.createElement('div');
      dTitle.className = 'recap-detail-title';
      dTitle.textContent = item.title;
      const cells = document.createElement('div');
      cells.className = 'recap-detail-cells';
      cells.style.setProperty('--cols', String(item.cells.length));
      item.cells.forEach(([name,val]) => {
        const cell = document.createElement('div');
        cell.className = 'recap-detail-cell';
        const cName = document.createElement('span');
        cName.textContent = name;
        const cVal = document.createElement('strong');
        cVal.textContent = typeof val === 'number' ? val.toLocaleString('ru-RU') : String(val);
        cell.append(cName,cVal);
        cells.appendChild(cell);
      });
      card.append(dTitle,cells);
      details.appendChild(card);
    });
    slide.appendChild(details);
  }
  if(slideData.highlight){
    const hl = document.createElement('div');
    hl.className = 'recap-highlight';
    const hlLabel = document.createElement('span');
    hlLabel.textContent = slideData.highlight.label;
    const hlValue = document.createElement('strong');
    hlValue.textContent = slideData.highlight.value;
    hl.append(hlLabel,hlValue);
    slide.appendChild(hl);
  }
  if(slideData.list?.length){
    const list = document.createElement('div');
    list.className = 'recap-top-list';
    slideData.list.forEach((row,index) => {
      const item = document.createElement('div');
      item.className = 'recap-top-row';
      item.style.animationDelay = `${index*70}ms`;
      const rank = document.createElement('span');
      rank.className = 'recap-top-rank';
      rank.textContent = String(index+1).padStart(2,'0');
      const label = document.createElement('span');
      label.className = 'recap-top-title';
      label.textContent = row.title;
      const value = document.createElement('span');
      value.className = 'recap-top-count';
      value.textContent = `${recapNumber(row.value).toLocaleString('ru-RU')} ${row.suffix || ''}`.trim();
      item.append(rank,label,value);
      list.appendChild(item);
    });
    slide.appendChild(list);
  } else if(slideData.empty){
    const empty = document.createElement('p');
    empty.className = 'recap-empty-note';
    empty.textContent = slideData.empty;
    slide.appendChild(empty);
  }
  $('recapSlideMount').replaceChildren(slide);
  renderRecapPageIndicator();
  animateRecapCounters(slide);
  animateRecapSlide(slide);
}

async function startYearlyRecap(){
  if(yearlyRecapLoading) return;
  if(!hasTelegramLinked()){
    loadYearlyRecapSection();
    return;
  }
  yearlyRecapLoading = true;
  const button = $('recapStartBtn');
  button.disabled = true;
  button.querySelector('span:first-child').textContent = 'Готовим историю…';
  $('recapError').hidden = true;
  try{
    if(!yearlyRecapData){
      const response = await fetch(`${API}/api/yearly-results/2026`, {
        headers:{Authorization:`Bearer ${currentUser.sessionToken}`}
      });
      const data = await response.json();
      if(response.status === 409){
        currentUser.telegramLinked = false;
        currentUser.telegram_id = null;
        loadYearlyRecapSection();
        return;
      }
      if(!response.ok || !data.success) throw new Error(data.error || 'Не удалось загрузить итоги');
      yearlyRecapData = data;
      yearlyRecapSlides = buildYearlyRecapSlides(data);
      $('recapDataNote').textContent = data.note || 'Статистика может быть неполной.';
    }
    $('recapCover').hidden = true;
    $('recapViewer').hidden = false;
    renderRecapSlide(0);
  } catch(error){
    const box = $('recapError');
    box.textContent = error.message || 'Не удалось загрузить итоги. Попробуйте ещё раз.';
    box.hidden = false;
  } finally{
    yearlyRecapLoading = false;
    button.disabled = false;
    button.querySelector('span:first-child').textContent = 'Смотреть итоги';
  }
}

async function loadOverviewSubscription(){
  const title = $('overviewSubscriptionTitle');
  const description = $('overviewSubscriptionDesc');
  const card = $('overviewSubscriptionCard');
  if(!title || !description || !card || !currentUser) return;
  title.textContent = 'Проверяем подписку…';
  description.textContent = 'Получаем актуальный статус аккаунта';
  try{
    const [fpRes, proRes] = await Promise.all([
      fetch(`${API}/api/fernieplus/${encodeURIComponent(currentUser.id)}`),
      fetch(`${API}/api/fernieplus/pro/${encodeURIComponent(currentUser.id)}`)
    ]);
    const [fp, pro] = await Promise.all([fpRes.json(), proRes.json()]);
    const tier = pro.active ? 'pro' : fp.active ? 'plus' : 'none';
    card.dataset.tier = tier;
    if(tier === 'pro'){
      title.textContent = 'Fernie+ Pro активна';
      description.textContent = 'Полный доступ к возможностям Fernie+ и Pro.';
    } else if(tier === 'plus'){
      title.textContent = 'Fernie+ активна';
      description.textContent = 'Дополнительные функции и оформление профиля доступны.';
    } else {
      title.textContent = 'Подписка не оформлена';
      description.textContent = hasTelegramLinked()
        ? 'Открой раздел, чтобы выбрать Fernie+ или Fernie+ Pro.'
        : 'Привяжи Telegram, чтобы оформить подписку и включить возможности бота.';
    }
  } catch{
    card.dataset.tier = 'unknown';
    title.textContent = 'Статус подписки недоступен';
    description.textContent = 'Нажми, чтобы открыть управление подпиской.';
  }
}

async function loadUdgBalance(){
  const balanceEl = $('udgBalanceValue');
  if(!balanceEl || !currentUser) return;
  balanceEl.textContent = 'Загрузка…';
  try{
    const res = await fetch(`${API}/api/dc/${encodeURIComponent(currentUser.id)}`);
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось загрузить баланс');
    const balance = Number(data.dc);
    if(!Number.isFinite(balance)) throw new Error('Сервер вернул некорректный баланс');
    balanceEl.textContent = `${balance.toLocaleString('ru-RU')} FC`;
  } catch(error){
    balanceEl.textContent = error.message === 'Telegram не привязан' ? 'Привяжите Telegram' : 'Баланс недоступен';
  }
}

let udgMarketCache = [];
let udgInventoryCache = [];

function setUdgMarketFilterOptions(id, emptyLabel, values, selectedValue){
  const select = $(id);
  if(!select) return;
  const options = [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
  select.innerHTML = `<option value="">${emptyLabel}</option>${options.map(value =>
    `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`
  ).join('')}`;
  if(options.includes(selectedValue)) select.value = selectedValue;
}

function renderUdgMarketControls(){
  setUdgMarketFilterOptions('udgMarketCollection', 'Все коллекции', udgMarketCache.map(item => item.collection_name || 'UDG'), $('udgMarketCollection')?.value || '');
  setUdgMarketFilterOptions('udgMarketModel', 'Все модели', udgMarketCache.map(item => item.model_name || item.gift_id), $('udgMarketModel')?.value || '');
  setUdgMarketFilterOptions('udgMarketBackground', 'Все фоны', udgMarketCache.map(item => item.background_name || item.background_id), $('udgMarketBackground')?.value || '');
}

function getFilteredUdgMarket(){
  const query = ($('udgMarketSearch')?.value || '').trim().toLocaleLowerCase('ru');
  const collection = $('udgMarketCollection')?.value || '';
  const model = $('udgMarketModel')?.value || '';
  const background = $('udgMarketBackground')?.value || '';
  const sort = $('udgMarketSort')?.value || 'newest';
  const items = udgMarketCache.filter(item => {
    const itemCollection = item.collection_name || 'UDG';
    const itemModel = item.model_name || item.gift_id || '';
    const itemBackground = item.background_name || item.background_id || '';
    const searchable = [
      itemModel, item.gift_id, itemCollection, itemBackground, item.background_id,
      item.symbol_name, item.uid, item.owner_username
    ].filter(Boolean).join(' ').toLocaleLowerCase('ru');
    return (!query || searchable.includes(query))
      && (!collection || itemCollection === collection)
      && (!model || itemModel === model)
      && (!background || itemBackground === background);
  });
  const compareText = (left, right) => String(left || '').localeCompare(String(right || ''), 'ru', { sensitivity:'base' });
  items.sort((left, right) => {
    if(sort === 'price-asc') return Number(left.price) - Number(right.price);
    if(sort === 'price-desc') return Number(right.price) - Number(left.price);
    if(sort === 'model-asc') return compareText(left.model_name || left.gift_id, right.model_name || right.gift_id);
    if(sort === 'collection-asc') return compareText(left.collection_name, right.collection_name);
    if(sort === 'background-asc') return compareText(left.background_name || left.background_id, right.background_name || right.background_id);
    return Number(right.listed_at || 0) - Number(left.listed_at || 0);
  });
  return items;
}

function renderFilteredUdgMarket(){
  const results = getFilteredUdgMarket();
  const count = $('udgMarketCount');
  const clearButton = $('udgMarketClear');
  if(count) count.textContent = `Показано ${results.length} из ${udgMarketCache.length} подарков`;
  if(clearButton){
    clearButton.hidden = !($('udgMarketSearch')?.value || $('udgMarketCollection')?.value || $('udgMarketModel')?.value || $('udgMarketBackground')?.value || $('udgMarketSort')?.value !== 'newest');
  }
  if(!results.length && udgMarketCache.length){
    $('udgMarketBody').innerHTML = '<div class="empty-box"><div class="title">Ничего не найдено</div><div class="desc">Измени запрос или сбрось фильтры рынка.</div></div>';
    return;
  }
  renderUdgGiftGrid(results);
}

['udgMarketCollection', 'udgMarketModel', 'udgMarketBackground', 'udgMarketSort'].forEach(id => {
  $(id).addEventListener('change', renderFilteredUdgMarket);
});
$('udgMarketSearch').addEventListener('input', renderFilteredUdgMarket);
$('udgMarketClear').addEventListener('click', () => {
  $('udgMarketSearch').value = '';
  $('udgMarketCollection').value = '';
  $('udgMarketModel').value = '';
  $('udgMarketBackground').value = '';
  $('udgMarketSort').value = 'newest';
  renderFilteredUdgMarket();
});

function udgGiftTitle(item){
  return item.model_name || item.gift_id || 'Подарок UDG';
}

function udgGiftArt(item, detail = false){
  const image = item.image_url
    ? `<img src="${escapeHtml(item.image_url)}" alt="${escapeHtml(udgGiftTitle(item))}" loading="lazy">`
    : `<span class="udg-gift-no-image">${escapeHtml((udgGiftTitle(item)[0] || 'G').toUpperCase())}</span>`;
  const background = item.background_url ? `--gift-background:url('${escapeHtml(item.background_url)}')` : '';
  return `<div class="${detail ? 'udg-gift-detail-art' : 'udg-gift-art'}" style="${background}">${image}</div>`;
}

function renderUdgGiftCard(item, inventory = false){
  const title = escapeHtml(udgGiftTitle(item));
  const collection = escapeHtml(item.collection_name || 'UDG');
  const backgroundName = escapeHtml(item.background_name || item.background_id);
  const owner = inventory ? '' : `<div class="udg-gift-card-meta">Владелец: ${escapeHtml(item.owner_username || 'Пользователь')}</div>`;
  const action = inventory
    ? item.listed
      ? `<button type="button" class="btn btn-outline" data-open-udg-gift="${escapeHtml(item.uid)}">Цена</button><button type="button" class="btn btn-outline" data-toggle-udg-listing="${escapeHtml(item.uid)}">Снять</button>`
      : `<button type="button" class="btn btn-dark" data-toggle-udg-listing="${escapeHtml(item.uid)}">На рынок</button>`
    : `<button type="button" class="btn btn-dark" data-open-udg-gift="${escapeHtml(item.uid)}">Подробнее</button>`;
  return `<article class="udg-gift-card">
    <button type="button" class="udg-gift-art" style="${item.background_url ? `--gift-background:url('${escapeHtml(item.background_url)}')` : ''}" data-open-udg-gift="${escapeHtml(item.uid)}" aria-label="Открыть ${title}">
      ${item.image_url ? `<img src="${escapeHtml(item.image_url)}" alt="${title}" loading="lazy">` : `<span class="udg-gift-no-image">${escapeHtml((udgGiftTitle(item)[0] || 'G').toUpperCase())}</span>`}
    </button>
    <div class="udg-gift-card-body">
      <div class="udg-gift-card-name">${title}</div>
      <div class="udg-gift-card-meta">${collection} · ${backgroundName}</div>
      ${owner}
      <div class="udg-gift-card-bottom"><div class="udg-gift-card-price">${Number(item.price).toLocaleString('ru-RU')} <span>FC</span></div>${item.listed ? '<span class="udg-gift-market-badge">НА РЫНКЕ</span>' : ''}</div>
      ${inventory && item.listed ? `<div class="udg-gift-price-reference">Рыночный ориентир: ${Number(item.market_price ?? item.price).toLocaleString('ru-RU')} FC</div>` : ''}
      <div class="udg-gift-card-actions">${action}</div>
    </div>
  </article>`;
}

function renderUdgGiftGrid(items, inventory = false){
  const container = $(inventory ? 'udgInventoryBody' : 'udgMarketBody');
  if(!items.length){
    container.innerHTML = `<div class="empty-box"><div class="udg-inventory-icon"><i class="cico cico-cards"></i></div><div class="title">${inventory ? 'У тебя пока нет подарков' : 'На рынке пока нет подарков'}</div><div class="desc">${inventory ? 'Полученные подарки появятся здесь. Их можно будет выставить на рынок.' : 'Владельцы подарков смогут выставлять их здесь на продажу.'}</div></div>`;
    return;
  }
  container.innerHTML = `<div class="udg-gift-grid">${items.map(item => renderUdgGiftCard(item, inventory)).join('')}</div>`;
  container.querySelectorAll('[data-open-udg-gift]').forEach(button => {
    button.addEventListener('click', () => openUdgGiftDetails(button.dataset.openUdgGift, inventory));
  });
  container.querySelectorAll('[data-toggle-udg-listing]').forEach(button => {
    button.addEventListener('click', () => toggleUdgGiftListing(button.dataset.toggleUdgListing));
  });
}

async function loadUdgMarket(showLoading = false){
  const container = $('udgMarketBody');
  if(showLoading || !udgMarketCache.length) container.innerHTML = '<div class="loader">Загрузка рынка…</div>';
  try{
    const res = await fetch(`${API}/api/udg/market`);
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Рынок временно недоступен');
    udgMarketCache = Array.isArray(data.items) ? data.items : [];
    renderUdgMarketControls();
    renderFilteredUdgMarket();
  } catch(error){
    container.innerHTML = `<div class="empty-box"><div class="title">Не удалось загрузить рынок</div><div class="desc">${escapeHtml(error.message || 'Ошибка соединения')}</div></div>`;
  }
}

async function loadUdgInventory(){
  const container = $('udgInventoryBody');
  if(!container || !currentUser) return;
  container.innerHTML = '<div class="loader">Загрузка инвентаря…</div>';
  try{
    const res = await fetch(`${API}/api/udg/inventory/${encodeURIComponent(currentUser.id)}`);
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось загрузить подарки');
    udgInventoryCache = Array.isArray(data.items) ? data.items : [];
    socialProfileGiftCache.set(String(currentUser.id), udgInventoryCache);
    renderUdgGiftGrid(udgInventoryCache, true);
  } catch(error){
    container.innerHTML = `<div class="empty-box"><div class="title">Инвентарь недоступен</div><div class="desc">${escapeHtml(error.message || 'Ошибка загрузки')}</div></div>`;
  }
}

function udgGiftDetailRows(item){
  const rows = [
    ['Коллекция', item.collection_name || 'UDG'],
    ['Модель', item.model_name || item.gift_id],
    ['Фон', item.background_name || item.background_id],
    item.symbol_name ? ['Символ', item.symbol_name] : null,
    ['UID подарка', item.uid],
    ['Рыночный ориентир', `${Number(item.market_price ?? item.price).toLocaleString('ru-RU')} FC`],
    ['Цена объявления', item.listed ? `${Number(item.listing_price ?? item.price).toLocaleString('ru-RU')} FC` : 'Не выставлен']
  ].filter(Boolean);
  return rows.map(([label, value]) => `<div class="udg-gift-detail-row"><span class="udg-gift-detail-label">${escapeHtml(label)}</span><span class="udg-gift-detail-value${label === 'Цена объявления' ? ' price' : ''}">${escapeHtml(value)}</span></div>`).join('');
}

function openUdgGiftDetails(uid, inventory = false, gift = null){
  const item = gift || (inventory ? udgInventoryCache : udgMarketCache).find(candidate => String(candidate.uid) === String(uid));
  if(!item) return;
  const isOwner = String(item.owner_user_id) === String(currentUser?.id);
  openModal(`<div class="udg-gift-detail">
    ${udgGiftArt(item, true)}
    <div class="udg-gift-detail-title">${escapeHtml(udgGiftTitle(item))}</div>
    <div class="udg-gift-detail-uid">UID ${escapeHtml(item.uid)}</div>
    <div class="udg-gift-detail-actions">
      ${inventory ? item.listed ? '<button type="button" class="btn btn-dark" id="udgGiftDetailPrice">Изменить цену</button><button type="button" class="btn btn-outline" id="udgGiftDetailListing">Снять с рынка</button>' : '<button type="button" class="btn btn-dark" id="udgGiftDetailListing">Выставить на рынок</button>' : isOwner ? '<span class="pill">Твой подарок</span>' : item.listed ? '<button type="button" class="btn btn-exchange-buy" id="udgGiftDetailBuy">Купить</button>' : '<span class="pill">В коллекции</span>'}
      ${inventory && !item.listed ? '<button type="button" class="btn btn-outline" id="udgGiftDetailTransfer">Передать</button>' : ''}
      <button type="button" class="btn btn-outline" id="udgGiftShare">Поделиться</button>
    </div>
    <div class="udg-gift-detail-rows">${udgGiftDetailRows(item)}</div>
    <div class="udg-gift-market-note">Рыночная цена пересчитывается раз в 12 часов. Оплата и расчёт только в FernieCoins.</div>
  </div>`);
  $('udgGiftShare').addEventListener('click', async () => {
    const title = udgGiftTitle(item);
    const shareOrigin = ['http:', 'https:'].includes(location.protocol) ? location.origin : API;
    const shareUrl = new URL(`/udggift.html?uid=${encodeURIComponent(item.uid)}`, shareOrigin).toString();
    const previewArt = item.image_url
      ? `<img src="${escapeHtml(item.image_url)}" alt="">`
      : `<span>${escapeHtml((title[0] || 'G').toUpperCase())}</span>`;
    openModal(`
      <div class="modal-title">Поделиться подарком</div>
      <div class="udg-share-preview">
        <div class="udg-share-art" style="${item.background_url ? `--gift-background:url('${escapeHtml(item.background_url)}')` : ''}">${previewArt}</div>
        <div class="udg-share-copy">
          <div class="udg-share-title">${escapeHtml(title)}</div>
          <div class="udg-share-subtitle">${Number(item.price).toLocaleString('ru-RU')} FC · UID ${escapeHtml(item.uid)}</div>
        </div>
      </div>
      <input class="udg-share-link" id="udgShareLink" type="text" value="${escapeHtml(shareUrl)}" readonly aria-label="Ссылка на подарок">
      <div class="udg-share-actions">
        <button type="button" class="btn btn-dark" id="udgShareCopy">Копировать ссылку</button>
        <button type="button" class="btn btn-outline" id="udgShareTelegram">Отправить в Telegram</button>
      </div>
      <div class="udg-share-hint">Ссылка откроет страницу подарка с изображением и информацией о нём.</div>`);
    $('udgShareLink').addEventListener('click', event => event.currentTarget.select());
    $('udgShareCopy').addEventListener('click', async () => {
      if(await copyUdgTransactionId(shareUrl)){
        $('udgShareCopy').textContent = 'Ссылка скопирована';
        showToastSafe('Ссылка на подарок скопирована');
      } else {
        $('udgShareLink').focus();
        $('udgShareLink').select();
        showToastSafe('Выделили ссылку — скопируйте её вручную');
      }
    });
    $('udgShareTelegram').addEventListener('click', () => {
      const shareText = `${title} · ${Number(item.price).toLocaleString('ru-RU')} FC`;
      window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`, '_blank', 'noopener');
    });
  });
  const buyButton = $('udgGiftDetailBuy');
  if(buyButton) buyButton.addEventListener('click', () => buyUdgGift(item));
  const listingButton = $('udgGiftDetailListing');
  if(listingButton) listingButton.addEventListener('click', () => toggleUdgGiftListing(item.uid));
  const priceButton = $('udgGiftDetailPrice');
  if(priceButton) priceButton.addEventListener('click', () => openUdgListingPriceModal(item.uid));
  const transferButton = $('udgGiftDetailTransfer');
  if(transferButton) transferButton.addEventListener('click', () => openUdgGiftTransferRecipientModal(item));
}

function openUdgGiftTransferRecipientModal(gift){
  openModal(`<div class="modal-title">Передать подарок</div>
    <div class="panel-sub" style="margin:-.55rem 0 1rem;">${escapeHtml(udgGiftTitle(gift))} · найди получателя по нику</div>
    <div class="chat-modal-search"><input class="field-input" id="udgGiftRecipientSearch" type="search" placeholder="Введите ник пользователя" autocomplete="off" aria-label="Поиск получателя подарка"></div>
    <div class="chat-search-results" id="udgGiftRecipientResults"><div class="chat-search-empty">Начните вводить ник получателя</div></div>
    <div id="udgGiftRecipientSelected"></div>`);
  const input = $('udgGiftRecipientSearch');
  const results = $('udgGiftRecipientResults');
  const selected = $('udgGiftRecipientSelected');
  let timer = null;
  let sequence = 0;
  let selectedUser = null;
  input.focus();

  const renderSelected = () => {
    if(!selectedUser){ selected.innerHTML = ''; return; }
    selected.innerHTML = `<div class="udg-gift-transfer-recipient"><span>Получатель</span><strong>${escapeHtml(selectedUser.username)}</strong><button type="button" class="btn btn-dark btn-sm" id="udgGiftTransferStart">Передать подарок</button></div>`;
    $('udgGiftTransferStart').addEventListener('click', async event => {
      const button = event.currentTarget;
      setBtnLoading(button, true, 'Передать подарок');
      try{
        const data = await socialChatRequest('/api/udg/transfer/send-code', {
          method:'POST', body:JSON.stringify({ uid:gift.uid, recipientId:selectedUser.id })
        });
        openUdgGiftTransferCodeModal(gift, selectedUser, data.challengeId);
      } catch(error){
        showToastSafe(error.message || 'Не удалось отправить код');
        if(button.isConnected) setBtnLoading(button, false, 'Передать подарок');
      }
    });
  };

  input.addEventListener('input', () => {
    clearTimeout(timer);
    selectedUser = null;
    renderSelected();
    const query = input.value.trim();
    const requestId = ++sequence;
    if(!query){ results.innerHTML = '<div class="chat-search-empty">Начните вводить ник получателя</div>'; return; }
    results.innerHTML = '<div class="loader">Ищем пользователей…</div>';
    timer = setTimeout(async () => {
      try{
        const data = await socialChatRequest(`/api/social/chat-users?q=${encodeURIComponent(query)}`);
        if(requestId !== sequence || !results.isConnected) return;
        const users = data.users || [];
        if(!users.length){ results.innerHTML = '<div class="chat-search-empty">Пользователи не найдены</div>'; return; }
        results.innerHTML = users.map((user, index) => `<div class="chat-search-row">
          ${socialChatAvatar(user)}<span class="chat-row-name">${escapeHtml(user.username)}</span>
          <button type="button" class="btn btn-outline btn-sm" data-choose-gift-recipient="${index}">Выбрать</button>
        </div>`).join('');
        results.querySelectorAll('[data-choose-gift-recipient]').forEach(button => {
          button.addEventListener('click', () => {
            selectedUser = users[Number(button.dataset.chooseGiftRecipient)];
            renderSelected();
          });
        });
      } catch(error){
        if(requestId === sequence) results.innerHTML = `<div class="chat-search-empty">${escapeHtml(error.message || 'Ошибка поиска')}</div>`;
      }
    }, 250);
  });
}

function openUdgGiftTransferCodeModal(gift, recipient, challengeId){
  openModal(`<div class="modal-title">Подтвердите передачу</div>
    <div class="panel-sub" style="margin:-.55rem 0 1rem;">Отправили 6-значный код в ваш привязанный Telegram. Он действует 10 минут.</div>
    <label class="field-label" for="udgGiftTransferCode">Код из Telegram</label>
    <input class="field-input login-otp-digit" id="udgGiftTransferCode" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" placeholder="000000" aria-label="Шестизначный код подтверждения">
    <div class="form-msg" id="udgGiftTransferMessage"></div>
    <div class="modal-actions">
      <button type="button" class="btn btn-outline" id="udgGiftTransferCancel">Отмена</button>
      <button type="button" class="btn btn-dark" id="udgGiftTransferConfirm">Передать подарок</button>
    </div>`);
  const input = $('udgGiftTransferCode');
  const button = $('udgGiftTransferConfirm');
  const message = $('udgGiftTransferMessage');
  $('udgGiftTransferCancel').addEventListener('click', closeModal);
  input.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(0, 6); });
  input.focus();

  const confirm = async () => {
    if(!/^\d{6}$/.test(input.value)){
      message.textContent = 'Введите 6 цифр из сообщения бота';
      input.focus();
      return;
    }
    setBtnLoading(button, true, 'Передать подарок');
    message.textContent = '';
    try{
      const data = await socialChatRequest('/api/udg/transfer/confirm', {
        method:'POST', body:JSON.stringify({ challengeId, code:input.value })
      });
      udgInventoryCache = udgInventoryCache.filter(item => String(item.uid) !== String(gift.uid));
      socialProfileGiftCache.set(String(currentUser.id), udgInventoryCache);
      closeModal();
      if(data.warning) showToastSafe(data.warning);
      document.querySelector('#section-social .tab-btn[data-soctab="chat"]')?.click();
      await openSocialChat(data.conversation.id, data.partner || recipient);
    } catch(error){
      message.textContent = error.message || 'Не удалось передать подарок';
      setBtnLoading(button, false, 'Передать подарок');
    }
  };

  button.addEventListener('click', confirm);
  input.addEventListener('keydown', event => { if(event.key === 'Enter') confirm(); });
}

async function toggleUdgGiftListing(uid){
  const item = udgInventoryCache.find(gift => String(gift.uid) === String(uid));
  if(!item || !currentUser) return;
  if(!item.listed){ openUdgListingPriceModal(uid); return; }
  try{
    const res = await fetch(`${API}/api/udg/market/list`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ userId:currentUser.id, uid, listed:false })
    });
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось изменить объявление');
    closeModal();
    await Promise.all([loadUdgInventory(), loadUdgMarket(true)]);
    showToastSafe(data.listed ? 'Подарок выставлен на рынок' : 'Подарок снят с рынка');
  } catch(error){
    showToastSafe(error.message || 'Ошибка связи с сервером');
  }
}

function openUdgListingPriceModal(uid){
  const item = udgInventoryCache.find(gift => String(gift.uid) === String(uid));
  if(!item || !currentUser) return;
  const marketPrice = Number(item.market_price ?? item.price);
  const minimum = Number(item.min_price ?? Math.max(1, Math.ceil(marketPrice * .7)));
  const maximum = Number(item.max_price ?? Math.max(minimum, Math.floor(marketPrice * 1.3)));
  const startingPrice = Number(item.listing_price || item.price || marketPrice);
  openModal(`
    <div class="modal-title">${item.listed ? 'Изменить цену подарка' : 'Выставить подарок'}</div>
    <div class="panel-sub" style="margin:-.55rem 0 1rem;">${escapeHtml(udgGiftTitle(item))} · UID ${escapeHtml(item.uid)}</div>
    <div class="udg-price-range">Рыночный ориентир: <b>${marketPrice.toLocaleString('ru-RU')} FC</b><br>Можно установить от <b>${minimum.toLocaleString('ru-RU')}</b> до <b>${maximum.toLocaleString('ru-RU')} FC</b> (70–130% от ориентира).</div>
    <div class="field" style="margin:1rem 0 .3rem;">
      <label class="field-label" for="udgListingPriceInput">Твоя цена продажи</label>
      <input class="field-input" id="udgListingPriceInput" type="number" min="${minimum}" max="${maximum}" step="1" value="${Math.min(maximum, Math.max(minimum, startingPrice))}" inputmode="numeric">
    </div>
    <div class="form-msg" id="udgListingPriceMsg"></div>
    <div class="modal-actions">
      <button type="button" class="btn btn-outline" id="udgListingPriceCancel">Отмена</button>
      <button type="button" class="btn btn-dark" id="udgListingPriceSubmit">${item.listed ? 'Сохранить цену' : 'Выставить'}</button>
    </div>`);
  $('udgListingPriceCancel').addEventListener('click', closeModal);
  $('udgListingPriceSubmit').addEventListener('click', () => submitUdgListingPrice(uid, minimum, maximum));
}

async function submitUdgListingPrice(uid, minimum, maximum){
  const input = $('udgListingPriceInput');
  const msg = $('udgListingPriceMsg');
  const price = Number(input.value);
  if(!Number.isSafeInteger(price) || price < minimum || price > maximum){
    msg.textContent = `Укажи целую цену от ${minimum.toLocaleString('ru-RU')} до ${maximum.toLocaleString('ru-RU')} FC.`;
    input.focus();
    return;
  }
  const button = $('udgListingPriceSubmit');
  const defaultText = button.textContent;
  setBtnLoading(button, true, defaultText);
  try{
    const res = await fetch(`${API}/api/udg/market/list`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ userId:currentUser.id, uid, listed:true, price })
    });
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось сохранить цену');
    closeModal();
    await Promise.all([loadUdgInventory(), loadUdgMarket(true)]);
    showToastSafe(`Цена объявления: ${Number(data.price).toLocaleString('ru-RU')} FC`);
  } catch(error){
    msg.textContent = error.message || 'Ошибка связи с сервером';
    setBtnLoading(button, false, defaultText);
  }
}

async function buyUdgGift(item){
  if(!hasTelegramLinked()){
    showToastSafe('Для покупки сначала привяжите Telegram');
    switchSection('security');
    return;
  }
  const price = Number(item.listing_price ?? item.price);
  if(!(await confirmModal(`Купить «${udgGiftTitle(item)}» за ${price.toLocaleString('ru-RU')} FC?`, {
    title:'Подтвердите покупку', icon:'cards', okLabel:'Купить'
  }))) return;
  const transactionId = createTransactionId();
  openModal('<div class="udg-tx-status"><div class="udg-tx-spinner"></div><div class="udg-tx-title">Покупаем подарок…</div><div class="udg-tx-copy">Проверяем объявление и переводим FernieCoins владельцу.</div></div>');
  try{
    const res = await fetch(`${API}/api/udg/market/buy`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ userId:currentUser.id, uid:item.uid, transactionId })
    });
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось купить подарок');
    closeModal();
    showToastSafe(`Подарок куплен за ${Number(data.price).toLocaleString('ru-RU')} FC`);
    await Promise.all([loadUdgMarket(true), loadUdgBalance(), loadUdgInventory(), loadUdgTransactions(true)]);
  } catch(error){
    closeModal();
    showToastSafe(error.message || 'Ошибка связи с сервером');
  }
}

function renderUdgTransactions(transactions){
  const container = $('udgTransactionsList');
  if(!transactions.length){
    container.innerHTML = '<div class="empty-box"><div class="title">Транзакций пока нет</div><div class="desc">Здесь появятся завершённые покупки и продажи FC, а также операции с UDG-подарками.</div></div>';
    return;
  }
  const labels = {
    buy_fc: ['Покупка FC', 'fc'],
    sell_fc: ['Продажа FC', 'sale'],
    send_fc: ['Отправка FC', 'sale'],
    receive_fc: ['Получение FC', 'fc'],
    buy_gift: ['Покупка подарка', 'gift'],
    sell_gift: ['Продажа подарка', 'gift'],
    receive_gift: ['Получение подарка', 'gift']
  };
  container.innerHTML = `<div class="udg-transaction-list">${transactions.map(tx => {
    const [label, iconName] = labels[tx.type] || ['Операция UDG', 'sale'];
    const failed = tx.status !== 'success';
    const isBuy = tx.type === 'buy_fc';
    const isSell = tx.type === 'sell_fc';
    const isCredit = isBuy || tx.type === 'receive_fc' || tx.type === 'sell_gift' || tx.type === 'receive_gift';
    const isDebit = isSell || tx.type === 'send_fc' || tx.type === 'buy_gift';
    const amountLabel = tx.fc_amount ? `${isCredit ? '+' : isDebit ? '−' : ''}${Number(tx.fc_amount).toLocaleString('ru-RU')} FC` : escapeHtml(tx.item_name || 'Подарок');
    const amountClass = failed ? '' : isCredit ? 'up' : isDebit ? 'down' : '';
    const date = new Date(Number(tx.created_at) * 1000).toLocaleString('ru-RU', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
    const details = [
      tx.rate ? `Курс ${Number(tx.rate).toLocaleString('ru-RU')} ¤/FC` : '',
      !failed && tx.fee ? `Комиссия ${Number(tx.fee).toLocaleString('ru-RU')} ¤` : '',
      !failed && tx.fernik_amount ? `${isBuy ? 'Списано' : isSell ? 'Получено' : 'Стоимость'} ${Number(tx.fernik_amount + (isBuy ? tx.fee : isSell ? -tx.fee : 0)).toLocaleString('ru-RU')} ¤` : '',
      tx.details || ''
    ].filter(Boolean).map(escapeHtml).join(' · ');
    return `<article class="udg-transaction">
      <span class="udg-transaction-icon udg-icon udg-icon-${iconName}" aria-hidden="true"><i></i></span>
      <div class="udg-transaction-main">
        <div class="udg-transaction-title">${label}</div>
        <div class="udg-transaction-meta">${escapeHtml(date)}${details ? `<br>${details}` : ''}</div>
        <button type="button" class="udg-transaction-id" data-copy-transaction-id="${escapeHtml(tx.transaction_id)}" aria-label="Скопировать ID транзакции">ID: ${escapeHtml(tx.transaction_id)}</button>
        <span class="udg-transaction-status ${failed ? 'failed' : 'success'}">${failed ? 'Отказ' : 'Успешно'}</span>
      </div>
      <div class="udg-transaction-amount ${amountClass}">${amountLabel}</div>
    </article>`;
  }).join('')}</div>`;

  container.querySelectorAll('.udg-transaction').forEach((card, index) => {
    card.addEventListener('click', () => openUdgTransactionDetails(transactions[index]));
  });
  container.querySelectorAll('[data-copy-transaction-id]').forEach(button => {
    button.addEventListener('click', async event => {
      event.stopPropagation();
      const copied = await copyUdgTransactionId(button.dataset.copyTransactionId);
      button.textContent = copied ? 'ID скопирован' : `ID: ${button.dataset.copyTransactionId}`;
      if(copied) setTimeout(() => {
        if(button.isConnected) button.textContent = `ID: ${button.dataset.copyTransactionId}`;
      }, 1400);
    });
  });
}

function transactionTypeLabel(type){
  return ({
    buy_fc:'Покупка FC', sell_fc:'Продажа FC', send_fc:'Перевод FC отправлен', receive_fc:'Перевод FC получен',
    buy_gift:'Покупка подарка', sell_gift:'Продажа подарка', send_gift:'Подарок передан', receive_gift:'Получение подарка'
  })[type] || 'Операция UDG';
}

function transactionAmountText(tx){
  if(tx.fc_amount){
    if(tx.type === 'buy_fc') return `+${Number(tx.fc_amount).toLocaleString('ru-RU')} FC`;
    if(tx.type === 'sell_fc' || tx.type === 'send_fc' || tx.type === 'buy_gift') return `−${Number(tx.fc_amount).toLocaleString('ru-RU')} FC`;
    if(tx.type === 'receive_fc' || tx.type === 'sell_gift') return `+${Number(tx.fc_amount).toLocaleString('ru-RU')} FC`;
    return `${Number(tx.fc_amount).toLocaleString('ru-RU')} FC`;
  }
  return tx.item_name || 'Подарок';
}

function openUdgTransactionDetails(tx){
  const failed = tx.status !== 'success';
  const date = new Date(Number(tx.created_at) * 1000).toLocaleString('ru-RU', {
    day:'2-digit', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit'
  });
  const rows = [
    ['Тип операции', transactionTypeLabel(tx.type)],
    ['Количество', transactionAmountText(tx)],
    tx.rate ? ['Курс', `${Number(tx.rate).toLocaleString('ru-RU')} ферников за FC`] : null,
    tx.fernik_amount ? ['Сумма до комиссии', `${Number(tx.fernik_amount).toLocaleString('ru-RU')} ферников`] : null,
    tx.fee ? ['Комиссия', `${Number(tx.fee).toLocaleString('ru-RU')} ферников`] : null,
    tx.type === 'buy_fc' && tx.fernik_amount ? ['Итого списано', `${Number(tx.fernik_amount + tx.fee).toLocaleString('ru-RU')} ферников`] : null,
    tx.type === 'sell_fc' && tx.fernik_amount ? ['Итого получено', `${Number(Math.max(0, tx.fernik_amount - tx.fee)).toLocaleString('ru-RU')} ферников`] : null,
    ['Дата', date],
    tx.details ? ['Комментарий', tx.details] : null
  ].filter(Boolean);
  const iconName = tx.type === 'buy_fc' ? 'fc' : tx.type.endsWith('_gift') ? 'gift' : 'sale';

  openModal(`
    <div class="modal-title">Информация о транзакции</div>
    <div class="udg-transaction-detail">
      <div class="udg-transaction-detail-hero">
        <span class="udg-transaction-icon udg-icon udg-icon-${iconName}" aria-hidden="true"><i></i></span>
        <div class="udg-transaction-main">
          <div class="udg-transaction-title">${escapeHtml(transactionTypeLabel(tx.type))}</div>
          <span class="udg-transaction-status ${failed ? 'failed' : 'success'}">${failed ? 'Отказ' : 'Успешно'}</span>
        </div>
      </div>
      <div class="udg-transaction-detail-rows">${rows.map(([label, value]) => `
        <div class="udg-transaction-detail-row">
          <span class="udg-transaction-detail-label">${escapeHtml(label)}</span>
          <span class="udg-transaction-detail-value">${escapeHtml(value)}</span>
        </div>`).join('')}
      </div>
      <div class="udg-transaction-detail-id">
        <span class="field-label" style="margin:0;">ID транзакции · нажмите, чтобы скопировать</span>
        <button type="button" class="udg-transaction-id" data-copy-transaction-id="${escapeHtml(tx.transaction_id)}">${escapeHtml(tx.transaction_id)} · Копировать</button>
      </div>
      <div class="modal-actions"><button type="button" class="btn btn-dark" onclick="closeModal()">Закрыть</button></div>
    </div>`);
  $('genericModalBox').querySelectorAll('[data-copy-transaction-id]').forEach(button => {
    button.addEventListener('click', async () => {
      const copied = await copyUdgTransactionId(button.dataset.copyTransactionId);
      button.textContent = copied ? `${button.dataset.copyTransactionId} · Скопировано` : `${button.dataset.copyTransactionId} · Не удалось скопировать`;
    });
  });
}

async function copyUdgTransactionId(transactionId){
  try{
    if(navigator.clipboard?.writeText){
      await navigator.clipboard.writeText(transactionId);
      return true;
    }
    const input = document.createElement('textarea');
    input.value = transactionId;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    const copied = document.execCommand('copy');
    input.remove();
    return copied;
  } catch{
    return false;
  }
}

async function loadUdgTransactions(showLoading = false){
  const container = $('udgTransactionsList');
  if(!container || !currentUser) return;
  if(showLoading || !container.dataset.loaded) container.innerHTML = '<div class="loader">Загрузка транзакций…</div>';
  try{
    const res = await fetch(`${API}/api/exchange/transactions/${encodeURIComponent(currentUser.id)}`);
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось загрузить историю');
    container.dataset.loaded = 'true';
    renderUdgTransactions(Array.isArray(data.transactions) ? data.transactions : []);
  } catch(error){
    container.innerHTML = `<div class="empty-box"><div class="title">История недоступна</div><div class="desc">${escapeHtml(error.message || 'Ошибка загрузки')}</div></div>`;
  }
}

function createTransactionId(){
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('');
}

function showExchangeTransactionProgress(transactionId, side, amount){
  openModal(`
    <div class="udg-tx-status">
      <div class="udg-tx-spinner" aria-hidden="true"></div>
      <div class="udg-tx-title">Выполнение транзакции…</div>
      <div class="udg-tx-copy">${side === 'buy' ? 'Покупка' : 'Продажа'} ${Number(amount).toLocaleString('ru-RU')} FC. Не закрывайте окно до завершения.</div>
      <div class="udg-tx-id">ID: ${transactionId}</div>
    </div>`);
}

function showExchangeTransactionResult(transactionId, success, message){
  const safeId = escapeHtml(transactionId);
  $('genericModalBox').innerHTML = `
    <div class="udg-tx-status udg-tx-result">
      <div class="udg-tx-result-icon ${success ? 'success' : 'failed'}">${success ? '✓' : '×'}</div>
      <div class="udg-tx-title">${success ? 'Транзакция прошла успешно' : 'Транзакция отклонена'}</div>
      <div class="udg-tx-copy">${escapeHtml(message)}</div>
      <div class="udg-tx-id">ID: ${safeId}</div>
      <button type="button" class="btn ${success ? 'btn-exchange-buy' : 'btn-exchange-sell'} udg-tx-close" id="udgTxClose">Закрыть</button>
    </div>`;
  $('udgTxClose').addEventListener('click', closeModal);
}

/* ═══════════════ ПОДПИСКИ: красивые карточки Fernie+ / Fernie+ Pro ═══════════════ */
const PLAN_DEFS = {
  fp: {
    key: 'fp', badgeClass: '', badgeLabel: 'Стандарт', title: 'Fernie+',
    desc: 'Все базовые возможности — оплата семенами, DC или картой через YooKassa.',
    features: [
      ['pencil', 'Стиль профиля'],
      ['spark', 'Сниженный КД'],
      ['key', 'Безлимит /ai'],
      ['crown', 'Эксклюзивные бонусы']
    ],
    methods: [
      { id: 'seeds', label: 'Семена', symbol: 'Семена' },
      { id: 'dc', label: 'DC', symbol: 'DC' },
      { id: 'yookassa', label: 'ЮKassa', symbol: '₽' }
    ],
    terms: [
      ['Срок', '30 дней с момента активации'],
      ['Активация', 'мгновенно после оплаты'],
      ['Продление', 'вручную, автосписания нет'],
      ['Возврат', 'не производится после активации']
    ],
    ctaClass: '', ctaLabel: 'Выбрать Fernie+', payChips: ['seeds', 'dc', 'yookassa']
  },
  pro: {
    key: 'pro', badgeClass: 'pro', badgeLabel: 'Pro', title: 'Fernie+ Pro',
    desc: 'Максимальные возможности — оплата через Telegram Stars или картой YooKassa.',
    features: [
      ['check', 'Всё из Fernie+'],
      ['bars', 'Pro-модели ИИ'],
      ['joystick', 'Эксклюзив в игре'],
      ['crown', 'VIP поддержка']
    ],
    methods: [
      { id: 'stars', label: 'Telegram Stars', symbol: 'Stars' },
      { id: 'yookassa', label: 'ЮKassa', symbol: '₽' }
    ],
    terms: [
      ['Срок', '30 дней с момента активации'],
      ['Активация', 'мгновенно после оплаты Stars'],
      ['Продление', 'вручную, автосписания нет'],
      ['Возврат', 'не производится после активации']
    ],
    ctaClass: 'pro', ctaLabel: 'Выбрать Fernie+ Pro', payChips: ['stars', 'yookassa']
  }
};

const SUBSCRIPTION_OPTIONS = [
  { key: '1m', label: '5 минут', price: 5 },
  { key: '12h', label: '12 часов', price: 29 },
  { key: '24h', label: '24 часа', price: 49 },
  { key: '3d', label: '3 дня', price: 89 },
  { key: '7d', label: '7 дней', price: 169 },
  { key: '15d', label: '15 дней', price: 299 },
  { key: '30d', label: '30 дней', price: 349 },
  { key: '6m', label: '6 месяцев', price: 449 },
  { key: '1y', label: '1 год', price: 799 }
];

function hasTelegramLinked(){
  return !!(currentUser && (currentUser.telegramLinked || currentUser.telegram_id));
}

const planSelectionState = {
  fp: { methodId: 'seeds', durationKey: '30d' },
  pro: { methodId: 'stars', durationKey: '30d' }
};

function getPlanMethod(def, methodId){
  return (def.methods || []).find(item => item.id === methodId) || (def.methods || [])[0];
}

function getSelectedDuration(planKey){
  const selected = planSelectionState[planKey] || { methodId: 'seeds', durationKey: '30d' };
  return SUBSCRIPTION_OPTIONS.find(item => item.key === selected.durationKey) || SUBSCRIPTION_OPTIONS[6];
}

function getPlanDisplayPrice(amount, methodId){
  if(methodId === 'seeds') return `${amount} семян`;
  if(methodId === 'dc') return `${amount} DC`;
  if(methodId === 'stars') return `${amount} звёзд`;
  return `${amount} ₽`;
}

function renderPlanCard(def, state){
  const featuresHtml = def.features.map(([ic, label]) => `
    <div class="plan-feature"><span class="pf-ico">${icon(ic)}</span>${escapeHtml(label)}</div>`).join('');
  const termsHtml = (def.terms||[]).map(([l, v]) => `
    <div class="plan-term"><b>${escapeHtml(l)}:</b> ${escapeHtml(v)}</div>`).join('');

  const activeMethodId = planSelectionState[def.key]?.methodId || state.activeMethodId || def.methods[0].id;
  const selectedDuration = getSelectedDuration(def.key);
  const currentPrice = selectedDuration.price;

  const payHtml = (def.payChips || []).map(methodId => {
    const method = getPlanMethod(def, methodId) || { id: methodId, symbol: methodId === 'yookassa' ? '₽' : methodId, label: methodId };
    const isActive = method.id === activeMethodId;
    return `<button type="button" class="plan-pay-chip ${isActive ? 'active' : ''}" data-plan="${def.key}" data-method="${method.id}">${escapeHtml(method.symbol || method.label)}</button>`;
  }).join('');

  const durationHtml = SUBSCRIPTION_OPTIONS.map(option => {
    const isActive = option.key === selectedDuration.key;
    return `
      <button
        type="button"
        class="plan-duration-pill ${isActive ? 'active' : ''}"
        data-plan="${def.key}"
        data-duration-key="${option.key}"
      >
        <span class="plan-duration-label">${escapeHtml(option.label)}</span>
        <span class="plan-duration-price">${getPlanDisplayPrice(option.price, activeMethodId)}</span>
      </button>
    `;
  }).join('');

  return `
    <div class="plan-card ${def.key==='pro' ? 'plan-pro' : ''}" data-plan="${def.key}">
      <div class="plan-top-row">
        <span class="plan-badge ${def.badgeClass}">${def.badgeLabel}</span>
        ${state.active ? `<span class="plan-badge" style="background:#e9f6ec;border-color:#cfe9d5;color:var(--green);">Активна</span>` : ''}
      </div>
      <div class="plan-price-wrap">
        <div class="plan-price-main" data-plan-price="${def.key}">${getPlanDisplayPrice(currentPrice, activeMethodId)}</div>
        <div class="plan-price-sub">/ ${escapeHtml(selectedDuration.label)}</div>
      </div>
      <div>
        <div class="plan-title">${escapeHtml(def.title)}</div>
        <div class="plan-desc">${escapeHtml(def.desc)}</div>
      </div>
      <div class="plan-features">${featuresHtml}</div>
      ${termsHtml ? `<div class="plan-divider"></div><div class="plan-terms"><div class="plan-terms-label">Условия</div>${termsHtml}</div>` : ''}
      <div class="plan-duration-grid">${durationHtml}</div>
      <div class="plan-pay-row">${payHtml}</div>
      <button class="plan-cta ${def.key === 'pro' ? 'pro' : ''}" type="button" data-plan="${def.key}">${def.ctaLabel}</button>
    </div>`;
}

function getSubscriptionPrimaryLabel(fpActive, proActive){
  if(!fpActive && !proActive) return 'Подключить подписку';
  if(fpActive && !proActive) return 'Улучшить до Pro';
  return 'Изменить подписку';
}

function renderSubscriptionActionBar(fpActive, proActive){
  const hasAny = fpActive || proActive;
  const label = getSubscriptionPrimaryLabel(fpActive, proActive);
  return `
    <div class="subscription-toolbar">
      <button class="plus-action" type="button" data-subscription-primary="1">${label}</button>
      ${hasAny ? '<button class="plus-action secondary" type="button" data-cancel-subscription="1">Отменить подписку</button>' : ''}
    </div>
  `;
}

async function cancelSubscription(){
  const confirmed = await confirmModal('Отключить Fernie+ и Fernie+ Pro? Оставшееся время подписки будет потеряно без возврата средств.', {
    title: 'Подтвердите действие',
    icon: 'warn',
    cancelLabel: 'Нет',
    okLabel: 'Да, отключить',
    danger: true
  });

  if(!confirmed) return;

  try {
    const res = await fetch(`${API}/api/fernieplus/cancel-subscription`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: currentUser?.id || null,
        telegramId: currentUser?.telegram_id || currentUser?.telegramId || null,
        username: currentUser?.username || 'user'
      })
    });
    const data = await res.json();
    if(!data || !data.success){
      showToastSafe(data?.error || 'Не удалось отменить подписку');
      return;
    }
    showToastSafe('Подписка отключена');
    await loadSubscription(true);
    await loadOverviewSubscription();
  } catch (error) {
    showToastSafe('Ошибка связи с сервером');
  }
}

function formatPlanAmount(amount, planKey, methodId = 'yookassa') {
  const key = planKey || 'fp';
  const method = methodId || 'yookassa';

  if (key === 'pro' && method === 'stars') return `${amount} звёзд`;
  if (key === 'fp' && method === 'seeds') return `${amount} семян`;
  if (key === 'fp' && method === 'dc') return `${amount} DC`;
  return `${amount} ₽`;
}

function renderPaymentOptionList(planKey){
  const labelText = planKey === 'pro' ? 'Подписка Fernie+ Pro' : 'Подписка Fernie+';

  return SUBSCRIPTION_OPTIONS.map(option => `
    <button class="pay-option" type="button" data-duration-key="${option.key}" data-duration-label="${option.label}" data-duration-price="${option.price}">
      <div class="pay-option-main">
        <label>${escapeHtml(option.label)}</label>
        <small>${labelText}</small>
      </div>
      <div class="pay-option-price">${formatPlanAmount(option.price, planKey, planKey === 'pro' ? 'stars' : 'yookassa')}</div>
    </button>`).join('');
}

async function openPlanPaymentModal(planKey){
  if(!hasTelegramLinked()){
    showToastSafe('Сначала привяжи Telegram в разделе Безопасность');
    switchSection('security');
    return;
  }

  const planTitle = planKey === 'pro' ? 'Fernie+ Pro' : 'Fernie+';

  openModal(`
    <div class="pay-shell">
      <div class="pay-hero">
        <div class="pay-ring"><div class="pay-ring-inner">${icon('spark')}</div></div>
        <div class="pay-title">Подписка ${planTitle}</div>
        <div class="pay-subtitle">Выбери срок и оплату. Для Fernie+ доступны Seeds / DC / YooKassa, для Pro — Stars / YooKassa.</div>
      </div>
      <div class="pay-options">${renderPaymentOptionList(planKey)}</div>
      <div class="modal-actions">
        <button class="btn btn-outline" onclick="closeModal()">Отмена</button>
      </div>
    </div>
  `);

  document.querySelectorAll('.pay-option').forEach(btn => {
    btn.addEventListener('click', async () => {
      const durationKey = btn.dataset.durationKey;
      const durationLabel = btn.dataset.durationLabel;
      const durationPrice = Number(btn.dataset.durationPrice || 0);
      await startYookassaFlow(planKey, durationKey, durationLabel, durationPrice);
    });
  });
}

async function startYookassaFlow(planKey, durationKey, durationLabel, amount){
  if(!hasTelegramLinked()){
    showToastSafe('Сначала привяжи Telegram в разделе Безопасность');
    switchSection('security');
    closeModal();
    return;
  }

  const planTitle = planKey === 'pro' ? 'Fernie+ Pro' : 'Fernie+';
  const priceLabel = formatPlanAmount(amount, planKey, planKey === 'pro' ? 'yookassa' : 'yookassa');

  const paymentHtml = `
    <div class="pay-shell">
      <div class="pay-hero">
        <div class="pay-ring"><div class="pay-ring-inner">${icon('spark')}</div></div>
        <div class="pay-title">Создаём оплату</div>
        <div class="pay-subtitle">Подписка ${planTitle} • ${escapeHtml(durationLabel)} • ${priceLabel}</div>
      </div>
      <div class="pay-status-box">
        <div class="pay-spinner"></div>
        <div class="pay-status-title">Ссылка на оплату создаётся…</div>
        <div class="pay-status-text">Нужно время на генерацию ссылки YooKassa. После этого откроется окно оплаты, а мы будем следить за статусом до завершения.</div>
      </div>
      <div class="modal-actions" style="margin-top:0;">
        <button class="btn btn-outline" id="cancelPaymentBtn">Отменить оплату</button>
      </div>
    </div>`;

  $('genericModalBox').innerHTML = paymentHtml;

  const cancelBtn = $('cancelPaymentBtn');
  let cancelled = false;
  let currentPaymentId = null;
  let paymentUrl = '';
  let pollingTimer = null;

  const stopPolling = () => {
    if(pollingTimer){ clearInterval(pollingTimer); pollingTimer = null; }
  };

  const showSuccess = async () => {
    stopPolling();
    $('genericModalBox').innerHTML = `
      <div class="subscription-result">
        <div class="subscription-result-emoji">🎉</div>
        <div class="subscription-result-title">Оплата прошла!</div>
        <div class="subscription-result-copy">${escapeHtml(planTitle)} активируется. Обновляем статус подписки…</div>
        <div class="pay-spinner"></div>
      </div>`;
    try {
      const activationPath = planKey === 'pro' ? '/api/fernieplus/pro/activate' : '/api/fernieplus/activate';
      const activateRes = await fetch(`${API}${activationPath}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          telegram_id: currentUser.telegram_id,
          plan_key: durationKey,
          method: 'yookassa',
          amount,
          payment_id: currentPaymentId,
          username: currentUser.username
        })
      });
      const activateData = await activateRes.json();
      if(!activateData.success){
        showToastSafe(activateData.error || 'Не удалось активировать подписку');
      }
    } catch (error) {
      showToastSafe('Подписка создана, но автоматическая активация временно недоступна');
    }
    await loadSubscription(true);
    await loadOverviewSubscription();
    setTimeout(() => closeModal(), 1800);
  };

  const showCancelled = () => {
    stopPolling();
    $('genericModalBox').innerHTML = `
      <div class="pay-shell">
        <div class="pay-hero">
          <div class="pay-ring" style="background:linear-gradient(135deg, rgba(255,255,255,.8), rgba(243,211,209,.7));"><div class="pay-ring-inner" style="background:#d4493d;">${icon('cross')}</div></div>
          <div class="pay-title">Оплата отменена</div>
          <div class="pay-subtitle">Платёж не завершён. Можно выбрать другой срок и повторить попытку.</div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-dark" onclick="closeModal()">Закрыть</button>
        </div>
      </div>`;
  };

  cancelBtn.addEventListener('click', () => {
    cancelled = true;
    showCancelled();
  });

  try {
    const res = await fetch(`${API}/api/fernieplus/create-payment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: currentUser.id,
        planKey: durationKey,
        planType: planKey,
        planLabel: durationLabel,
        amount,
        telegramId: currentUser.telegram_id,
        username: currentUser.username,
        source: 'remaster'
      })
    });
    const data = await res.json();

    if(!data.success){
      $('genericModalBox').innerHTML = `
        <div class="pay-shell">
          <div class="pay-hero">
            <div class="pay-ring" style="background:linear-gradient(135deg, rgba(255,255,255,.8), rgba(243,211,209,.7));"><div class="pay-ring-inner" style="background:#d4493d;">${icon('warn')}</div></div>
            <div class="pay-title">Не удалось создать платёж</div>
            <div class="pay-subtitle">${escapeHtml(data.error || 'Попробуйте ещё раз позже.')}</div>
          </div>
          <div class="modal-actions">
            <button class="btn btn-dark" onclick="closeModal()">Закрыть</button>
          </div>
        </div>`;
      return;
    }

    currentPaymentId = data.paymentId || data.id || null;
    paymentUrl = data.confirmationUrl || data.confirmation_url || 'https://yookassa.ru';

    $('genericModalBox').innerHTML = `
      <div class="pay-shell">
        <div class="pay-hero">
          <div class="pay-ring"><div class="pay-ring-inner">${icon('spark')}</div></div>
          <div class="pay-title">Ссылка на оплату создана</div>
          <div class="pay-subtitle">Дальше можно перейти в ЮKassa и оплатить ${formatPlanAmount(amount, planKey, 'yookassa')} за ${escapeHtml(durationLabel)}.</div>
        </div>
        <div class="pay-status-box">
          <div class="pay-status-title">Ожидание оплаты</div>
          <div class="pay-status-text">Сайт следит за статусом оплаты до успешного завершения или отмены.</div>
        </div>
        <div class="pay-action-row">
          <button class="btn btn-dark" id="openPayBtn">Оплатить ${formatPlanAmount(amount, planKey, 'yookassa')}</button>
          <button class="btn btn-outline" id="cancelPaymentConfirmBtn">Отмена</button>
        </div>
      </div>`;

    const openPayBtn = $('openPayBtn');
    const cancelPaymentConfirmBtn = $('cancelPaymentConfirmBtn');

    openPayBtn.addEventListener('click', () => {
      if(paymentUrl) window.open(paymentUrl, '_blank', 'noopener');
    });

    cancelPaymentConfirmBtn.addEventListener('click', () => {
      cancelled = true;
      showCancelled();
    });

    const pollStatus = async () => {
      if(cancelled || !currentPaymentId) return;
      try {
        const statusRes = await fetch(`${API}/api/fernieplus/payment-status/${encodeURIComponent(currentPaymentId)}`);
        const statusData = await statusRes.json();
        const paymentStatus = statusData.status || 'pending';

        if(paymentStatus === 'succeeded') {
          await showSuccess();
          return;
        }
        if(paymentStatus === 'canceled' || paymentStatus === 'rejected') {
          cancelled = true;
          showCancelled();
          return;
        }
      } catch (error) {
        // silent polling retry
      }
    };

    pollingTimer = setInterval(pollStatus, 2500);
    await pollStatus();
  } catch (error) {
    $('genericModalBox').innerHTML = `
      <div class="pay-shell">
        <div class="pay-hero">
          <div class="pay-ring" style="background:linear-gradient(135deg, rgba(255,255,255,.8), rgba(243,211,209,.7));"><div class="pay-ring-inner" style="background:#d4493d;">${icon('warn')}</div></div>
          <div class="pay-title">Ошибка оплаты</div>
          <div class="pay-subtitle">Попробуй повторить попытку или оформи подписку позже.</div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-dark" onclick="closeModal()">Закрыть</button>
        </div>
      </div>`;
  }
}

let activeProfileBackgroundId = null;
let likedProfileBackgroundIds = new Set();
let activeProfileBackgroundTab = 'feed';
let profileBackgroundLoadId = 0;

function positionProfileBackgroundSlider(){
  const tabs = $('subscriptionBackgroundTabs');
  const slider = $('subscriptionBackgroundSlider');
  const active = tabs?.querySelector('.subscription-bg-tab.active');
  if(!tabs || !slider || !active) return;
  const tabsRect = tabs.getBoundingClientRect();
  const activeRect = active.getBoundingClientRect();
  slider.style.width = `${activeRect.width}px`;
  slider.style.transform = `translateX(${activeRect.left - tabsRect.left - 4}px)`;
}
window.addEventListener('resize', () => requestAnimationFrame(positionProfileBackgroundSlider));

function renderProfileBackgroundItems(items, tab){
  const body = $('profileBackgroundBody');
  if(!items.length){
    body.innerHTML = `<div class="empty-box" style="padding:1.3rem .5rem;"><div class="title">${tab === 'mine' ? 'Ты ещё не добавлял фоны' : tab === 'liked' ? 'Избранных фонов пока нет' : 'Фонов пока нет'}</div><div class="desc">${tab === 'mine' ? 'Добавь изображение и установи его фоном профиля в боте.' : 'Выбери фон из ленты или добавь свой.'}</div></div>`;
    return;
  }
  body.innerHTML = `<div class="subscription-bg-grid">${items.map(item => {
    const safeId = escapeHtml(item.id);
    const active = String(activeProfileBackgroundId) === String(item.id);
    const liked = likedProfileBackgroundIds.has(String(item.id));
    const image = escapeHtml(item.image_url || '');
    return `<article class="subscription-bg-item">
      <img class="subscription-bg-image" src="${image}" alt="${escapeHtml(item.name || 'Фон профиля')}" loading="lazy">
      <div class="subscription-bg-item-body">
        <div class="subscription-bg-name">${escapeHtml(item.name || 'Фон профиля')}</div>
        <div class="subscription-bg-meta">${escapeHtml(item.author || 'FernieX')}${item.description ? ` · ${escapeHtml(item.description)}` : ''}</div>
        <div class="subscription-bg-actions">
          <button type="button" class="btn ${active ? 'btn-outline' : 'btn-dark'}" data-set-profile-bg="${safeId}">${active ? 'Установлен' : 'Установить'}</button>
          ${tab === 'mine'
            ? `<button type="button" class="btn btn-danger" data-delete-profile-bg="${safeId}">Удалить</button>`
            : `<button type="button" class="btn btn-outline" data-like-profile-bg="${safeId}" data-liked="${liked}">${liked ? '♥ В избранном' : '♡ В избранное'}</button>`}
        </div>
        ${currentUser?.role === 'admin' ? `<button type="button" class="subscription-bg-moderate" data-moderate-profile-bg="${safeId}">Управление фоном</button>` : ''}
      </div>
    </article>`;
  }).join('')}</div>`;

  body.querySelectorAll('[data-set-profile-bg]').forEach(button => button.addEventListener('click', () => setProfileBackground(button.dataset.setProfileBg)));
  body.querySelectorAll('[data-like-profile-bg]').forEach(button => button.addEventListener('click', () => toggleProfileBackgroundLike(button.dataset.likeProfileBg)));
  body.querySelectorAll('[data-delete-profile-bg]').forEach(button => button.addEventListener('click', () => deleteProfileBackground(button.dataset.deleteProfileBg)));
  body.querySelectorAll('[data-moderate-profile-bg]').forEach(button => button.addEventListener('click', () => {
    const item = items.find(background => String(background.id) === button.dataset.moderateProfileBg);
    if(item) openProfileBackgroundModeration(item);
  }));
}

function openProfileBackgroundModeration(background){
  if(currentUser?.role !== 'admin') return;
  openModal(`<div class="modal-title">Управление фоном</div>
    <img class="profile-bg-mod-preview" src="${escapeHtml(background.image_url || '')}" alt="Предпросмотр фона">
    <div style="font-weight:800;font-size:.95rem;">${escapeHtml(background.name || 'Фон без названия')}</div>
    <div class="profile-bg-mod-meta">Автор: ${escapeHtml(background.author || '—')} · ${background.created_at ? new Date(background.created_at).toLocaleString('ru-RU') : '—'}${background.description ? `<br>${escapeHtml(background.description)}` : ''}</div>
    <div class="field"><label class="field-label" for="profileBgModerationReason">Причина удаления</label><textarea class="field-input" id="profileBgModerationReason" rows="3" maxlength="300" placeholder="Укажите причину"></textarea></div>
    <div class="form-msg" id="profileBgModerationMessage"></div>
    <div class="modal-actions"><button type="button" class="btn btn-outline" id="profileBgModerationCancel">Отмена</button><button type="button" class="btn btn-danger-solid" id="profileBgModerationDelete">Удалить фон</button></div>`);
  $('profileBgModerationCancel').addEventListener('click', closeModal);
  $('profileBgModerationDelete').addEventListener('click', () => moderateProfileBackground(background));
}

async function moderateProfileBackground(background){
  const reasonInput = $('profileBgModerationReason');
  const message = $('profileBgModerationMessage');
  const reason = reasonInput.value.trim();
  if(!reason){ message.textContent = 'Укажите причину удаления'; reasonInput.focus(); return; }
  const button = $('profileBgModerationDelete');
  setBtnLoading(button, true, 'Удалить фон');
  try{
    const res = await fetch(`${API}/api/admin/backgrounds/${encodeURIComponent(background.id)}`, {
      method:'DELETE', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ adminId:currentUser.id, reason })
    });
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось удалить фон');
    if(String(activeProfileBackgroundId) === String(background.id)) activeProfileBackgroundId = null;
    likedProfileBackgroundIds.delete(String(background.id));
    closeModal();
    showToastSafe(data.notificationSent === false ? 'Фон удалён, но уведомление автору не отправлено' : 'Фон удалён');
    await loadProfileBackgroundTab(activeProfileBackgroundTab);
  } catch(error){
    message.textContent = error.message || 'Ошибка соединения';
    setBtnLoading(button, false, 'Удалить фон');
  }
}

async function loadProfileBackgroundTab(tab){
  const body = $('profileBackgroundBody');
  if(!body) return;
  const loadId = ++profileBackgroundLoadId;
  body.classList.add('is-switching');
  await new Promise(resolve => setTimeout(resolve, 140));
  if(loadId !== profileBackgroundLoadId) return;
  body.innerHTML = `<div class="subscription-bg-grid">${Array.from({length:4}, () => '<div class="subscription-bg-skeleton" aria-hidden="true"></div>').join('')}</div><div class="subscription-bg-loading"><span class="subscription-bg-spinner"></span>Загружаем фоны</div>`;
  requestAnimationFrame(() => body.classList.remove('is-switching'));
  const path = tab === 'mine' ? `/api/backgrounds/user/${encodeURIComponent(currentUser.id)}`
    : tab === 'liked' ? `/api/backgrounds/liked/${encodeURIComponent(currentUser.id)}` : '/api/backgrounds';
  try{
    const res = await fetch(`${API}${path}`);
    const data = await res.json();
    if(loadId !== profileBackgroundLoadId) return;
    if(!res.ok || data.success === false) throw new Error(data.error || 'Не удалось загрузить фоны');
    const items = tab === 'liked' ? (data.liked || []) : (data.backgrounds || []);
    if(tab === 'liked') likedProfileBackgroundIds = new Set(items.map(item => String(item.id)));
    renderProfileBackgroundItems(items, tab);
  } catch(error){
    if(loadId !== profileBackgroundLoadId) return;
    body.innerHTML = `<div class="empty-box"><div class="title">Не удалось загрузить фоны</div><div class="desc">${escapeHtml(error.message || 'Ошибка соединения')}</div></div>`;
  }
}

async function switchProfileBackgroundTab(tab){
  if(!['feed', 'mine', 'liked'].includes(tab)) return;
  activeProfileBackgroundTab = tab;
  document.querySelectorAll('#subscriptionBackgroundTabs [data-profile-bg-tab]').forEach(button => {
    button.classList.toggle('active', button.dataset.profileBgTab === tab);
  });
  $('profileBackgroundCreate').hidden = tab !== 'mine';
  requestAnimationFrame(positionProfileBackgroundSlider);
  await loadProfileBackgroundTab(tab);
}

async function openProfileBackgrounds(tab = 'feed'){
  $('subscriptionHomeView').hidden = true;
  $('subscriptionBackgroundView').hidden = false;
  document.querySelectorAll('.nav-block[data-section]').forEach(nav => nav.classList.toggle('active', nav.dataset.section === 'subscription'));
  activeNavSection = 'subscription';
  updateNavCascade('subscription');
  closeMobileMenu();
  syncMobileTabbar('subscription');
  $('mobileContentBack').style.display = 'none';
  window.scrollTo(0, 0);
  $('profileBackgroundBody').innerHTML = `<div class="subscription-bg-grid">${Array.from({length:4}, () => '<div class="subscription-bg-skeleton" aria-hidden="true"></div>').join('')}</div><div class="subscription-bg-loading"><span class="subscription-bg-spinner"></span>Загружаем фоны</div>`;
  const [activeRes, likedRes] = await Promise.all([
    fetch(`${API}/api/backgrounds/active/${encodeURIComponent(currentUser.id)}`).then(res => res.json()).catch(() => null),
    fetch(`${API}/api/backgrounds/liked/${encodeURIComponent(currentUser.id)}`).then(res => res.json()).catch(() => null)
  ]);
  activeProfileBackgroundId = activeRes?.active_background_id || null;
  likedProfileBackgroundIds = new Set((likedRes?.liked || []).map(item => String(item.id)));
  document.querySelectorAll('#subscriptionBackgroundTabs [data-profile-bg-tab]').forEach(button => {
    button.onclick = () => switchProfileBackgroundTab(button.dataset.profileBgTab);
  });
  $('subscriptionBackgroundBack').onclick = closeProfileBackgrounds;
  $('profileBackgroundCreate').onclick = openProfileBackgroundCreate;
  await switchProfileBackgroundTab(tab);
}

function closeProfileBackgrounds(){
  profileBackgroundLoadId++;
  $('subscriptionBackgroundView').hidden = true;
  $('subscriptionHomeView').hidden = false;
  $('mobileContentBack').style.display = '';
  requestAnimationFrame(() => window.scrollTo(0, 0));
}

async function setProfileBackground(backgroundId){
  try{
    const res = await fetch(`${API}/api/backgrounds/set`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ userId:currentUser.id, backgroundId })
    });
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось установить фон');
    activeProfileBackgroundId = backgroundId;
    showToastSafe('Фон профиля в боте обновлён');
    await loadProfileBackgroundTab(activeProfileBackgroundTab);
  } catch(error){ showToastSafe(error.message || 'Ошибка соединения'); }
}

async function toggleProfileBackgroundLike(backgroundId){
  const isLiked = likedProfileBackgroundIds.has(String(backgroundId));
  try{
    const res = await fetch(`${API}/api/backgrounds/like`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ userId:currentUser.id, backgroundId, action:isLiked ? 'unlike' : 'like' })
    });
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось обновить избранное');
    if(isLiked) likedProfileBackgroundIds.delete(String(backgroundId));
    else likedProfileBackgroundIds.add(String(backgroundId));
    await loadProfileBackgroundTab(activeProfileBackgroundTab);
  } catch(error){ showToastSafe(error.message || 'Ошибка соединения'); }
}

async function deleteProfileBackground(backgroundId){
  if(!(await confirmModal('Удалить этот фон из ленты? Если он установлен, он также будет снят с профиля.', { title:'Удалить фон?', okLabel:'Удалить', danger:true, icon:'cross' }))) return;
  try{
    const res = await fetch(`${API}/api/backgrounds/${encodeURIComponent(backgroundId)}`, {
      method:'DELETE', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ userId:currentUser.id })
    });
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось удалить фон');
    if(String(activeProfileBackgroundId) === String(backgroundId)) activeProfileBackgroundId = null;
    await loadProfileBackgroundTab('mine');
  } catch(error){ showToastSafe(error.message || 'Ошибка соединения'); }
}

function compressProfileBackground(file){
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      for(const maxDimension of [1600, 1280, 1000]){
        const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        for(const quality of [.78, .65, .52]){
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          if(dataUrl.length <= 3.5 * 1024 * 1024){ resolve(dataUrl); return; }
        }
      }
      reject(new Error('Изображение слишком большое после сжатия'));
    };
    image.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Не удалось прочитать изображение')); };
    image.src = url;
  });
}

function openProfileBackgroundCreate(){
  openModal(`<div class="modal-title">Добавить фон профиля</div>
    <div class="field"><span class="field-label">Изображение PNG, JPG или WEBP</span><input class="profile-bg-file-input" id="profileBgFile" type="file" accept="image/png,image/jpeg,image/webp"><label class="profile-bg-file-picker" for="profileBgFile"><span class="profile-bg-file-icon" aria-hidden="true">↥</span><span class="profile-bg-file-copy"><span class="profile-bg-file-title">Выбери изображение</span><span class="profile-bg-file-name" id="profileBgFileName">PNG, JPG или WEBP · до 15 МБ</span></span><span class="profile-bg-file-choose">Обзор</span></label><div class="profile-bg-preview" id="profileBgPreview"><img id="profileBgPreviewImage" alt="Предпросмотр фона"><span class="profile-bg-preview-label">Предпросмотр</span></div></div>
    <div class="field"><label class="field-label" for="profileBgName">Название фона</label><input class="field-input" id="profileBgName" maxlength="60" placeholder="Например: Закат над горами"></div>
    <div class="field"><label class="field-label" for="profileBgDescription">Описание (необязательно)</label><input class="field-input" id="profileBgDescription" maxlength="120" placeholder="Короткое описание"></div>
    <div class="form-msg" id="profileBgCreateMessage"></div>
    <div class="modal-actions"><button type="button" class="btn btn-outline" id="profileBgCreateCancel">Назад</button><button type="button" class="btn btn-dark" id="profileBgCreateSubmit">Создать</button></div>`);
  const fileInput = $('profileBgFile');
  const picker = document.querySelector('.profile-bg-file-picker');
  picker.addEventListener('dragenter', event => {
    event.preventDefault();
    picker.classList.add('is-dragging');
  });
  picker.addEventListener('dragover', event => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    picker.classList.add('is-dragging');
  });
  picker.addEventListener('dragleave', event => {
    if(!picker.contains(event.relatedTarget)) picker.classList.remove('is-dragging');
  });
  picker.addEventListener('drop', event => {
    event.preventDefault();
    picker.classList.remove('is-dragging');
    const file = [...(event.dataTransfer?.files || [])].find(item => /^image\/(png|jpeg|webp)$/.test(item.type));
    if(!file){ $('profileBgCreateMessage').textContent = 'Перетащи PNG, JPG или WEBP изображение'; return; }
    const transfer = new DataTransfer();
    transfer.items.add(file);
    fileInput.files = transfer.files;
    fileInput.dispatchEvent(new Event('change', { bubbles:true }));
  });
  fileInput.addEventListener('change', async event => {
    $('profileBgCreateMessage').textContent = '';
    const file = event.currentTarget.files[0];
    $('profileBgFileName').textContent = file
      ? `${file.name} · ${(file.size / 1024 / 1024).toFixed(1)} МБ`
      : 'PNG, JPG или WEBP · до 15 МБ';
    const preview = $('profileBgPreview');
    if(!file){
      preview.classList.remove('visible');
      $('profileBgPreviewImage').removeAttribute('src');
      return;
    }
    try{
      const previewUrl = await fileToDataUrl(file);
      if($('profileBgFile').files[0] !== file) return;
      $('profileBgPreviewImage').src = previewUrl;
      preview.classList.add('visible');
    } catch{
      preview.classList.remove('visible');
      $('profileBgCreateMessage').textContent = 'Не удалось открыть предпросмотр изображения';
    }
  });
  $('profileBgCreateCancel').addEventListener('click', () => closeModal());
  $('profileBgCreateSubmit').addEventListener('click', submitProfileBackgroundCreate);
}

async function submitProfileBackgroundCreate(){
  const file = $('profileBgFile').files[0];
  const name = $('profileBgName').value.trim();
  const message = $('profileBgCreateMessage');
  if(!name || !file){ message.textContent = 'Укажи название и выбери изображение'; return; }
  if(!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 15 * 1024 * 1024){ message.textContent = 'Выбери PNG, JPG или WEBP до 15 МБ'; return; }
  const button = $('profileBgCreateSubmit');
  setBtnLoading(button, true, 'Создать');
  try{
    const imageUrl = await compressProfileBackground(file);
    const res = await fetch(`${API}/api/backgrounds/create`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ userId:currentUser.id, name, description:$('profileBgDescription').value.trim(), imageUrl })
    });
    const data = await res.json();
    if(!res.ok || !data.success) throw new Error(data.error || 'Не удалось добавить фон');
    closeModal();
    await switchProfileBackgroundTab('mine');
  } catch(error){
    message.textContent = error.message || 'Ошибка соединения';
    setBtnLoading(button, false, 'Создать');
  }
}

function renderSubscriptionCards(fpActive, proActive){
  const body = $('plansBody');
  if(!body) return;
  const tier = proActive ? 'pro' : fpActive ? 'plus' : 'none';
  const title = tier === 'pro' ? 'Подписка Fernie+ Pro активна' : tier === 'plus' ? 'Подписка Fernie+ активна' : 'Подписка Fernie+ отсутствует';
  const description = tier === 'pro' ? 'У тебя открыт полный набор возможностей Fernie+ Pro.'
    : tier === 'plus' ? 'Твой профиль в боте и возможности Fernie+ доступны.'
      : 'Оформи Fernie+, чтобы открыть дополнительные возможности и кастомизацию профиля в боте.';
  const actions = tier === 'none'
    ? `<article class="subscription-action-card"><h3>Оформить Fernie+</h3><p>Открой дополнительные функции и настройку профиля в боте.</p><button type="button" class="btn btn-dark" data-subscription-checkout="fp">Оформить подписку</button></article>`
    : `${tier === 'plus' ? '<article class="subscription-action-card"><h3>Больше возможностей</h3><p>Перейди на Pro, чтобы открыть все функции Fernie+ Pro.</p><button type="button" class="btn btn-dark" data-subscription-checkout="pro">Улучшить до Pro</button></article>' : ''}
      <article class="subscription-action-card subscription-management-card"><h3>Оформление профиля</h3><p>Выбери фон, который будет отображаться в твоём профиле Telegram-бота.</p><button type="button" class="btn btn-outline subscription-interactive-button subscription-profile-button" id="profileBackgroundsOpen"><span class="subscription-button-icon" aria-hidden="true">✦</span><span>Фон профиля в боте</span><span class="subscription-button-arrow" aria-hidden="true"></span></button></article>
      <article class="subscription-action-card subscription-management-card"><h3>Управление подпиской</h3><p>Отключение сразу завершит доступ к Fernie+ и Pro.</p><button type="button" class="btn btn-danger subscription-interactive-button subscription-cancel-button" id="cancelSubscriptionButton"><span class="subscription-button-icon" aria-hidden="true">×</span><span>Отменить подписку</span><span class="subscription-button-arrow" aria-hidden="true"></span></button></article>`;
  const statusEyebrow = tier === 'pro' ? 'Fernie+ Pro' : tier === 'plus' ? 'Fernie+' : 'Статус подписки';
  const statusBadge = tier === 'none' ? 'Не активна' : tier === 'pro' ? 'Pro активна' : 'Активна';
  const statusSymbol = tier === 'none' ? '−' : '✓';
  body.innerHTML = `<section class="subscription-status-card ${tier} ${tier === 'none' ? '' : 'active'}" data-tier="${tier}" aria-live="polite">
    <div class="subscription-status-orb" aria-hidden="true"><span class="subscription-status-orb-symbol">${statusSymbol}</span></div>
    <div class="subscription-status-copy">
      <div class="subscription-status-eyebrow"><span class="subscription-status-dot"></span>${statusEyebrow}</div>
      <div class="subscription-status-title">${title}</div>
      <div class="subscription-status-desc">${description}</div>
    </div>
    <div class="subscription-status-badge"><span class="subscription-status-badge-icon">${tier === 'none' ? '−' : '✓'}</span>${statusBadge}</div>
  </section><div class="subscription-actions-grid">${actions}</div>`;
  const statusCard = body.querySelector('.subscription-status-card');
  statusCard?.addEventListener('pointermove', event => {
    if(event.pointerType !== 'mouse') return;
    const bounds = statusCard.getBoundingClientRect();
    statusCard.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    statusCard.style.setProperty('--pointer-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  });
  statusCard?.addEventListener('pointerleave', () => {
    statusCard.style.removeProperty('--pointer-x');
    statusCard.style.removeProperty('--pointer-y');
  });
  body.querySelector('[data-subscription-checkout]')?.addEventListener('click', event => {
    const plan = event.currentTarget.dataset.subscriptionCheckout || 'fp';
    const checkoutUrl = new URL('https://www.ferniex.ru/oplatapodpiski.html');
    checkoutUrl.searchParams.set('userId', currentUser.id);
    checkoutUrl.searchParams.set('username', currentUser.username);
    checkoutUrl.searchParams.set('plan', plan);
    checkoutUrl.searchParams.set('duration', '30d');
    checkoutUrl.searchParams.set('method', plan === 'pro' ? 'stars' : 'seeds');
    window.location.href = checkoutUrl.toString();
  });
  $('profileBackgroundsOpen')?.addEventListener('click', () => openProfileBackgrounds());
  $('cancelSubscriptionButton')?.addEventListener('click', cancelSubscription);
}

async function loadSubscription(refresh = false){
  if(loaded.subscription && !refresh) return; loaded.subscription = true;
  const body = $('plansBody');
  try{
    const [fpRes, proRes] = await Promise.all([
      fetch(`${API}/api/fernieplus/${currentUser.id}`),
      fetch(`${API}/api/fernieplus/pro/${currentUser.id}`)
    ]);
    const fp = await fpRes.json();
    const pro = await proRes.json();

    const fpActive = !!fp.active;
    const proActive = !!pro.active;

    renderSubscriptionCards(fpActive, proActive);
  } catch(e){
    body.innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('warn')}</div><div class="title">Не удалось загрузить</div><div class="desc">Попробуй обновить страницу.</div></div>`;
  }
}

async function loadThirdParty(){
  if(loaded.thirdparty) return; loaded.thirdparty = true;
  try{
    const res = await fetch(`${API}/api/third-party-games/${currentUser.id}`);
    const data = await res.json();
    const games = data.games || [];
    if(!games.length){
      $('tpBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('joystick')}</div><div class="title">Пока ничего не привязано</div><div class="desc">Здесь появятся игровые аккаунты, связанные с твоим FernieID.</div></div>`;
      return;
    }
    $('tpBody').innerHTML = games.map((game, index) => {
      const profiles = Array.isArray(game.profiles) ? game.profiles.map(String) : [];
      return `<button type="button" class="game-card" data-game-index="${index}" aria-label="Открыть сведения: ${escapeHtml(game.name)}">
        <span class="game-ico game-ico-minecraft" aria-hidden="true"><span class="minecraft-icon">▦</span></span>
        <span class="game-card-copy">
          <span class="game-card-heading"><span class="game-name">${escapeHtml(game.name)}</span><span class="game-card-arrow" aria-hidden="true">›</span></span>
          <span class="game-profiles">${profiles.length ? `${profiles.length} ${profiles.length === 1 ? 'профиль' : profiles.length < 5 ? 'профиля' : 'профилей'} · ${profiles.map(escapeHtml).join(', ')}` : 'Профили не найдены'}</span>
          <span class="game-card-meta">Подключено к FernieID</span>
        </span>
      </button>`;
    }).join('');
    $('tpBody').querySelectorAll('[data-game-index]').forEach(button => {
      button.addEventListener('click', () => openGameDetails(games[Number(button.dataset.gameIndex)]));
    });
  } catch(e){
    $('tpBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('warn')}</div><div class="title">Не удалось загрузить</div></div>`;
  }
}

function openGameDetails(game){
  if(!game) return;
  const profiles = Array.isArray(game.profiles) ? game.profiles.map(String).filter(Boolean) : [];
  const profileRows = profiles.length
    ? profiles.map((profile, index) => `<div class="game-profile-row">
        <span class="game-profile-index">${String(index + 1).padStart(2, '0')}</span>
        <span class="game-profile-name">${escapeHtml(profile)}</span>
        <button type="button" class="game-copy-profile" data-copy-game-profile="${index}" aria-label="Скопировать ник ${escapeHtml(profile)}" title="Скопировать ник">⧉</button>
      </div>`).join('')
    : '<div class="empty-box" style="padding:1rem 0;"><div class="desc">У этого игрового аккаунта пока нет профилей Minecraft.</div></div>';
  const name = escapeHtml(game.name || 'Игровой аккаунт');
  openModal(`<div class="game-detail-shell">
    <button type="button" class="game-modal-close" id="gameDetailsClose" aria-label="Закрыть">×</button>
    <div class="game-detail-hero">
      <span class="game-ico game-ico-minecraft" aria-hidden="true"><span class="minecraft-icon">▦</span></span>
      <div><div class="game-detail-eyebrow">ПОДКЛЮЧЁННАЯ ИГРА</div><div class="game-detail-title">${name}</div><div class="game-detail-subtitle">Данные игровых профилей, связанных с этим FernieID</div></div>
    </div>
    <div class="game-detail-summary">
      <div class="game-detail-stat"><div class="game-detail-stat-label">Подключение</div><div class="game-detail-stat-value">Активно</div></div>
      <div class="game-detail-stat"><div class="game-detail-stat-label">Профили</div><div class="game-detail-stat-value">${profiles.length}</div></div>
      <div class="game-detail-stat"><div class="game-detail-stat-label">FernieID</div><div class="game-detail-stat-value">#${escapeHtml(currentUser?.id || '—')}</div></div>
      <div class="game-detail-stat"><div class="game-detail-stat-label">Платформа</div><div class="game-detail-stat-value">Minecraft</div></div>
    </div>
    <section class="game-detail-section">
      <div class="game-detail-section-head"><h2 class="game-detail-section-title">Профили Minecraft</h2><span class="game-detail-section-note">${profiles.length} ${profiles.length === 1 ? 'профиль' : profiles.length < 5 ? 'профиля' : 'профилей'}</span></div>
      <div class="game-detail-profiles">${profileRows}</div>
    </section>
    <div class="game-detail-footnote">Здесь показаны все профили, которые сейчас передаёт игровой лаунчер для этого аккаунта FernieID.</div>
  </div>`);
  const modal = $('genericModal');
  modal.classList.add('game-details-active');
  $('gameDetailsClose').addEventListener('click', closeModal);
  $('genericModalBox').querySelectorAll('[data-copy-game-profile]').forEach(button => {
    button.addEventListener('click', async () => {
      const profile = profiles[Number(button.dataset.copyGameProfile)];
      let copied = false;
      try{
        if(navigator.clipboard?.writeText){
          await navigator.clipboard.writeText(profile);
          copied = true;
        }
      } catch{}
      if(!copied){
        const input = document.createElement('textarea');
        input.value = profile;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        copied = document.execCommand('copy');
        input.remove();
      }
      if(copied){
        button.textContent = '✓';
        showToastSafe(`Ник ${profile} скопирован`);
        setTimeout(() => { if(button.isConnected) button.textContent = '⧉'; }, 1200);
      } else showToastSafe('Не удалось скопировать ник');
    });
  });
}

/* ══════════════════════════════════════════
   СОЦИАЛИЗАЦИЯ — Главная: лента постов, лайки, просмотры, друзья, поиск
   ══════════════════════════════════════════ */
let socialFeedCursor = null;
let socialFeedHasMore = false;
let socialFeedLoading = false;
const socialFeedPostIds = new Set();
const socialViewedPosts = new Set();

const socialViewObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) registerPostView(entry.target.dataset.postId);
  });
}, { threshold: 0.6 });

function showSocialListPanel(){
  $('socialProfilePanel').style.display = 'none';
  $('socialListPanel').style.display = '';
}

async function loadSocial(){
  showSocialListPanel();
  if(loaded.social) return; loaded.social = true;
  await loadSocialFeed(true);
}

function postAvatarHtml(user, size){
  const cls = size === 'lg' ? 'author-modal-avatar' : 'post-avatar';
  const style = user.avatarUrl ? `background-image:url('${user.avatarUrl}')` : '';
  return `<div class="${cls}" style="${style}">${user.avatarUrl ? '' : escapeHtml((user.username||'?')[0].toUpperCase())}</div>`;
}

function timeAgo(dateStr){
  const diff = Date.now() - new Date(dateStr).getTime();
  const min = Math.floor(diff / 60000);
  if(min < 1) return 'только что';
  if(min < 60) return `${min} мин назад`;
  const hrs = Math.floor(min / 60);
  if(hrs < 24) return `${hrs} ч назад`;
  const days = Math.floor(hrs / 24);
  if(days < 7) return `${days} дн назад`;
  return new Date(dateStr).toLocaleDateString('ru-RU');
}

function renderPostCard(p){
  const media = p.images.map(url => `<img src="${url}" loading="lazy" alt="">`).join('');
  const dots = p.images.length > 1 ? `<div class="post-media-dots">${p.images.map(()=>'<div class="post-media-dot"></div>').join('')}</div>` : '';
  return `
    <div class="post-card" data-post-id="${p.id}">
      <div class="post-card-head" data-open-author="${p.author.id}">
        ${postAvatarHtml(p.author)}
        <div>
          <div class="post-author-name">${escapeHtml(p.author.username)}</div>
          <div class="post-time">${timeAgo(p.createdAt)}</div>
        </div>
      </div>
      <div class="post-media">${media}${dots}</div>
      <div class="post-body">
        ${p.description ? `<div class="post-desc">${escapeHtml(p.description)}</div>` : ''}
        <div class="post-actions">
          <div class="post-action ${p.likedByMe ? 'liked' : ''}" data-like-btn><i class="cico cico-heart"></i><span>${p.likes}</span></div>
          <div class="post-action static"><i class="cico cico-eye"></i><span>${p.views}</span></div>
        </div>
        ${postCommentsHtml(p.commentCount)}
      </div>
    </div>`;
}

function postCommentsHtml(count = null){
  const total = Number.isInteger(count) ? count : '';
  return `<button type="button" class="post-comment-toggle" data-comment-toggle aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-9.5A7.5 7.5 0 0 1 10.5 4h2A7.5 7.5 0 0 1 20 11.5Z"/><path d="M8 11h8M8 14h5"/></svg><span>Комментарии</span><span class="post-comment-count" data-comment-count>${total}</span></button>
    <section class="post-comments" data-comment-panel hidden><div class="post-comments-head">Комментарии <span class="post-comment-count" data-comments-total>${total}</span></div><div class="post-comments-list" data-comments-list><div class="post-comments-empty">Загружаем комментарии…</div></div><form class="post-comment-form" data-comment-form><input class="post-comment-input" type="text" maxlength="1000" autocomplete="off" placeholder="Написать комментарий…" aria-label="Текст комментария"><button class="post-comment-submit" type="submit">Отправить</button></form></section>`;
}

function renderPostComment(comment){
  const author = comment.author || {};
  const avatar = author.avatarUrl
    ? `<img src="${escapeHtml(author.avatarUrl)}" alt="">`
    : escapeHtml((author.username || '?')[0].toUpperCase());
  const deleteButton = String(author.id) === String(currentUser.id)
    ? `<button type="button" class="post-comment-delete" data-delete-comment="${escapeHtml(comment.id)}" aria-label="Удалить комментарий">Удалить</button>`
    : '';
  return `<article class="post-comment" data-comment-id="${escapeHtml(comment.id)}"><div class="post-comment-avatar">${avatar}</div><div class="post-comment-content"><div class="post-comment-meta"><span class="post-comment-author">${escapeHtml(author.username || 'Пользователь')}</span><span class="post-comment-time">${timeAgo(comment.createdAt)}</span>${deleteButton}</div><div class="post-comment-body">${escapeHtml(comment.body)}</div></div></article>`;
}

async function loadPostComments(postId, panel){
  const list = panel.querySelector('[data-comments-list]');
  list.innerHTML = '<div class="post-comments-empty">Загружаем комментарии…</div>';
  try{
    const data = await socialChatRequest(`/api/social/posts/${encodeURIComponent(postId)}/comments`);
    const comments = data.comments || [];
    list.innerHTML = comments.length ? comments.map(renderPostComment).join('') : '<div class="post-comments-empty">Пока нет комментариев</div>';
    panel.dataset.loaded = 'true';
    const total = Number.isInteger(data.count) ? data.count : comments.length;
    panel.closest('.post-card').querySelector('[data-comment-count]').textContent = String(total);
    panel.querySelector('[data-comments-total]').textContent = String(total);
  } catch(error){
    list.innerHTML = `<div class="post-comments-error">${escapeHtml(error.message || 'Не удалось загрузить комментарии')}</div>`;
  }
}

function attachPostCommentHandlers(card){
  const toggle = card.querySelector('[data-comment-toggle]');
  const panel = card.querySelector('[data-comment-panel]');
  if(!toggle || !panel) return;
  const postId = card.dataset.postId;
  if(!toggle.dataset.bound){
    toggle.dataset.bound = 'true';
    toggle.addEventListener('click', async () => {
      const opening = panel.hidden;
      panel.hidden = !opening;
      toggle.setAttribute('aria-expanded', String(opening));
      if(opening && panel.dataset.loaded !== 'true') await loadPostComments(postId, panel);
      if(opening) panel.querySelector('.post-comment-input').focus();
    });
  }
  const form = panel.querySelector('[data-comment-form]');
  if(!form.dataset.bound){
    form.dataset.bound = 'true';
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const input = form.querySelector('.post-comment-input');
      const button = form.querySelector('.post-comment-submit');
      const body = input.value.trim();
      if(!body) return;
      button.disabled = true;
      try{
        await socialChatRequest(`/api/social/posts/${encodeURIComponent(postId)}/comments`, {
          method:'POST', body:JSON.stringify({ body })
        });
        input.value = '';
        await loadPostComments(postId, panel);
      } catch(error){
        showToastSafe(error.message || 'Не удалось отправить комментарий');
      } finally{
        button.disabled = false;
      }
    });
  }
  const list = panel.querySelector('[data-comments-list]');
  if(!list.dataset.bound){
    list.dataset.bound = 'true';
    list.addEventListener('click', async event => {
      const button = event.target.closest('[data-delete-comment]');
      if(!button) return;
      if(!await confirmModal('Удалить этот комментарий?', { title:'Удалить комментарий', okLabel:'Удалить', danger:true })) return;
      button.disabled = true;
      try{
        await socialChatRequest(`/api/social/posts/${encodeURIComponent(postId)}/comments/${encodeURIComponent(button.dataset.deleteComment)}`, { method:'DELETE' });
        await loadPostComments(postId, panel);
      } catch(error){
        button.disabled = false;
        showToastSafe(error.message || 'Не удалось удалить комментарий');
      }
    });
  }
}

async function loadSocialFeed(reset){
  if(socialFeedLoading) return;
  socialFeedLoading = true;
  if(reset){
    socialFeedCursor = null;
    socialFeedPostIds.clear();
    $('feedBody').innerHTML = `<div class="loader">Загрузка…</div>`;
  }
  try{
    const query = new URLSearchParams({ limit:'10' });
    if(socialFeedCursor) query.set('before', JSON.stringify(socialFeedCursor));
    const res = await fetch(`${API}/api/social/feed/${encodeURIComponent(currentUser.id)}?${query}`);
    const data = await res.json();
    const posts = data.posts || [];
    socialFeedHasMore = !!data.hasMore && posts.length > 0;
    if(posts.length){
      const lastPost = posts[posts.length - 1];
      socialFeedCursor = { createdAt:lastPost.createdAt, id:lastPost.id };
    }
    if(reset && !posts.length){
      $('feedBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('bars')}</div><div class="title">Пока пусто</div><div class="desc">Здесь появятся фото, которые опубликуют люди.</div></div>`;
    } else {
      const uniquePosts = posts.filter(post => {
        const id = String(post.id);
        if(socialFeedPostIds.has(id)) return false;
        socialFeedPostIds.add(id);
        return true;
      });
      const html = uniquePosts.map(renderPostCard).join('');
      if(reset) $('feedBody').innerHTML = html;
      else if(html) $('feedBody').insertAdjacentHTML('beforeend', html);
    }
    $('feedLoadMoreWrap').style.display = socialFeedHasMore ? '' : 'none';
    attachFeedCardHandlers();
  } catch(e){
    if(reset) $('feedBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('warn')}</div><div class="title">Не удалось загрузить</div></div>`;
  } finally{
    socialFeedLoading = false;
  }
}
$('feedLoadMoreBtn').addEventListener('click', () => loadSocialFeed(false));

function attachFeedCardHandlers(){
  document.querySelectorAll('.post-card').forEach(card => {
    const postId = card.dataset.postId;
    if(!card.dataset.observed){ card.dataset.observed = '1'; socialViewObserver.observe(card); }
    const head = card.querySelector('[data-open-author]');
    if(head && !head.dataset.bound){ head.dataset.bound = '1'; head.addEventListener('click', () => openAuthorModal(head.dataset.openAuthor)); }
    const likeBtn = card.querySelector('[data-like-btn]');
    if(likeBtn && !likeBtn.dataset.bound){ likeBtn.dataset.bound = '1'; likeBtn.addEventListener('click', () => toggleLike(postId, likeBtn)); }
    attachPostCommentHandlers(card);
  });
}

async function registerPostView(postId){
  if(socialViewedPosts.has(postId)) return;
  socialViewedPosts.add(postId);
  try{
    const res = await fetch(`${API}/api/social/posts/${postId}/view`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ userId: currentUser.id })
    });
    const data = await res.json();
    const card = document.querySelector(`.post-card[data-post-id="${postId}"]`);
    if(data.success && card){
      const span = card.querySelector('.post-action.static span');
      if(span) span.textContent = String((parseInt(span.textContent)||0) + 1);
    }
    if(card) socialViewObserver.unobserve(card);
  } catch(e){}
}

async function toggleLike(postId, btn){
  const wasLiked = btn.classList.contains('liked');
  const span = btn.querySelector('span');
  btn.classList.toggle('liked', !wasLiked);
  span.textContent = String((parseInt(span.textContent)||0) + (wasLiked ? -1 : 1));
  try{
    const res = await fetch(`${API}/api/social/posts/${postId}/like`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ userId: currentUser.id, action: wasLiked ? 'unlike' : 'like' })
    });
    const data = await res.json();
    if(data.success) span.textContent = String(data.likes);
  } catch(e){}
}

/* ---------- модалка автора поста: ава / ник / [добавить в друзья][открыть профиль][написать сообщение] ---------- */
async function openAuthorModal(userId){
  openModal(`<div class="author-modal"><div class="loader">Загрузка…</div></div>`);
  $('genericModal').classList.add('author-active');
  try{
    const res = await fetch(`${API}/api/social/profile/${userId}?viewerId=${currentUser.id}`);
    const data = await res.json();
    if(!data.success){ closeModal(); showToastSafe('Не удалось загрузить профиль'); return; }
    renderAuthorModal(data.user, data.isFriend);
  } catch(e){ closeModal(); showToastSafe('Ошибка соединения'); }
}
function renderAuthorModal(user, isFriend){
  const isMe = String(user.id) === String(currentUser.id);
  const avatarStyle = user.avatar_url ? `background-image:url('${user.avatar_url}')` : '';
  $('genericModalBox').innerHTML = `
    <div class="author-modal">
      <div class="author-modal-banner" aria-hidden="true"></div>
      <div class="author-modal-identity">
        <div class="author-modal-avatar" style="${avatarStyle}">${user.avatar_url ? '' : escapeHtml((user.username||'?')[0].toUpperCase())}</div>
        <div class="author-modal-name">${escapeHtml(user.username)}</div>
      </div>
      <div class="author-modal-actions">
        ${isMe ? '' : `<button class="btn ${isFriend ? 'btn-outline' : 'btn-dark'}" id="authorFriendBtn">${isFriend ? 'В друзьях' : 'Добавить в друзья'}</button>`}
        <button class="btn btn-outline" id="authorProfileBtn">Открыть профиль</button>
        ${isMe ? '' : `<button class="btn btn-outline" id="authorMsgBtn">Написать сообщение</button>`}
      </div>
    </div>`;
  const banner = $('genericModalBox').querySelector('.author-modal-banner');
  if(user.banner_url) banner.style.backgroundImage = `url("${user.banner_url.replace(/["\\]/g, '\\$&')}")`;
  const friendBtn = $('authorFriendBtn');
  if(friendBtn) friendBtn.onclick = async () => {
    friendBtn.disabled = true;
    try{
      const res = await fetch(`${API}/api/social/friends/toggle`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ userId: currentUser.id, targetId: user.id, action: isFriend ? 'remove' : 'add' })
      });
      const data = await res.json();
      if(data.success) renderAuthorModal(user, !isFriend);
      else { showToastSafe(data.error || 'Не удалось выполнить действие'); friendBtn.disabled = false; }
    } catch(e){ showToastSafe('Ошибка соединения'); friendBtn.disabled = false; }
  };
  $('authorProfileBtn').onclick = () => { closeModal(); openSocialProfile(user.id); };
  const msgBtn = $('authorMsgBtn');
  if(msgBtn) msgBtn.onclick = () => { closeModal(); goToSocialChatTab(user); };
}

/* ---------- профиль пользователя внутри соц. раздела ---------- */
async function openSocialProfile(userId){
  $('socialListPanel').style.display = 'none';
  $('socialProfilePanel').style.display = '';
  $('socialProfileBody').innerHTML = `<div class="loader">Загрузка…</div>`;
  try{
    const [profileRes, postsRes] = await Promise.all([
      fetch(`${API}/api/social/profile/${userId}?viewerId=${currentUser.id}`),
      fetch(`${API}/api/social/feed/${currentUser.id}?authorId=${userId}&limit=50`)
    ]);
    const profileData = await profileRes.json();
    const postsData = await postsRes.json();
    if(!profileData.success){ $('socialProfileBody').innerHTML = `<div class="empty-box"><div class="title">Не удалось загрузить профиль</div></div>`; return; }
    renderSocialProfile(profileData.user, profileData.isFriend, postsData.posts || []);
  } catch(e){
    $('socialProfileBody').innerHTML = `<div class="empty-box"><div class="title">Не удалось загрузить профиль</div></div>`;
  }
}

// Карточка публикации на странице чужого/своего профиля — без шапки автора
// (он и так известен из контекста страницы), только дата + лайк + просмотр
function renderProfilePostCard(p){
  const media = p.images.map(url => `<img src="${url}" loading="lazy" alt="">`).join('');
  const dots = p.images.length > 1 ? `<div class="post-media-dots">${p.images.map(()=>'<div class="post-media-dot"></div>').join('')}</div>` : '';
  return `
    <div class="post-card" data-post-id="${p.id}">
      <div class="post-card-head" style="cursor:default;justify-content:flex-end;">
        <div class="post-time">${timeAgo(p.createdAt)}</div>
      </div>
      <div class="post-media">${media}${dots}</div>
      <div class="post-body">
        ${p.description ? `<div class="post-desc">${escapeHtml(p.description)}</div>` : ''}
        <div class="post-actions">
          <div class="post-action ${p.likedByMe ? 'liked' : ''}" data-like-btn><i class="cico cico-heart"></i><span>${p.likes}</span></div>
          <div class="post-action static"><i class="cico cico-eye"></i><span>${p.views}</span></div>
        </div>
        ${postCommentsHtml(p.commentCount)}
      </div>
    </div>`;
}
function attachProfileFeedHandlers(){
  document.querySelectorAll('#socialProfileBody .post-card').forEach(card => {
    const postId = card.dataset.postId;
    if(!card.dataset.observed){ card.dataset.observed = '1'; socialViewObserver.observe(card); }
    const likeBtn = card.querySelector('[data-like-btn]');
    if(likeBtn && !likeBtn.dataset.bound){ likeBtn.dataset.bound = '1'; likeBtn.addEventListener('click', () => toggleLike(postId, likeBtn)); }
    attachPostCommentHandlers(card);
  });
}

function renderSocialProfile(user, isFriend, posts){
  const isMe = String(user.id) === String(currentUser.id);
  const initial = escapeHtml((user.username||'?')[0].toUpperCase());
  const avatarStyle = user.avatar_url ? `background-image:url('${user.avatar_url}')` : '';
  const bannerStyle = user.banner_url ? `background-image:url('${user.banner_url}')` : '';
  $('socialProfileBody').dataset.userId = String(user.id);
  $('socialProfileBody').innerHTML = `
    <div class="profile-banner-wrap${user.banner_url ? ' has-img' : ''}" style="${bannerStyle};margin-top:0;"></div>
    <div class="profile-head-row" style="padding:0;">
      <div class="profile-big-avatar-wrap">
        <div class="profile-big-avatar" style="${avatarStyle}">${user.avatar_url ? '' : initial}</div>
      </div>
      <div class="profile-head-name">
        <div class="nm">${escapeHtml(user.username)}</div>
        <div class="sub">FernieID аккаунт</div>
      </div>
    </div>
    ${isMe ? '' : `
      <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-bottom:1.4rem;">
        <button class="btn btn-sm ${isFriend ? 'btn-outline' : 'btn-dark'}" id="spFriendBtn">${isFriend ? 'В друзьях' : 'Добавить в друзья'}</button>
        <button class="btn btn-sm btn-outline" id="spMsgBtn">Написать</button>
      </div>
    `}
    <div class="section-divider"></div>
    <div class="social-profile-sections" role="tablist" aria-label="Разделы профиля">
      <span class="social-profile-section-slider" aria-hidden="true"></span>
      <button type="button" class="social-profile-section-tab active" id="spPostsTab" role="tab" aria-selected="true" aria-controls="spPostsSection">Публикации</button>
      <button type="button" class="social-profile-section-tab" id="spGiftsTab" role="tab" aria-selected="false" aria-controls="spGiftsSection">Подарки</button>
    </div>
    <section class="social-profile-section" id="spPostsSection" role="tabpanel" aria-labelledby="spPostsTab">
      ${posts.length ? `<div style="display:flex;flex-direction:column;gap:1.1rem;">${posts.map(renderProfilePostCard).join('')}</div>`
        : `<div class="empty-box"><div class="emoji-ico">${icon('cards')}</div><div class="title">Пока нет постов</div></div>`}
    </section>
    <section class="social-profile-section" id="spGiftsSection" role="tabpanel" aria-labelledby="spGiftsTab" hidden>
      <div class="loader">Загружаем подарки…</div>
    </section>
  `;
  attachProfileFeedHandlers();
  requestAnimationFrame(() => positionSocialProfileSectionSlider($('spPostsTab').parentElement));
  $('spPostsTab').addEventListener('click', () => setSocialProfileSection('posts', user));
  $('spGiftsTab').addEventListener('click', () => setSocialProfileSection('gifts', user));
  const friendBtn = $('spFriendBtn');
  if(friendBtn) friendBtn.onclick = async () => {
    friendBtn.disabled = true;
    try{
      const res = await fetch(`${API}/api/social/friends/toggle`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ userId: currentUser.id, targetId: user.id, action: isFriend ? 'remove' : 'add' })
      });
      const data = await res.json();
      if(data.success) renderSocialProfile(user, !isFriend, posts);
      else { showToastSafe(data.error || 'Не удалось выполнить действие'); friendBtn.disabled = false; }
    } catch(e){ showToastSafe('Ошибка соединения'); friendBtn.disabled = false; }
  };
  const msgBtn = $('spMsgBtn');
  if(msgBtn) msgBtn.onclick = () => goToSocialChatTab(user);
}

const socialProfileGiftCache = new Map();

function setSocialProfileSection(section, user){
  const showGifts = section === 'gifts';
  $('spPostsTab').classList.toggle('active', !showGifts);
  $('spPostsTab').setAttribute('aria-selected', String(!showGifts));
  $('spGiftsTab').classList.toggle('active', showGifts);
  $('spGiftsTab').setAttribute('aria-selected', String(showGifts));
  $('spPostsSection').hidden = showGifts;
  $('spGiftsSection').hidden = !showGifts;
  requestAnimationFrame(() => positionSocialProfileSectionSlider($('spGiftsTab').parentElement));
  if(showGifts) loadSocialProfileGifts(user);
}

function positionSocialProfileSectionSlider(container){
  const slider = container?.querySelector('.social-profile-section-slider');
  const active = container?.querySelector('.social-profile-section-tab.active');
  if(!slider || !active) return;
  const containerRect = container.getBoundingClientRect();
  const activeRect = active.getBoundingClientRect();
  slider.style.width = `${activeRect.width}px`;
  slider.style.transform = `translateX(${activeRect.left - containerRect.left - 4}px)`;
}

function renderSocialProfileGifts(items, sectionId = 'spGiftsSection'){
  const section = $(sectionId);
  if(!items.length){
    section.innerHTML = `<div class="empty-box"><div class="udg-inventory-icon"><i class="cico cico-cards"></i></div><div class="title">Подарков пока нет</div><div class="desc">UDG-подарки пользователя появятся здесь.</div></div>`;
    return;
  }
  section.innerHTML = `<div class="social-profile-gift-grid">${items.map((item, index) => `
    <article class="social-profile-gift" data-profile-gift="${index}" role="button" tabindex="0" aria-label="Показать подарок ${escapeHtml(item.model_name || item.gift_id || 'UDG')}">
      <div class="social-profile-gift-art">${item.image_url ? `<img src="${escapeHtml(item.image_url)}" alt="${escapeHtml(item.model_name || 'UDG-подарок')}" loading="lazy">` : `<span class="udg-gift-no-image">${escapeHtml((item.model_name || item.gift_id || 'G')[0].toUpperCase())}</span>`}</div>
      <div class="social-profile-gift-copy">
        <div class="social-profile-gift-title">${escapeHtml(item.model_name || item.gift_id || 'UDG-подарок')}</div>
        <div class="social-profile-gift-meta">${escapeHtml(item.collection_name || 'UDG')} · ${escapeHtml(item.background_name || item.background_id || 'Без фона')}</div>
        <div class="social-profile-gift-foot">
          ${item.listed ? `<div class="social-profile-gift-price">${Number(item.listing_price ?? item.price ?? 0).toLocaleString('ru-RU')} <span>FC</span></div>` : '<span class="social-profile-gift-meta">В коллекции</span>'}
          ${item.listed ? '<span class="udg-gift-market-badge">НА РЫНКЕ</span>' : ''}
        </div>
      </div>
    </article>`).join('')}</div>`;
  section.querySelectorAll('[data-profile-gift]').forEach((card, index) => {
    const item = items[index];
    if(item.background_url) card.querySelector('.social-profile-gift-art').style.setProperty('--gift-background', `url("${item.background_url.replace(/["\\]/g, '\\$&')}")`);
    card.addEventListener('click', () => openUdgGiftDetails(item.uid, sectionId === 'myProfileGiftsSection', item));
    card.addEventListener('keydown', event => {
      if(event.key === 'Enter' || event.key === ' '){
        event.preventDefault();
        openUdgGiftDetails(item.uid, sectionId === 'myProfileGiftsSection', item);
      }
    });
  });
}

async function loadSocialProfileGifts(user, sectionId = 'spGiftsSection'){
  const section = $(sectionId);
  const userId = String(user.id);
  const isCurrentProfile = () => section.isConnected && (sectionId === 'spGiftsSection'
    ? $('socialProfileBody').dataset.userId === userId
    : String(currentUser?.id) === userId);
  if(socialProfileGiftCache.has(userId)){
    const items = socialProfileGiftCache.get(userId);
    if(String(currentUser?.id) === userId) udgInventoryCache = items;
    renderSocialProfileGifts(items, sectionId);
    return;
  }
  section.innerHTML = '<div class="loader">Загружаем подарки…</div>';
  try{
    const response = await fetch(`${API}/api/udg/inventory/${encodeURIComponent(user.id)}`);
    const data = await response.json();
    if(!response.ok || !data.success) throw new Error(data.error || 'Не удалось загрузить подарки');
    if(!isCurrentProfile()) return;
    const items = Array.isArray(data.items) ? data.items : [];
    socialProfileGiftCache.set(userId, items);
    if(String(currentUser?.id) === userId) udgInventoryCache = items;
    renderSocialProfileGifts(items, sectionId);
  } catch(error){
    if(isCurrentProfile()) section.innerHTML = `<div class="empty-box"><div class="title">Не удалось загрузить подарки</div><div class="desc">${escapeHtml(error.message || 'Ошибка соединения')}</div></div>`;
  }
}
$('socialProfileBack').addEventListener('click', showSocialListPanel);

/* ══════════════════════════════════════════
   СОЦИАЛИЗАЦИЯ — Мой профиль: свои посты + управление (троеточие  Удалить)
   ══════════════════════════════════════════ */
let myProfilePostsCache = [];

function closeAllPostMenus(){
  document.querySelectorAll('.post-menu-dropdown.open').forEach(d => d.classList.remove('open'));
}
document.addEventListener('click', (e) => {
  if(!e.target.closest('.post-menu-wrap')) closeAllPostMenus();
});

async function loadMyProfileTab(){
  $('myProfileBody').innerHTML = `<div class="loader">Загрузка…</div>`;
  try{
    const [profileRes, postsRes] = await Promise.all([
      fetch(`${API}/api/social/profile/${currentUser.id}?viewerId=${currentUser.id}`),
      fetch(`${API}/api/social/feed/${currentUser.id}?authorId=${currentUser.id}&limit=50`)
    ]);
    const profileData = await profileRes.json();
    const postsData = await postsRes.json();
    if(!profileData.success){ $('myProfileBody').innerHTML = `<div class="empty-box"><div class="title">Не удалось загрузить профиль</div></div>`; return; }
    myProfilePostsCache = postsData.posts || [];
    renderMyProfileTab(profileData.user, myProfilePostsCache);
  } catch(e){
    $('myProfileBody').innerHTML = `<div class="empty-box"><div class="title">Не удалось загрузить профиль</div></div>`;
  }
}

function renderMyProfileEmptyHtml(){
  return `<div class="empty-box"><div class="emoji-ico">${icon('cards')}</div><div class="title">Пока нет постов</div><div class="desc">Опубликуй фото на «Главной», и оно появится здесь.</div></div>`;
}

function renderMyPostCard(p){
  const media = p.images.map(url => `<img src="${url}" loading="lazy" alt="">`).join('');
  const dotsHtml = p.images.length > 1 ? `<div class="post-media-dots">${p.images.map(()=>'<div class="post-media-dot"></div>').join('')}</div>` : '';
  return `
    <div class="post-card" data-post-id="${p.id}">
      <div class="post-card-head" style="cursor:default;justify-content:space-between;">
        <div class="post-time">${timeAgo(p.createdAt)}</div>
        <div class="post-menu-wrap">
          <div class="post-menu-btn" data-menu-btn="${p.id}" title="Управление">${icon('dots')}</div>
          <div class="post-menu-dropdown" id="postMenu-${p.id}">
            <div class="post-menu-item danger" data-delete-post="${p.id}">${icon('cross')}Удалить</div>
          </div>
        </div>
      </div>
      <div class="post-media">${media}${dotsHtml}</div>
      <div class="post-body">
        ${p.description ? `<div class="post-desc">${escapeHtml(p.description)}</div>` : ''}
        <div class="post-actions">
          <div class="post-action ${p.likedByMe ? 'liked' : ''}" data-like-btn><i class="cico cico-heart"></i><span>${p.likes}</span></div>
          <div class="post-action static"><i class="cico cico-eye"></i><span>${p.views}</span></div>
        </div>
        ${postCommentsHtml(p.commentCount)}
      </div>
    </div>`;
}

function renderMyProfileTab(user, posts){
  const initial = escapeHtml((user.username||'?')[0].toUpperCase());
  const avatarStyle = user.avatar_url ? `background-image:url('${user.avatar_url}')` : '';
  const bannerStyle = user.banner_url ? `background-image:url('${user.banner_url}')` : '';
  $('myProfileBody').innerHTML = `
    <div class="profile-banner-wrap${user.banner_url ? ' has-img' : ''}" style="${bannerStyle};margin:0;height:110px;border-radius:20px;"></div>
    <div class="profile-head-row" style="padding:0;margin-top:-34px;">
      <div class="profile-big-avatar-wrap">
        <div class="profile-big-avatar" style="${avatarStyle};width:72px;height:72px;font-size:1.6rem;">${user.avatar_url ? '' : initial}</div>
      </div>
      <div class="profile-head-name">
        <div class="nm">${escapeHtml(user.username)}</div>
        <div class="sub">Мой профиль</div>
      </div>
    </div>
    <div class="section-divider"></div>
    <div class="social-profile-sections" role="tablist" aria-label="Разделы моего профиля">
      <span class="social-profile-section-slider" aria-hidden="true"></span>
      <button type="button" class="social-profile-section-tab active" id="myProfilePostsTab" role="tab" aria-selected="true" aria-controls="myProfilePostsSection">Публикации</button>
      <button type="button" class="social-profile-section-tab" id="myProfileGiftsTab" role="tab" aria-selected="false" aria-controls="myProfileGiftsSection">Подарки</button>
    </div>
    <section class="social-profile-section" id="myProfilePostsSection" role="tabpanel" aria-labelledby="myProfilePostsTab">
      <div id="myProfilePostsList">
        ${posts.length ? posts.map(renderMyPostCard).join('') : renderMyProfileEmptyHtml()}
      </div>
    </section>
    <section class="social-profile-section" id="myProfileGiftsSection" role="tabpanel" aria-labelledby="myProfileGiftsTab" hidden>
      <div class="loader">Загружаем подарки…</div>
    </section>
  `;
  requestAnimationFrame(() => positionSocialProfileSectionSlider($('myProfilePostsTab').parentElement));
  $('myProfilePostsTab').addEventListener('click', () => setMyProfileSection('posts', user));
  $('myProfileGiftsTab').addEventListener('click', () => setMyProfileSection('gifts', user));
  attachMyProfileFeedHandlers();
}

function setMyProfileSection(section, user){
  const showGifts = section === 'gifts';
  $('myProfilePostsTab').classList.toggle('active', !showGifts);
  $('myProfilePostsTab').setAttribute('aria-selected', String(!showGifts));
  $('myProfileGiftsTab').classList.toggle('active', showGifts);
  $('myProfileGiftsTab').setAttribute('aria-selected', String(showGifts));
  $('myProfilePostsSection').hidden = showGifts;
  $('myProfileGiftsSection').hidden = !showGifts;
  requestAnimationFrame(() => positionSocialProfileSectionSlider($('myProfileGiftsTab').parentElement));
  if(showGifts) loadSocialProfileGifts(user, 'myProfileGiftsSection');
}

function attachMyProfileFeedHandlers(){
  document.querySelectorAll('#myProfileBody .post-card').forEach(card => {
    const postId = card.dataset.postId;
    if(!card.dataset.observed){ card.dataset.observed = '1'; socialViewObserver.observe(card); }
    const likeBtn = card.querySelector('[data-like-btn]');
    if(likeBtn && !likeBtn.dataset.bound){ likeBtn.dataset.bound = '1'; likeBtn.addEventListener('click', () => toggleLike(postId, likeBtn)); }
    attachPostCommentHandlers(card);
    const menuBtn = card.querySelector('[data-menu-btn]');
    if(menuBtn && !menuBtn.dataset.bound){
      menuBtn.dataset.bound = '1';
      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const dropdown = $('postMenu-'+postId);
        const isOpen = dropdown.classList.contains('open');
        closeAllPostMenus();
        if(!isOpen) dropdown.classList.add('open');
      });
    }
    const delBtn = card.querySelector('[data-delete-post]');
    if(delBtn && !delBtn.dataset.bound){
      delBtn.dataset.bound = '1';
      delBtn.addEventListener('click', (e) => { e.stopPropagation(); closeAllPostMenus(); deleteMyPost(postId, card); });
    }
  });
}

async function deleteMyPost(postId, cardEl){
  const ok = await confirmModal('Пост будет удалён без возможности восстановления.', { title:'Удалить публикацию?', okLabel:'Удалить', cancelLabel:'Нет', danger:true, icon:'cross' });
  if(!ok) return;
  try{
    const res = await fetch(`${API}/api/social/posts/${postId}`, {
      method:'DELETE', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ userId: currentUser.id })
    });
    const data = await res.json();
    if(data.success){
      cardEl.remove();
      myProfilePostsCache = myProfilePostsCache.filter(p => String(p.id) !== String(postId));
      if(!myProfilePostsCache.length){
        const list = $('myProfilePostsList');
        if(list) list.innerHTML = renderMyProfileEmptyHtml();
      }
    } else {
      showToastSafe(data.error || 'Не удалось удалить публикацию');
    }
  } catch(e){ showToastSafe('Ошибка соединения'); }
}

/* ---------- поиск людей по логину ---------- */
let socialSearchTimer = null;
function openSearchModal(){
  openModal(`
    <div class="modal-title">Поиск людей</div>
    <div class="search-input-wrap"><input class="field-input" id="socialSearchInput" type="text" placeholder="Введи логин…" autocomplete="off"></div>
    <div class="search-results" id="socialSearchResults"></div>
  `);
  $('socialSearchInput').focus();
  $('socialSearchInput').addEventListener('input', () => {
    clearTimeout(socialSearchTimer);
    const q = $('socialSearchInput').value.trim();
    if(!q){ $('socialSearchResults').innerHTML = ''; return; }
    socialSearchTimer = setTimeout(() => runSocialSearch(q), 280);
  });
}
async function runSocialSearch(q){
  $('socialSearchResults').innerHTML = `<div class="loader">Ищем…</div>`;
  try{
    const res = await fetch(`${API}/api/social/users/search?q=${encodeURIComponent(q)}&userId=${currentUser.id}`);
    const data = await res.json();
    const users = data.users || [];
    if(!users.length){ $('socialSearchResults').innerHTML = `<div class="empty-box" style="padding:1.2rem 0;"><div class="desc">Никого не нашли</div></div>`; return; }
    $('socialSearchResults').innerHTML = users.map(u => `
      <div class="search-row">
        ${postAvatarHtml({ avatarUrl: u.avatar_url, username: u.username })}
        <div class="search-row-name">${escapeHtml(u.username)}</div>
        <button class="btn btn-outline btn-sm" data-search-open="${u.id}">Профиль</button>
      </div>`).join('');
    $('socialSearchResults').querySelectorAll('[data-search-open]').forEach(btn => {
      btn.addEventListener('click', () => { closeModal(); openSocialProfile(btn.dataset.searchOpen); });
    });
  } catch(e){
    $('socialSearchResults').innerHTML = `<div class="empty-box" style="padding:1.2rem 0;"><div class="desc">Ошибка поиска</div></div>`;
  }
}
$('feedSearchBtn').addEventListener('click', openSearchModal);

/* ---------- создание поста (только фото + описание) ---------- */
let newPostFiles = [];
function openCreatePostModal(){
  newPostFiles = [];
  openModal(`
    <div class="modal-title">Новый пост</div>
    <div class="post-photos-grid" id="postPhotosGrid">
      <div class="post-photo-add" id="postPhotoAddTile">${icon('plus')}<span>Фото</span></div>
    </div>
    <input type="file" accept="image/*" multiple id="postPhotosInput" style="display:none;">
    <textarea class="field-input" id="postDescInput" rows="3" placeholder="Описание (необязательно)" style="resize:vertical;margin-bottom:.3rem;"></textarea>
    <div class="form-msg" id="postCreateMsg"></div>
    <div class="modal-actions">
      <button class="btn btn-outline" onclick="closeModal()">Отмена</button>
      <button class="btn btn-dark" id="postPublishBtn">Опубликовать</button>
    </div>
  `);
  $('postPhotoAddTile').addEventListener('click', () => $('postPhotosInput').click());
  $('postPhotosInput').addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    for(const file of files){
      if(newPostFiles.length >= 10){ showToastSafe('Максимум 10 фотографий'); break; }
      if(file.size > 20*1024*1024){ showToastSafe(`«${file.name}» слишком большой (макс. 20МБ)`); continue; }
      let dataUrl;
      try{ dataUrl = await compressImageForPost(file); }
      catch(err){ showToastSafe(`Не удалось обработать «${file.name}»`); continue; }
      // подстраховка от лимита тела запроса на сервере (~4.5МБ на весь запрос) — считаем суммарный объём уже добавленных фото
      const currentTotal = newPostFiles.reduce((sum, u) => sum + u.length, 0);
      if(currentTotal + dataUrl.length > 3.5 * 1024 * 1024){
        showToastSafe('Общий объём фото слишком большой — опубликуй часть отдельным постом');
        break;
      }
      newPostFiles.push(dataUrl);
    }
    renderPostPhotosGrid();
  });
  $('postPublishBtn').addEventListener('click', publishPost);
}
function renderPostPhotosGrid(){
  const tiles = newPostFiles.map((url, i) => `
    <div class="post-photo-tile">
      <img src="${url}" alt="">
      <div class="post-photo-remove" data-remove-photo="${i}">${icon('cross')}</div>
    </div>`).join('');
  const addTile = newPostFiles.length < 10 ? `<div class="post-photo-add" id="postPhotoAddTile">${icon('plus')}<span>Фото</span></div>` : '';
  $('postPhotosGrid').innerHTML = tiles + addTile;
  const addTileEl = $('postPhotoAddTile');
  if(addTileEl) addTileEl.addEventListener('click', () => $('postPhotosInput').click());
  $('postPhotosGrid').querySelectorAll('[data-remove-photo]').forEach(btn => {
    btn.addEventListener('click', () => { newPostFiles.splice(+btn.dataset.removePhoto, 1); renderPostPhotosGrid(); });
  });
}
async function publishPost(){
  const msg = $('postCreateMsg');
  msg.textContent = '';
  if(!newPostFiles.length){ msg.textContent = 'Добавь хотя бы одну фотографию'; return; }
  const btn = $('postPublishBtn');
  setBtnLoading(btn, true, 'Опубликовать');
  try{
    const res = await fetch(`${API}/api/social/posts/create`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ userId: currentUser.id, description: $('postDescInput').value.trim(), images: newPostFiles })
    });
    const data = await res.json();
    if(data.success){
      closeModal();
      loadSocialFeed(true);
      loaded.myprofile = false;
    }
    else { msg.textContent = data.error || 'Не удалось опубликовать пост'; setBtnLoading(btn, false, 'Опубликовать'); }
  } catch(e){
    msg.textContent = 'Ошибка соединения'; setBtnLoading(btn, false, 'Опубликовать');
  }
}
$('feedAddBtn').addEventListener('click', openCreatePostModal);

async function loadSecurity(){
  const linked = currentUser.telegramLinked;
  $('secTgPill').className = 'pill ' + (linked ? 'pill-green' : 'pill-amber');
  $('secTgPill').textContent = linked ? 'Привязан' : 'Не привязан';

  if(linked){
    $('secTgBody').innerHTML = `
      <div class="row-line"><div class="row-label">Telegram ID</div><div class="row-value">${currentUser.telegram_id}</div></div>
      <div style="margin-top:1rem;"><button class="btn btn-danger" id="unlinkTgBtn">Отвязать Telegram</button></div>`;
    $('unlinkTgBtn').onclick = async () => {
      if(!(await confirmModal('Точно отвязать Telegram от аккаунта? 2FA и уведомления о входах перестанут работать.', { title:'Отвязать Telegram?', okLabel:'Отвязать', danger:true, icon:'link' }))) return;
      const btn = $('unlinkTgBtn'); setBtnLoading(btn, true, 'Отвязать Telegram');
      try{
        const res = await fetch(`${API}/api/telegram/unlink`, {
          method:'POST', headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ userId: currentUser.id })
        });
        const data = await res.json();
        if(data.success){
          currentUser.telegramLinked = false; currentUser.telegram_id = null;
          renderProfile(); loadSecurity();
        } else { alert(data.error || 'Не удалось отвязать'); }
      } catch(e){ alert('Ошибка соединения'); }
      finally{ setBtnLoading(btn, false, 'Отвязать Telegram'); }
    };
  } else {
    $('secTgBody').innerHTML = `
      <div class="empty-box" style="padding:1rem 0;">
        <div class="emoji-ico">${icon('link')}</div>
        <div class="title">Telegram не привязан</div>
        <div class="desc">Привяжи Telegram, чтобы включить 2FA и уведомления о входах.</div>
      </div>
      <button class="btn btn-dark" id="openTgLinkBtn">Привязать TelegramID</button>`;
    $('openTgLinkBtn').onclick = () => openTgLinkModal();
  }

}

/* ===================== ПРИВЯЗКА TELEGRAM: модал с 3 вкладками ===================== */
let tgFlowTimer = null, tgFlowPoll = null;

function clearTgFlow(){
  if(tgFlowTimer) clearInterval(tgFlowTimer);
  if(tgFlowPoll) clearInterval(tgFlowPoll);
  tgFlowTimer = null; tgFlowPoll = null;
}

function tgTabsHtml(active){
  const tabs = [['code','Привязать кодом'],['link','Привязать ссылкой'],['confirm','Привязать подтверждением']];
  return `<div class="modal-title">Привязка TelegramID</div>
    <div style="display:flex;gap:.4rem;margin-bottom:1.1rem;flex-wrap:wrap;">
      ${tabs.map(([k,l])=>`<button class="btn ${k===active?'btn-dark':'btn-outline'}" style="flex:1;padding:9px 6px;font-size:.72rem;min-width:100px;" onclick="renderTgTab('${k}')">${l}</button>`).join('')}
    </div>
    <div id="tgTabBody"></div>`;
}

function openTgLinkModal(){
  clearTgFlow();
  openModal(tgTabsHtml('code'));
  startTgCodeFlow();
}

function renderTgTab(tab){
  clearTgFlow();
  $('genericModalBox').innerHTML = tgTabsHtml(tab);
  if(tab === 'code') startTgCodeFlow();
  else if(tab === 'link') startTgLinkFlow();
  else startTgConfirmFlow();
}

function startTgTimerAndPoll(deadline, endpoint){
  tgFlowTimer = setInterval(()=>{
    const left = Math.max(0, deadline - Date.now());
    const m = Math.floor(left/60000), s = Math.floor((left%60000)/1000);
    const el = $('tgTimerLine');
    if(el) el.textContent = left>0 ? `Осталось: ${m}:${String(s).padStart(2,'0')}` : 'Время истекло';
  }, 1000);

  tgFlowPoll = setInterval(async ()=>{
    try{
      const r = await fetch(`${API}/api/telegram/${endpoint}`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ userId: currentUser.id, sessionToken:currentUser.sessionToken })
      });
      const d = await r.json();
      if(d.status === 'linked'){
        clearTgFlow();
        currentUser.telegramLinked = true; currentUser.telegram_id = d.telegram_id;
        const session = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
        localStorage.setItem(STORE_KEY, JSON.stringify({ ...session, userId:currentUser.id, username:currentUser.username }));
        showTgLinkResult(true, d.telegram_id);
      } else if(d.status === 'expired' || d.status === 'declined'){
        clearTgFlow();
        showTgLinkResult(false);
      }
    }catch(e){}
  }, 3000);
}

function showTgLinkResult(success, telegramId){
  if(success){
    $('genericModalBox').innerHTML = `
      <div class="modal-title">Telegram привязан!</div>
      <div class="row-line"><div class="row-label">ID</div><div class="row-value">${escapeHtml(String(telegramId))}</div></div>
      <div class="modal-actions"><button class="btn btn-dark" onclick="closeModal();loadSecurity();renderProfile();">Отлично!</button></div>`;
  } else {
    $('genericModalBox').innerHTML = `
      <div class="modal-title">Привязка отклонена!</div>
      <div class="modal-actions"><button class="btn btn-outline" onclick="closeModal();">Понятно</button></div>`;
  }
}

async function startTgCodeFlow(){
  $('tgTabBody').innerHTML = `<div class="loader">Генерируем код…</div>`;
  try{
    const res = await fetch(`${API}/api/telegram/generate-token`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ userId: currentUser.id, sessionToken:currentUser.sessionToken })
    });
    const data = await res.json();
    if(!data.success){ $('tgTabBody').innerHTML = `<div class="empty-box"><div class="desc">${escapeHtml(data.error || 'Не удалось получить код')}</div></div>`; return; }
    const deadline = Date.now() + 5*60*1000;
    $('tgTabBody').innerHTML = `
      <div class="desc" style="margin-bottom:.7rem;">Добавь в боте команду:</div>
      <div class="token-box" style="font-family:monospace;font-size:1.05rem;text-align:center;padding:12px;background:var(--field);border:1px solid var(--field-border);border-radius:12px;margin-bottom:.6rem;">/idconnect ${escapeHtml(data.token)}</div>
      <div class="desc" style="font-size:.78rem;">Бот ответит подтверждением привязки, а здесь появится результат автоматически.</div>
      <div id="tgTimerLine" style="margin-top:.9rem;font-size:.78rem;color:var(--muted);"></div>`;
    startTgTimerAndPoll(deadline, 'link-status');
  }catch(e){ $('tgTabBody').innerHTML = `<div class="empty-box"><div class="desc">Ошибка соединения</div></div>`; }
}

async function startTgLinkFlow(){
  $('tgTabBody').innerHTML = `<div class="loader">Генерируем ссылку…</div>`;
  try{
    const res = await fetch(`${API}/api/telegram/generate-token`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ userId: currentUser.id, sessionToken:currentUser.sessionToken })
    });
    const data = await res.json();
    if(!data.success){ $('tgTabBody').innerHTML = `<div class="empty-box"><div class="desc">${escapeHtml(data.error || 'Не удалось получить ссылку')}</div></div>`; return; }
    const deadline = Date.now() + 5*60*1000;
    $('tgTabBody').innerHTML = `
      <div class="desc" style="margin-bottom:1rem;">Для привязки перейдите по кнопке — бот всё сделает сам.</div>
      <button class="btn btn-dark" style="width:100%;" onclick="window.open('https://t.me/FernieXBot?start=link_${encodeURIComponent(data.token)}','_blank')">Привязать</button>
      <div id="tgTimerLine" style="margin-top:.9rem;font-size:.78rem;color:var(--muted);"></div>`;
    startTgTimerAndPoll(deadline, 'link-status');
  }catch(e){ $('tgTabBody').innerHTML = `<div class="empty-box"><div class="desc">Ошибка соединения</div></div>`; }
}

function startTgConfirmFlow(){
  $('tgTabBody').innerHTML = `
    <div class="field" style="margin-bottom:.9rem;">
      <label class="field-label">Твой Telegram ID</label>
      <input class="field-input" id="tgConfirmIdInput" type="text" inputmode="numeric" placeholder="Например: 123456789">
    </div>
    <button class="btn btn-dark" style="width:100%;" id="tgConfirmSendBtn">Привязать</button>
    <div class="form-msg" id="tgConfirmMsg"></div>`;
  $('tgConfirmSendBtn').onclick = async () => {
    const idVal = $('tgConfirmIdInput').value.trim();
    const msg = $('tgConfirmMsg'); msg.textContent = '';
    if(!/^\d{5,15}$/.test(idVal)){ msg.textContent = 'Введи корректный Telegram ID'; return; }
    const btn = $('tgConfirmSendBtn'); setBtnLoading(btn, true, 'Привязать');
    try{
      const res = await fetch(`${API}/api/telegram/request-confirm`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ userId: currentUser.id, telegramId: idVal })
      });
      const data = await res.json();
      if(!data.success){ msg.textContent = data.error || 'Не удалось отправить запрос'; setBtnLoading(btn, false, 'Привязать'); return; }
      const deadline = Date.now() + 5*60*1000;
      $('tgTabBody').innerHTML = `
        <div class="desc">Мы отправили сообщение в Telegram — подтверди привязку там.</div>
        <div id="tgTimerLine" style="margin-top:.9rem;font-size:.78rem;color:var(--muted);"></div>`;
      startTgTimerAndPoll(deadline, 'confirm-status');
    }catch(e){ msg.textContent = 'Ошибка соединения'; setBtnLoading(btn, false, 'Привязать'); }
  };
}

let adminUsersCache = [];

async function loadAdmin(refresh = false){
  if(loaded.admin && !refresh) return; loaded.admin = true;
  try{
    const [statsRes, usersRes] = await Promise.all([
      fetch(`${API}/api/admin/stats?adminId=${currentUser.id}`),
      fetch(`${API}/api/admin/users?adminId=${currentUser.id}`)
    ]);
    const stats = await statsRes.json();
    const users = await usersRes.json();

    if(stats.success){
      $('adminStatsBody').innerHTML = `<div class="grid3">
        <div class="stat-box"><div class="stat-label">Всего пользователей</div><div class="stat-value">${stats.total_users}</div></div>
        <div class="stat-box"><div class="stat-label">Новых сегодня</div><div class="stat-value">${stats.new_today}</div></div>
        <div class="stat-box"><div class="stat-label">С Telegram</div><div class="stat-value">${stats.tg_linked}</div></div>
        <div class="stat-box"><div class="stat-label">Админов</div><div class="stat-value">${stats.admin_count}</div></div>
        <div class="stat-box"><div class="stat-label">Сессий всего</div><div class="stat-value">${stats.total_sessions}</div></div>
        <div class="stat-box"><div class="stat-label">Сессий сегодня</div><div class="stat-value">${stats.sessions_today}</div></div>
      </div>`;
    } else {
      $('adminStatsBody').innerHTML = `<div class="empty-box"><div class="title">Нет доступа</div><div class="desc">${stats.error||''}</div></div>`;
    }

    if(users.success){
      adminUsersCache = users.users || [];
      renderAdminUsers();
    } else {
      $('adminUsersBody').innerHTML = `<div class="empty-box"><div class="title">Нет доступа</div><div class="desc">${users.error||''}</div></div>`;
    }
  } catch(e){
    $('adminStatsBody').innerHTML = $('adminUsersBody').innerHTML = `<div class="empty-box"><div class="title">Ошибка загрузки</div></div>`;
  }
}

function renderAdminUsers(){
  $('adminUsersBody').innerHTML = `<div class="panel-sub" style="margin-bottom:.6rem;">Всего: ${adminUsersCache.length} · выберите пользователя для редактирования</div>
    <div class="scroll-area" style="max-height:520px;"><table class="admin-table"><thead><tr>
    <th>Логин</th><th>Роль</th><th>Баланс</th><th>Telegram</th></tr></thead><tbody>` +
    adminUsersCache.map(user => `<tr class="admin-user-row" data-admin-user="${escapeHtml(user.id)}" tabindex="0">
      <td>${escapeHtml(user.username || '—')}<div class="admin-user-id">ID: ${escapeHtml(user.id)}</div></td>
      <td>${user.role === 'admin' ? 'Администратор' : 'Пользователь'}</td>
      <td>${user.balance ?? '—'}</td>
      <td>${user.telegram_id ? icon('check') : '—'}</td>
    </tr>`).join('') + `</tbody></table></div>`;
  $('adminUsersBody').querySelectorAll('[data-admin-user]').forEach(row => {
    const open = () => {
      const user = adminUsersCache.find(candidate => String(candidate.id) === row.dataset.adminUser);
      if(user) openAdminUserModal(user);
    };
    row.addEventListener('click', open);
    row.addEventListener('keydown', event => {
      if(event.key === 'Enter' || event.key === ' '){ event.preventDefault(); open(); }
    });
  });
}

function openAdminUserModal(user, baseline){
  const original = baseline || {
    username:String(user.username || ''),
    role:user.role === 'admin' ? 'admin' : 'user',
    telegramId:user.telegram_id ? String(user.telegram_id) : ''
  };
  const currentRole = user.role === 'admin' ? 'admin' : 'user';
  let telegramDetached = !user.telegram_id;
  openModal(`<div class="modal-title">Пользователь</div>
    <div class="admin-user-modal-fields">
      <div class="admin-user-modal-field">
        <span class="admin-user-modal-label">ID аккаунта</span>
        <span class="admin-user-modal-id">${escapeHtml(user.id)}</span>
      </div>
      <div class="admin-user-modal-field">
        <label class="admin-user-modal-label" for="adminUserNameInput">Ник</label>
        <div class="admin-user-edit">
          <input class="field-input" id="adminUserNameInput" value="${escapeHtml(user.username || '')}" maxlength="20" readonly>
          <button type="button" class="admin-user-pencil" id="adminUserNameEdit" aria-label="Редактировать ник">✎</button>
        </div>
      </div>
      <div class="admin-user-modal-field">
        <span class="admin-user-modal-label">Telegram ID</span>
        <div id="adminUserTelegramPillWrap" ${telegramDetached ? 'hidden' : ''}>
          <span class="admin-user-telegram-pill"><span>${escapeHtml(user.telegram_id || '')}</span><button type="button" class="admin-user-telegram-remove" id="adminUserTelegramRemove" aria-label="Отвязать Telegram">×</button></span>
        </div>
        <input class="field-input" id="adminUserTelegramInput" inputmode="numeric" maxlength="15" placeholder="Введите Telegram ID" value="${telegramDetached ? '' : escapeHtml(user.telegram_id)}" ${telegramDetached ? '' : 'hidden'}>
      </div>
      <div class="admin-user-modal-field">
        <label class="admin-user-modal-label" for="adminUserRole">Статус</label>
        <select class="admin-user-select" id="adminUserRole">
          <option value="user" ${currentRole === 'user' ? 'selected' : ''}>Пользователь</option>
          <option value="admin" ${currentRole === 'admin' ? 'selected' : ''}>Администратор</option>
        </select>
      </div>
    </div>
    <div class="form-msg" id="adminUserEditMessage"></div>
    <div class="admin-user-modal-actions">
      <button type="button" class="btn btn-outline" id="adminUserEditClose">Закрыть</button>
      <button type="button" class="btn btn-dark" id="adminUserEditSave" disabled>Сохранить</button>
    </div>`);

  const nameInput = $('adminUserNameInput');
  const roleSelect = $('adminUserRole');
  const telegramInput = $('adminUserTelegramInput');
  const saveButton = $('adminUserEditSave');
  const message = $('adminUserEditMessage');
  const hasChanges = () => nameInput.value.trim() !== original.username
    || roleSelect.value !== original.role
    || telegramInput.value.trim() !== original.telegramId;
  const updateSaveState = () => { saveButton.disabled = !hasChanges(); };

  $('adminUserNameEdit').addEventListener('click', () => {
    nameInput.readOnly = false;
    nameInput.focus();
    nameInput.select();
    $('adminUserNameEdit').hidden = true;
  });
  nameInput.addEventListener('input', updateSaveState);
  roleSelect.addEventListener('change', updateSaveState);
  telegramInput.addEventListener('input', () => {
    telegramInput.value = telegramInput.value.replace(/\D/g, '').slice(0, 15);
    updateSaveState();
  });
  $('adminUserTelegramRemove')?.addEventListener('click', async () => {
    const draft = {
      ...user,
      username:nameInput.value,
      role:roleSelect.value,
      telegram_id:''
    };
    const detached = await confirmModal('Отвязать Telegram от этого аккаунта?', { title:'Отвязать Telegram?', okLabel:'Отвязать', danger:true, icon:'link' });
    if(!detached) draft.telegram_id = user.telegram_id;
    openAdminUserModal(draft, original);
    if(detached){
      $('adminUserNameInput').readOnly = nameInput.readOnly;
      $('adminUserNameEdit').hidden = !nameInput.readOnly;
      $('adminUserTelegramInput').focus();
    }
  });
  $('adminUserEditClose').addEventListener('click', closeModal);
  saveButton.addEventListener('click', async () => {
    if(!hasChanges()) return;
    const payload = { adminId:currentUser.id, userId:user.id };
    const username = nameInput.value.trim();
    const telegramId = telegramInput.value.trim();
    if(username !== original.username) payload.username = username;
    if(roleSelect.value !== original.role) payload.role = roleSelect.value;
    if(telegramId !== original.telegramId) payload.telegramId = telegramId;
    saveButton.disabled = true;
    saveButton.textContent = 'Сохраняем…';
    message.textContent = '';
    try{
      const response = await fetch(`${API}/api/admin/update-user`, {
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
      });
      const data = await response.json();
      if(!response.ok || !data.success) throw new Error(data.error || 'Не удалось сохранить изменения');
      closeModal();
      await loadAdmin(true);
      showToastSafe('Данные пользователя обновлены');
    } catch(error){
      message.textContent = error.message || 'Ошибка соединения';
      saveButton.disabled = false;
      saveButton.textContent = 'Сохранить';
    }
  });
}

/* ══════════════════════════════════════════
   ОБРАЩЕНИЯ (создание + проверка по номеру) — для всех
   ══════════════════════════════════════════ */
const TICKET_TYPES = {
  bug: 'Баг / Ошибка',
  suggest: 'Предложение',
  question: 'Вопрос',
  complaint: 'Жалоба',
  refund: 'Возврат средств',
  account_deletion: 'Удаление данных аккаунта',
  other: 'Другое'
};
const TICKETS_STORE_KEY = 'fid_my_tickets';

function loadTickets(){
  renderTicketForm();
  renderMyTicketsChips();
}

function renderTicketForm(){
  const body = $('ticketCreateBody');
  if(!currentUser.telegram_id){
    body.innerHTML = `<div class="empty-box" style="padding:1.2rem 0;">
      <div class="emoji-ico">${icon('link')}</div>
      <div class="title">Нужен привязанный Telegram</div>
      <div class="desc">Привяжи Telegram в разделе «Безопасность» — туда придёт номер обращения и все ответы по нему.</div>
    </div>`;
    return;
  }
  body.innerHTML = `
    <div class="field">
      <label class="field-label" for="ticketType">Тип обращения</label>
      <select class="field-input" id="ticketType">
        ${Object.entries(TICKET_TYPES).map(([k,v]) => `<option value="${k}">${escapeHtml(v)}</option>`).join('')}
      </select>
    </div>
    <div class="field" style="margin-bottom:.6rem;">
      <label class="field-label" for="ticketDesc">Описание</label>
      <textarea class="field-input" id="ticketDesc" rows="4" placeholder="Опиши подробнее, что случилось или что предлагаешь..." style="resize:vertical;min-height:96px;font-family:inherit;"></textarea>
    </div>
    <button class="submit-btn" id="ticketSubmitBtn" style="border-radius:100px;">Отправить обращение</button>
    <div class="form-msg" id="ticketCreateMsg" style="margin:.75rem 0 0;text-align:left;"></div>`;
  $('ticketSubmitBtn').onclick = submitTicket;
}

async function submitTicket(){
  const type = $('ticketType').value;
  const description = $('ticketDesc').value.trim();
  const msg = $('ticketCreateMsg');
  msg.style.color = 'var(--red)'; msg.innerHTML = '';
  if(!description){ msg.textContent = 'Опиши свой вопрос или проблему'; return; }

  const btn = $('ticketSubmitBtn');
  setBtnLoading(btn, true, 'Отправить обращение ');
  try{
    const res = await fetch(`${API}/api/tickets/create`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ nick: currentUser.username, telegram_id: currentUser.telegram_id, type, description })
    });
    const data = await res.json();
    if(data.success){
      saveMyTicket(data.ticketNum);
      msg.style.color = 'var(--green)';
      msg.innerHTML = icon('check','ic') + `Обращение <b>${data.ticketNum}</b> создано — следи за статусом в Telegram`;
      $('ticketDesc').value = '';
      renderMyTicketsChips();
    } else {
      msg.innerHTML = data.error || 'Не удалось создать обращение';
    }
  } catch(e){
    msg.innerHTML = 'Ошибка соединения с сервером';
  } finally {
    setBtnLoading(btn, false, 'Отправить обращение ');
  }
}

function getMyTickets(){
  try{
    const all = JSON.parse(localStorage.getItem(TICKETS_STORE_KEY) || '{}');
    return all[currentUser.id] || [];
  } catch(e){ return []; }
}
function saveMyTicket(num){
  let all = {};
  try{ all = JSON.parse(localStorage.getItem(TICKETS_STORE_KEY) || '{}'); } catch(e){}
  const list = (all[currentUser.id] || []).filter(t => t !== num);
  list.unshift(num);
  all[currentUser.id] = list.slice(0, 30);
  localStorage.setItem(TICKETS_STORE_KEY, JSON.stringify(all));
}

function renderMyTicketsChips(){
  const wrap = $('myTicketsChips');
  const list = getMyTickets();
  if(!list.length){ wrap.innerHTML = ''; return; }
  wrap.innerHTML = list.map(num => `<span class="ticket-chip" data-num="${escapeHtml(num)}">${escapeHtml(num)}</span>`).join('');
  wrap.querySelectorAll('.ticket-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      $('ticketLookupInput').value = chip.dataset.num;
      lookupTicket(chip.dataset.num);
    });
  });
}

function renderTicketDetailHtml(t){
  const pillClass = t.status === 'Закрыто' ? 'pill-green' : (t.status === 'В работе' ? 'pill-amber' : 'pill-red');
  const history = (t.history || []).map(h => `
    <div class="timeline-item">
      <div class="timeline-date">${escapeHtml(h.date)}</div>
      <div class="timeline-text">${escapeHtml(h.status)}</div>
    </div>`).join('');
  return `
    <div class="row-line"><div class="row-label">Номер</div><div class="row-value">${escapeHtml(t.num)}</div></div>
    <div class="row-line"><div class="row-label">Тип</div><div class="row-value">${escapeHtml(t.type)}</div></div>
    <div class="row-line"><div class="row-label">Статус</div><div class="row-value"><span class="pill ${pillClass}">${escapeHtml(t.status)}</span></div></div>
    <div class="row-line"><div class="row-label">Создано</div><div class="row-value">${escapeHtml(t.created)}</div></div>
    ${t.description ? `<div class="row-line"><div class="row-label">Описание</div><div class="row-value" style="display:block;text-align:left;max-width:62%;font-weight:500;">${escapeHtml(t.description)}</div></div>` : ''}
    <div style="margin-top:1.2rem;"><div class="timeline">${history || '<div style="color:var(--muted);font-size:.83rem;">История пуста</div>'}</div></div>`;
}

async function lookupTicket(num){
  const box = $('ticketResult');
  box.innerHTML = `<div class="loader">Загрузка…</div>`;
  try{
    const res = await fetch(`${API}/api/tickets/${encodeURIComponent(num)}`);
    const data = await res.json();
    if(!data.success){
      box.innerHTML = `<div class="empty-box" style="padding:1.6rem 0;"><div class="emoji-ico">${icon('warn')}</div><div class="title">Не найдено</div><div class="desc">${data.error || 'Проверь номер обращения'}</div></div>`;
      return;
    }
    box.innerHTML = renderTicketDetailHtml(data.ticket);
  } catch(e){
    box.innerHTML = `<div class="empty-box" style="padding:1.6rem 0;"><div class="emoji-ico">${icon('warn')}</div><div class="title">Ошибка соединения</div></div>`;
  }
}

$('ticketLookupBtn').onclick = () => {
  const num = $('ticketLookupInput').value.trim();
  if(!num) return;
  lookupTicket(num);
};
$('ticketLookupInput').addEventListener('keydown', e => { if(e.key === 'Enter') $('ticketLookupBtn').click(); });

/* ══════════════════════════════════════════
   МОИ ОБРАЩЕНИЯ — для всех, статус, Активные / Закрытые
   ══════════════════════════════════════════ */
let myTicketsTab = 'active';
let myTicketsCache = null;

document.querySelectorAll('#section-mytickets .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#section-mytickets .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
    myTicketsTab = btn.dataset.mytab;
    renderMyTicketsList();
  });
});
$('myTicketDetailBack').addEventListener('click', () => {
  $('myTicketDetailPanel').style.display = 'none';
  $('myTicketsListBody').parentElement.style.display = '';
});

async function loadMyTickets(){
  $('myTicketDetailPanel').style.display = 'none';
  const nums = getMyTickets();
  if(!nums.length){
    myTicketsCache = [];
    renderMyTicketsList();
    return;
  }
  $('myTicketsListBody').innerHTML = `<div class="loader">Загрузка…</div>`;
  try{
    const results = await Promise.all(nums.map(num =>
      fetch(`${API}/api/tickets/${encodeURIComponent(num)}`).then(r => r.json()).catch(() => null)
    ));
    myTicketsCache = results
      .map((d, i) => d && d.success ? d.ticket : null)
      .filter(Boolean);
    renderMyTicketsList();
  } catch(e){
    $('myTicketsListBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('warn')}</div><div class="title">Не удалось загрузить</div></div>`;
  }
}

function renderMyTicketsList(){
  if(myTicketsCache === null) return;
  const closed = myTicketsCache.filter(t => t.status === 'Закрыто');
  const active = myTicketsCache.filter(t => t.status !== 'Закрыто');
  const list = myTicketsTab === 'active' ? active : closed;

  if(!list.length){
    $('myTicketsListBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('list')}</div><div class="title">${myTicketsTab === 'active' ? 'Активных обращений нет' : 'Закрытых обращений нет'}</div><div class="desc">${myTicketsCache.length ? '' : 'Создай обращение в разделе «Обращения», и оно появится здесь.'}</div></div>`;
    return;
  }
  $('myTicketsListBody').innerHTML = list.map(t => {
    const pillClass = t.status === 'Закрыто' ? 'pill-green' : (t.status === 'В работе' ? 'pill-amber' : 'pill-red');
    return `<div class="ticket-row" data-num="${escapeHtml(t.num)}">
      <div class="ticket-row-ico">${icon('mail')}</div>
      <div class="ticket-row-main">
        <div class="ticket-row-title">${escapeHtml(t.num)} · ${escapeHtml(t.type)}</div>
        <div class="ticket-row-meta">${escapeHtml(t.created)}</div>
      </div>
      <span class="pill ${pillClass}">${escapeHtml(t.status)}</span>
    </div>`;
  }).join('');
  $('myTicketsListBody').querySelectorAll('.ticket-row').forEach(row => {
    row.addEventListener('click', () => openMyTicketDetail(row.dataset.num));
  });
}

function openMyTicketDetail(num){
  const t = (myTicketsCache || []).find(x => x.num === num);
  if(!t) return;
  $('myTicketDetailPanel').style.display = '';
  $('myTicketDetailBody').innerHTML = renderTicketDetailHtml(t);
  $('myTicketDetailPanel').scrollIntoView({ behavior:'smooth', block:'start' });
}

/* ══════════════════════════════════════════
   API-КЛЮЧИ — полноценный функционал
   ══════════════════════════════════════════ */
let apiKeysCache = [];
const apiKeySecrets = new Map();

function apiKeyRequest(path, options = {}){
  let sessionToken = '';
  try{ sessionToken = JSON.parse(localStorage.getItem(STORE_KEY) || '{}').sessionToken || ''; }catch{}
  return fetch(`${API}${path}`, {
    ...options,
    headers:{ ...options.headers, ...(sessionToken ? { Authorization:`Bearer ${sessionToken}` } : {}) }
  });
}

function maskKey(prefix){
  return prefix ? `${escapeHtml(prefix)}••••••••••••` : 'Секрет уже нельзя просмотреть';
}

function apiKeyStatusLabel(key){
  if(key.status === 'active') return { label:'Активен', className:'pill-green' };
  return { label:'Отключён', className:'pill-red' };
}

async function loadApiKeys(){
  $('apiKeyDetailPanel').style.display = 'none';
  $('apiKeysListPanel').style.display = '';
  $('apiKeysBody').innerHTML = `<div class="loader">Загрузка…</div>`;
  try{
    const res = await apiKeyRequest(`/api/apikeys/${currentUser.id}`);
    const data = await res.json();
    if(!res.ok || !data.success){
      $('apiKeysBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('warn')}</div><div class="title">${escapeHtml(data.error || 'Не удалось загрузить')}</div></div>`;
      return;
    }
    apiKeysCache = data.keys || [];
    renderApiKeys();
  } catch(e){
    $('apiKeysBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('warn')}</div><div class="title">Ошибка соединения</div></div>`;
  }
}

function renderApiKeys(){
  if(!apiKeysCache.length){
    $('apiKeysBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('key')}</div><div class="title">Ключей пока нет</div><div class="desc">Создай первый API-ключ для интеграции сторонних сервисов с твоим аккаунтом.</div></div>`;
    return;
  }
  $('apiKeysBody').innerHTML = apiKeysCache.map(k => {
    const status = apiKeyStatusLabel(k);
    const statusPill = `<span class="pill ${status.className}">${status.label}</span>`;
    const tm = typeMeta(k.type);
    return `<div class="key-list-card" data-open="${k.id}">
      <div class="key-card-top">
        <div>
          <div class="key-card-name">${escapeHtml(k.name)}</div>
          <div class="key-card-app"><span class="api-key-app-icon">${tm.icon}</span>${escapeHtml(k.app_name || 'Без привязанного приложения')} · ${escapeHtml(tm.label)}</div>
        </div>
        ${statusPill}
      </div>
      <div class="key-value-box"><span>${maskKey(k.key_prefix)}</span><span class="panel-sub">Секрет показывается только один раз</span></div>
    </div>`;
  }).join('');

  $('apiKeysBody').querySelectorAll('[data-open]').forEach(card => {
    card.addEventListener('click', () => openApiKeyDetail(card.dataset.open));
  });
  animateApiKeyCards();
}

function showApiKeySecret(secret, title){
  openModal(`
    <div class="modal-title">${escapeHtml(title)}</div>
    <div class="panel-sub" style="margin:-.5rem 0 1rem;">Скопируй и сохрани сейчас. После закрытия окна секрет больше нельзя будет посмотреть.</div>
    <div class="key-value-box"><input class="field-input" id="apiKeyOneTimeSecret" readonly value="${escapeHtml(secret)}" aria-label="Новый API-ключ"><button class="key-copy-btn" id="apiKeyOneTimeCopy">Копировать</button></div>
    <div class="form-msg">Не отправляй ключ другим людям и не добавляй его в публичный код.</div>
    <div class="modal-actions"><button class="btn btn-dark" id="apiKeySecretClose">Готово</button></div>
  `);
  $('apiKeyOneTimeCopy').onclick = async () => {
    try{
      await navigator.clipboard.writeText(secret);
      $('apiKeyOneTimeCopy').textContent = 'Скопировано';
    }catch{
      $('apiKeyOneTimeSecret').select();
      document.execCommand('copy');
      $('apiKeyOneTimeCopy').textContent = 'Скопировано';
    }
  };
  $('apiKeySecretClose').onclick = closeModal;
}

// Полная страница по клику на ключ ("полное меню")
function openApiKeyDetail(keyId){
  const k = apiKeysCache.find(x => String(x.id) === String(keyId));
  if(!k) return;
  $('apiKeysListPanel').style.display = 'none';
  $('apiKeyDetailPanel').style.display = '';
  renderApiKeyDetailBody(k);
  animateApiKeyDetail();
  $('apiKeyDetailPanel').scrollIntoView({ behavior:'smooth', block:'start' });
}

const TYPE_DEFS = {
  web:    { label:'Веб', icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.7 12h16.6M12 3.5c2.2 2.3 3.2 5.1 3.2 8.5s-1 6.2-3.2 8.5c-2.2-2.3-3.2-5.1-3.2-8.5s1-6.2 3.2-8.5Z"/><circle cx="19.3" cy="5" r="1.7"/></svg>' },
  mobile: { label:'Мобайл', icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.7" y="2.7" width="10.6" height="18.6" rx="2.6"/><path d="M10 5.5h4M10.8 18.2h2.4"/><circle cx="12" cy="18.3" r=".75"/></svg>' },
  bot:    { label:'Бот', icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v3M9.8 4a2.2 2.2 0 1 1 4.4 0"/><rect x="4" y="8" width="16" height="12" rx="4"/><circle cx="9" cy="13" r="1.35"/><circle cx="15" cy="13" r="1.35"/><path d="M9 17h6M2 12v4M22 12v4"/></svg>' },
  game:   { label:'Игра', icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 8h9.6a4 4 0 0 1 3.8 2.9l1.1 4.2a2.6 2.6 0 0 1-4.2 2.6l-2.1-1.8H8.6l-2.1 1.8a2.6 2.6 0 0 1-4.2-2.6l1.1-4.2A4 4 0 0 1 7.2 8Z"/><path d="M7 11v4M5 13h4"/><circle cx="16.5" cy="12" r="1"/><circle cx="18.5" cy="14.5" r="1"/></svg>' },
  other:  { label:'Другое', icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 14 8l4.8 2-4.8 2-2 4.8L10 12l-4.8-2L10 8l2-4.8Z"/><path d="m18.5 15.5.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z"/><circle cx="5" cy="18" r="1.3"/></svg>' }
};
const API_KEY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8-8 2 2-2 2 1.5 1.5-2.1 2.1-1.5-1.5-3.1 3.1M8 15h.01"/></svg>';
function typeMeta(type){ return TYPE_DEFS[type] || TYPE_DEFS.other; }
function typePickerHtml(selected){
  return Object.entries(TYPE_DEFS).map(([key,t]) => `
    <div class="type-option${key===selected?' active':''}" data-type="${key}">
      <span class="type-icon">${t.icon}</span>
      <span class="type-option-label">${t.label}</span>
    </div>`).join('');
}
function wireTypePicker(container, initial){
  let current = TYPE_DEFS[initial] ? initial : 'other';
  container.querySelectorAll('.type-option').forEach(opt => {
    opt.addEventListener('click', () => {
      current = opt.dataset.type;
      container.querySelectorAll('.type-option').forEach(o => o.classList.toggle('active', o===opt));
    });
  });
  return () => current;
}

function wireApiKeyModalMotion(){
  const modal = $('genericModalBox').querySelector('.api-key-modal');
  if(!modal) return;
  const tiles = modal.querySelectorAll('.type-option');
  const buttons = modal.querySelectorAll('.modal-actions .btn');
  const animate = (targets, properties) => {
    if(window.anime && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      anime.remove(targets);
      anime({ targets, ...properties, duration:380, easing:'easeOutBack' });
    }
  };
  const icon = modal.querySelector('.modal-title-icon');
  icon?.addEventListener('pointerenter', () => animate(icon, { scale:[1,1.13], rotate:['0deg','-9deg'] }));
  icon?.addEventListener('pointerleave', () => animate(icon, { scale:[1.13,1], rotate:['-9deg','0deg'] }));
  tiles.forEach(tile => {
    tile.addEventListener('pointerenter', () => animate(tile.querySelector('.type-icon'), { scale:[1,1.17], rotate:['0deg','-7deg'] }));
    tile.addEventListener('pointerleave', () => animate(tile.querySelector('.type-icon'), { scale:[1.17,1], rotate:['-7deg','0deg'] }));
    tile.addEventListener('focus', () => animate(tile.querySelector('.type-icon'), { scale:[1,1.12] }));
    tile.addEventListener('click', () => {
      tiles.forEach(item => item.classList.toggle('active', item === tile));
      animate(tile.querySelector('.type-icon'), { scale:[.84,1.2,1], rotate:['8deg','-7deg','0deg'] });
    });
  });
  buttons.forEach(button => {
    button.addEventListener('pointerenter', () => animate(button, { translateY:[0,-3], scale:[1,1.035] }));
    button.addEventListener('pointerleave', () => animate(button, { translateY:[-3,0], scale:[1.035,1] }));
    button.addEventListener('pointerdown', () => animate(button, { scale:[1,.96] }));
  });
}

let apiKeyTesterState = null;

function apiTesterSnippet(state){
  const key = JSON.stringify(state.secret || 'ВСТАВЬ_API_КЛЮЧ');
  if(state.mode === 'ai'){
    const model = JSON.stringify(state.model);
    return [
      `const API_URL = ${JSON.stringify(API)};`,
      `const API_KEY = ${key};`,
      '',
      'async function askAurin(prompt) {',
      '  const response = await fetch(`${API_URL}/api/chat`, {',
      "    method: 'POST',",
      "    headers: { 'Content-Type': 'application/json' },",
      '    body: JSON.stringify({',
      '      apiKey: API_KEY,',
      `      model: ${model},`,
      "      messages: [{ role: 'user', content: prompt }],",
      '      stream: false',
      '    })',
      '  });',
      '  const data = await response.json();',
      "  if (!response.ok || data.error) throw new Error(data.error?.message || `HTTP ${response.status}`);",
      "  return data.choices?.[0]?.message?.content ?? '';",
      '}',
      '',
      "askAurin('Привет!').then(console.log).catch(console.error);"
    ].join('\n');
  }
  return [
    `const API_URL = ${JSON.stringify(API)};`,
    `const API_KEY = ${key};`,
    '',
    'async function request(path, payload) {',
    '  const response = await fetch(`${API_URL}${path}`, {',
    "    method: 'POST',",
    "    headers: { 'Content-Type': 'application/json' },",
    '    body: JSON.stringify(payload)',
    '  });',
    '  const data = await response.json();',
    "  if (!response.ok || data.success === false) throw new Error(data.error || `HTTP ${response.status}`);",
    '  return data;',
    '}',
    '',
    'async function login(username, password) {',
    "  return request('/api/auth/login', { apiKey: API_KEY, username, password });",
    '}',
    '',
    'async function verifyTelegramCode(challengeId, code) {',
    "  return request('/api/auth/verify-2fa', { apiKey: API_KEY, challengeId, code });",
    '}',
    '',
    'async function loginWithTelegramCode(username, password, askForCode) {',
    '  const result = await login(username, password);',
    '  if (!result.require2fa) return result;',
    '  const code = await askForCode();',
    '  return verifyTelegramCode(result.challengeId, code);',
    '}',
    '',
    'async function register(username, password) {',
    "  await request('/api/register', { username, password });",
    '  return login(username, password);',
    '}',
    '',
    '// Если login вернул require2fa: true, запроси у пользователя 8-значный код из Telegram',
    '// и передай challengeId вместе с кодом в verifyTelegramCode().'
  ].join('\n');
}

function renderApiKeyTester(){
  const state = apiKeyTesterState;
  if(!state) return;
  const key = apiKeysCache.find(item => String(item.id) === String(state.keyId));
  if(!key) return closeModal();
  const body = $('apiTesterBody');
  const overview = state.tab === 'overview';
  let content = '';
  const secretNotice = state.secret ? '' : '<div class="api-tester-alert api-tester-secret-notice visible">Секрет существующего ключа нельзя получить с сервера. Вставь его в поле сверху или перевыпусти ключ, чтобы получить новый.</div>';

  if(overview && state.mode === 'ai'){
    const modelOptions = [
      ['aurin-lite', 'Aurin Lite'], ['aurin-medium', 'Aurin Medium'], ['aurin', 'Aurin'], ['aurin-pro', 'Aurin Pro']
    ].map(([value, label]) => `<option value="${value}"${state.model === value ? ' selected' : ''}>${label}</option>`).join('');
    const messages = state.messages.length
      ? state.messages.map(message => `<div class="api-tester-message ${message.role === 'user' ? 'user' : ''}">${escapeHtml(message.content)}</div>`).join('')
      : '<div class="api-tester-empty">Выбери модель и отправь сообщение — ответ появится здесь.</div>';
    content = `
      <div class="api-tester-overview">
        <div class="api-tester-intro"><h2>Проверь нейросеть</h2><p>Это настоящий запрос к FernieX AI API, выполненный с выбранным ключом.</p></div>
        ${secretNotice}
        <div class="api-tester-card">
          <div class="api-tester-toolbar"><label for="apiTesterModel">Модель</label><select class="api-tester-select" id="apiTesterModel">${modelOptions}</select><span class="panel-sub">Ответ приходит через <b>/api/chat</b></span></div>
          <div class="api-tester-chat"><div class="api-tester-chat-top"><span class="api-tester-live-dot"></span>Aurin · тестовое подключение</div><div class="api-tester-messages" id="apiTesterMessages">${messages}</div><form class="api-tester-compose" id="apiTesterChatForm"><textarea class="api-tester-textarea" id="apiTesterPrompt" placeholder="Напиши сообщение для Aurin…" maxlength="6000" required></textarea><button class="btn btn-dark" id="apiTesterSend" type="submit">Отправить </button></form></div>
          <div class="api-tester-alert${state.error ? ' visible' : ''}" id="apiTesterAlert">${escapeHtml(state.error || '')}</div>
        </div>
      </div>`;
  } else if(overview){
    const authPane = state.user
      ? `<div class="api-tester-profile"><div class="api-tester-avatar">${escapeHtml((state.user.username || '?').slice(0,1).toUpperCase())}</div><div class="api-tester-profile-main"><strong>${escapeHtml(state.user.username || 'Пользователь')}</strong><span>Авторизация успешно пройдена</span></div><span class="api-log-result is-ok">В сети</span></div><div class="api-tester-profile-grid"><div class="api-tester-profile-item"><small>ID аккаунта</small><b>${escapeHtml(state.user.userId || '—')}</b></div><div class="api-tester-profile-item"><small>Роль</small><b>${escapeHtml(state.user.role || 'Пользователь')}</b></div><div class="api-tester-profile-item"><small>Сессия</small><b>${state.user.sessionToken ? 'Создана' : 'Не получена'}</b></div><div class="api-tester-profile-item"><small>Telegram</small><b>${state.telegramVerified ? 'Подтверждён' : 'Проверка пройдена'}</b></div></div><button class="btn btn-outline" id="apiTesterLogout">Выйти и повторить тест</button>`
      : state.challengeId
        ? `<div class="api-tester-twofa"><h3>Подтверди вход через Telegram</h3><p>На Telegram, привязанный к этому аккаунту, отправлен одноразовый 8-значный код. Он действует 5 минут.</p><form id="apiTesterCodeForm"><div class="api-tester-field"><label for="apiTesterCode">Код из Telegram</label><input class="api-tester-input" id="apiTesterCode" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="00000000" required></div><button class="btn btn-dark api-tester-auth-submit" type="submit">Подтвердить вход</button></form></div>`
        : `<div class="api-tester-auth-tabs"><button class="api-tester-auth-tab${state.authTab === 'login' ? ' active' : ''}" data-auth-tab="login">Вход</button><button class="api-tester-auth-tab${state.authTab === 'register' ? ' active' : ''}" data-auth-tab="register">Регистрация</button></div><form id="apiTesterAuthForm"><div class="api-tester-field"><label for="apiTesterUsername">Логин</label><input class="api-tester-input" id="apiTesterUsername" autocomplete="username" maxlength="40" required placeholder="username"></div><div class="api-tester-field"><label for="apiTesterPassword">Пароль</label><input class="api-tester-input" id="apiTesterPassword" type="password" autocomplete="current-password" required placeholder="Пароль аккаунта"></div><button class="btn btn-dark api-tester-auth-submit" id="apiTesterAuthSubmit" type="submit">${state.authTab === 'register' ? 'Создать аккаунт и войти' : 'Войти через API-ключ'}</button></form>`;
    content = `<div class="api-tester-overview"><div class="api-tester-intro"><h2>Тест авторизации</h2><p>Выполни вход или регистрацию. Если у аккаунта привязан Telegram, тест остановится на обязательном подтверждении одноразовым кодом.</p></div>${secretNotice}<div class="api-tester-card api-tester-auth">${authPane}<div class="api-tester-alert${state.error ? ' visible' : ''}" id="apiTesterAlert">${escapeHtml(state.error || '')}</div></div></div>`;
  } else {
    const code = apiTesterSnippet(state);
    content = `<div class="api-tester-code-wrap"><div class="api-tester-code-head"><span class="api-tester-code-dots"><i></i><i></i><i></i></span><span>${state.mode === 'ai' ? 'POST /api/chat · JavaScript' : 'POST /api/auth/* · JavaScript'}</span><button class="btn btn-sm btn-outline" id="apiTesterCopyCode">Копировать код</button></div><textarea class="api-tester-code" id="apiTesterCodeBlock" readonly spellcheck="false">${escapeHtml(code)}</textarea><div class="api-tester-code-actions"><span class="api-tester-secret-warning">${state.secret ? 'Код содержит текущий секрет ключа.' : 'Секрет недоступен после перезагрузки; вставь его в поле выше.'} Не публикуй ключ в клиентском коде открытого сайта.</span></div></div>`;
  }

  body.innerHTML = content;
  if (state.authTab === 'register') {
    $('apiTesterAuthSubmit')?.insertAdjacentHTML('beforebegin', '<p class="api-tester-legal">Создавая аккаунт, вы принимаете <a href="/terms.html" target="_blank" rel="noopener noreferrer">Условия использования</a> и подтверждаете, что ознакомились с <a href="/privacy.html" target="_blank" rel="noopener noreferrer">Политикой конфиденциальности</a>.</p>');
  }
  body.querySelectorAll('[data-auth-tab]').forEach(button => button.onclick = () => {
    state.authTab = button.dataset.authTab;
    state.error = '';
    renderApiKeyTester();
  });
  $('apiTesterModel')?.addEventListener('change', event => { state.model = event.target.value; renderApiKeyTester(); });
  $('apiTesterChatForm')?.addEventListener('submit', submitApiTesterChat);
  $('apiTesterAuthForm')?.addEventListener('submit', submitApiTesterAuth);
  $('apiTesterCodeForm')?.addEventListener('submit', submitApiTesterCode);
  $('apiTesterLogout')?.addEventListener('click', () => {
    state.user = null; state.challengeId = null; state.loginUsername = ''; state.telegramVerified = false; state.error = ''; state.authTab = 'login';
    renderApiKeyTester();
  });
  $('apiTesterCopyCode')?.addEventListener('click', async event => {
    try{
      await navigator.clipboard.writeText(apiTesterSnippet(state));
      event.currentTarget.textContent = 'Скопировано';
    }catch{ state.error = 'Не удалось скопировать код'; renderApiKeyTester(); }
  });
}

function setApiTesterError(error){
  apiKeyTesterState.error = error;
  const alert = $('apiTesterAlert');
  if(alert){ alert.textContent = error; alert.classList.add('visible'); }
  else renderApiKeyTester();
}

async function testerRequest(path, payload){
  const response = await fetch(`${API}${path}`, {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
  });
  const data = await response.json().catch(() => ({}));
  if(!response.ok || data.success === false || data.error){
    const error = data.error?.message || data.error || `HTTP ${response.status}`;
    throw new Error(typeof error === 'string' ? error : JSON.stringify(error));
  }
  return data;
}

async function submitApiTesterChat(event){
  event.preventDefault();
  const state = apiKeyTesterState;
  const prompt = $('apiTesterPrompt').value.trim();
  if(!state.secret) return setApiTesterError('Вставь секрет API-ключ в верхнее поле. Он не восстанавливается с сервера.');
  if(!prompt) return;
  state.error = '';
  state.messages.push({ role:'user', content:prompt });
  renderApiKeyTester();
  const send = $('apiTesterSend');
  if(send) setBtnLoading(send, true, 'Отправить');
  try{
    const data = await testerRequest('/api/chat', {
      apiKey:state.secret, model:state.model, messages:state.messages, stream:false, max_tokens:1024
    });
    const answer = data.choices?.[0]?.message?.content || 'Модель вернула пустой ответ.';
    state.messages.push({ role:'assistant', content:answer });
  }catch(error){ state.error = error.message; }
  renderApiKeyTester();
  $('apiTesterMessages')?.scrollTo({ top:$('apiTesterMessages').scrollHeight, behavior:'smooth' });
}

async function submitApiTesterAuth(event){
  event.preventDefault();
  const state = apiKeyTesterState;
  if(!state.secret) return setApiTesterError('Вставь секрет API-ключ в верхнее поле.');
  const username = $('apiTesterUsername').value.trim();
  const password = $('apiTesterPassword').value;
  const submit = $('apiTesterAuthSubmit');
  if(submit) setBtnLoading(submit, true, state.authTab === 'register' ? 'Регистрируем…' : 'Входим…');
  state.error = '';
  try{
    if(state.authTab === 'register') await testerRequest('/api/register', { username, password });
    const result = await testerRequest('/api/auth/login', { apiKey:state.secret, username, password });
    if(result.require2fa){
      state.challengeId = result.challengeId;
      state.loginUsername = username;
      state.telegramVerified = false;
    }else{
      state.user = result;
      state.telegramVerified = false;
    }
  }catch(error){ state.error = error.message; }
  renderApiKeyTester();
}

async function submitApiTesterCode(event){
  event.preventDefault();
  const state = apiKeyTesterState;
  const code = $('apiTesterCode').value.trim();
  if(!/^\d{8}$/.test(code)) return setApiTesterError('Код должен состоять из 8 цифр.');
  const submit = $('apiTesterCodeForm').querySelector('button[type="submit"]');
  if(submit) setBtnLoading(submit, true, 'Проверяем…');
  try{
    state.user = await testerRequest('/api/auth/verify-2fa', { apiKey:state.secret, challengeId:state.challengeId, code });
    state.telegramVerified = true;
    state.challengeId = null;
    state.error = '';
  }catch(error){ state.error = error.message; }
  renderApiKeyTester();
}

function openApiKeyTester(keyId){
  const key = apiKeysCache.find(item => String(item.id) === String(keyId));
  if(!key) return;
  apiKeyTesterState = {
    keyId:String(keyId), secret:apiKeySecrets.get(String(keyId)) || '', revealSecret:false,
    mode:'auth', tab:'overview', authTab:'login', challengeId:null, loginUsername:'',
    user:null, telegramVerified:false, model:'aurin-lite', messages:[], error:''
  };
  openModal(`
    <div class="api-key-tester-shell">
      <header class="api-tester-header">
        <button class="api-tester-back" id="apiTesterClose" aria-label="Закрыть тестирование">←</button>
        <div class="api-tester-heading"><strong>Тестирование API</strong><span>${escapeHtml(key.name)} · ${escapeHtml(key.app_name || typeMeta(key.type).label)}</span></div>
        <label class="api-tester-key"><input id="apiTesterKey" type="password" autocomplete="off" spellcheck="false" value="${escapeHtml(apiKeyTesterState.secret)}" placeholder="Вставь секрет API-ключ"><button id="apiTesterKeyToggle" type="button">Показать</button></label>
      </header>
      <div class="api-tester-main">
        <aside class="api-tester-sidebar"><div class="api-tester-sidebar-label">Выбери тест</div><button class="api-tester-mode active" data-mode="auth"><span class="api-tester-mode-icon">◉</span>Авторизация</button><button class="api-tester-mode" data-mode="ai"><span class="api-tester-mode-icon">✦</span>Нейросеть</button></aside>
        <section class="api-tester-content"><nav class="api-tester-tabs"><button class="api-tester-tab active" data-tester-tab="overview">Обзор</button><button class="api-tester-tab" data-tester-tab="code">Код</button></nav><div class="api-tester-pane" id="apiTesterBody"></div></section>
      </div>
    </div>
  `);
  $('genericModal').classList.add('api-key-tester-active');
  $('apiTesterClose').onclick = closeModal;
  $('apiTesterKey').addEventListener('input', event => {
    apiKeyTesterState.secret = event.target.value.trim();
    apiKeySecrets.set(String(keyId), apiKeyTesterState.secret);
    const notice = document.querySelector('.api-tester-secret-notice');
    if(notice) notice.hidden = !!apiKeyTesterState.secret;
    if(apiKeyTesterState.tab === 'code') renderApiKeyTester();
  });
  $('apiTesterKeyToggle').onclick = () => {
    const input = $('apiTesterKey');
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    $('apiTesterKeyToggle').textContent = visible ? 'Скрыть' : 'Показать';
  };
  document.querySelectorAll('.api-tester-mode').forEach(button => button.onclick = () => {
    apiKeyTesterState.mode = button.dataset.mode;
    apiKeyTesterState.tab = 'overview';
    apiKeyTesterState.error = '';
    document.querySelectorAll('.api-tester-mode').forEach(item => item.classList.toggle('active', item === button));
    document.querySelectorAll('.api-tester-tab').forEach(item => item.classList.toggle('active', item.dataset.testerTab === 'overview'));
    renderApiKeyTester();
  });
  document.querySelectorAll('.api-tester-tab').forEach(button => button.onclick = () => {
    apiKeyTesterState.tab = button.dataset.testerTab;
    document.querySelectorAll('.api-tester-tab').forEach(item => item.classList.toggle('active', item === button));
    renderApiKeyTester();
  });
  renderApiKeyTester();
}

function renderApiKeyDetailBody(k){
  const status = apiKeyStatusLabel(k);
  const statusPill = `<span class="pill ${status.className}">${status.label}</span>`;
  const lastUsed = k.last_used_at ? new Date(k.last_used_at).toLocaleString('ru-RU', { timeZone:'Europe/Moscow' }) : 'ещё не использовался';
  const tm = typeMeta(k.type);
  $('apiKeyDetailBody').innerHTML = `
    <div class="api-key-detail-view">
    <div class="key-card-top" style="margin-bottom:1rem;">
      <div>
        <div class="key-card-name" style="font-size:1.05rem;">${escapeHtml(k.name)}</div>
        <div class="key-card-app"><span class="api-key-app-icon">${tm.icon}</span>${escapeHtml(k.app_name || 'Без привязанного приложения')} · ${escapeHtml(tm.label)}</div>
      </div>
      ${statusPill}
    </div>
    <div class="key-value-box"><span>${maskKey(k.key_prefix)}</span><span class="panel-sub">Чтобы получить секрет, перевыпусти ключ</span></div>
    <div class="key-stats">
      <div class="key-stat">Запросов всего: <b>${k.requests_total ?? 0}</b></div>
      <div class="key-stat">Сегодня: <b>${k.requests_today ?? 0}</b></div>
      <div class="key-stat">Последний запрос: <b>${lastUsed}</b></div>
    </div>
    <div class="key-actions">
      <button class="btn btn-dark btn-sm" id="keyDetailTestBtn">Протестировать</button>
      <button class="btn btn-outline btn-sm" id="keyDetailStatusBtn">${k.status === 'active' ? 'Отключить' : 'Включить'}</button>
      <button class="btn btn-outline btn-sm" id="keyDetailRotateBtn">Перевыпустить</button>
      <button class="btn btn-outline btn-sm" id="keyDetailEditBtn">Редактировать</button>
      <button class="btn btn-danger btn-sm" id="keyDetailDeleteBtn">Удалить</button>
    </div>
    <div class="section-divider"></div>
    <div class="panel-sub" style="margin-bottom:.8rem;font-weight:700;color:var(--ink);font-size:.85rem;">История запросов</div>
    <div class="panel-sub" style="margin:-.5rem 0 .7rem;font-size:.69rem;">Сохраняются параметры запросов и ошибки; содержимое ограничено первыми 1000 строками, секреты и пароли скрыты.</div>
    <div id="keyLogsBody"><div class="loader">Загрузка…</div></div>
    </div>`;

  $('keyDetailTestBtn').onclick = () => openApiKeyTester(k.id);
  $('keyDetailStatusBtn').onclick = () => setApiKeyStatus(k.id, k.status === 'active' ? 'inactive' : 'active');
  $('keyDetailRotateBtn').onclick = () => rotateApiKey(k.id);
  $('keyDetailEditBtn').onclick = () => openEditKeyModal(k.id);
  $('keyDetailDeleteBtn').onclick = () => deleteApiKey(k.id);

  loadKeyLogsInline(k.id);
}

$('apiKeyDetailBack').onclick = () => { loadApiKeys(); };

$('createKeyBtn').onclick = () => {
  openModal(`
    <div class="api-key-modal">
    <div class="modal-title"><span class="modal-title-icon">${API_KEY_ICON}</span>Создать API-ключ</div>
    <div class="panel-sub" style="margin:-.5rem 0 1.2rem;">FernieID Developer</div>
    <div class="field"><label class="field-label">Название ключа</label><input class="field-input" id="newKeyName" placeholder="Например: Мой сайт"></div>
    <div class="field">
      <label class="field-label">Тип приложения</label>
      <div class="type-picker" id="newKeyTypePicker">${typePickerHtml('web')}</div>
    </div>
    <div class="field" style="margin-bottom:0;"><label class="field-label">Название приложения</label><input class="field-input" id="newKeyApp" placeholder="Например: MyApp"></div>
    <div class="form-msg" id="newKeyMsg"></div>
    <div class="modal-actions">
      <button class="btn btn-outline" onclick="closeModal()">Отмена</button>
      <button class="btn btn-dark" id="newKeySubmit">Создать</button>
    </div>
    </div>
  `);
  wireApiKeyModalMotion();
  const getType = wireTypePicker($('newKeyTypePicker'), 'web');
  $('newKeySubmit').onclick = async () => {
    const name = $('newKeyName').value.trim();
    const appName = $('newKeyApp').value.trim();
    const type = getType();
    const msg = $('newKeyMsg');
    if(!name){ msg.textContent = 'Укажи название ключа'; return; }
    const btn = $('newKeySubmit'); setBtnLoading(btn, true, 'Создать');
    try{
      const res = await apiKeyRequest('/api/apikeys/create', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ name, appName, type })
      });
      const data = await res.json();
      if(res.ok && data.success){
        apiKeySecrets.set(String(data.key.id), data.secret);
        closeModal();
        loadApiKeys();
        showApiKeySecret(data.secret, 'API-ключ создан');
      } else { msg.textContent = data.error || 'Не удалось создать ключ'; }
    } catch(e){ msg.textContent = 'Ошибка соединения'; }
    finally{ setBtnLoading(btn, false, 'Создать'); }
  };
};

function openEditKeyModal(keyId){
  const k = apiKeysCache.find(x => String(x.id) === String(keyId));
  if(!k) return;
  const initialType = TYPE_DEFS[k.type] ? k.type : 'other';
  openModal(`
    <div class="api-key-modal">
    <div class="modal-title"><span class="modal-title-icon">${API_KEY_ICON}</span>Редактировать ключ</div>
    <div class="panel-sub" style="margin:-.5rem 0 1.2rem;">FernieID Developer</div>
    <div class="field"><label class="field-label">Название ключа</label><input class="field-input" id="editKeyName" value="${escapeHtml(k.name)}"></div>
    <div class="field">
      <label class="field-label">Тип приложения</label>
      <div class="type-picker" id="editKeyTypePicker">${typePickerHtml(initialType)}</div>
    </div>
    <div class="field" style="margin-bottom:0;"><label class="field-label">Название приложения</label><input class="field-input" id="editKeyApp" value="${escapeHtml(k.app_name || '')}"></div>
    <div class="form-msg" id="editKeyMsg"></div>
    <div class="modal-actions">
      <button class="btn btn-outline" onclick="closeModal()">Отмена</button>
      <button class="btn btn-dark" id="editKeySubmit">Сохранить</button>
    </div>
    </div>
  `);
  wireApiKeyModalMotion();
  const getType = wireTypePicker($('editKeyTypePicker'), initialType);
  $('editKeySubmit').onclick = async () => {
    const name = $('editKeyName').value.trim();
    const appName = $('editKeyApp').value.trim();
    const type = getType();
    const msg = $('editKeyMsg');
    if(!name){ msg.textContent = 'Укажи название ключа'; return; }
    const btn = $('editKeySubmit'); setBtnLoading(btn, true, 'Сохранить');
    try{
      const res = await apiKeyRequest(`/api/apikeys/${keyId}`, {
        method:'PATCH', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ name, appName, type })
      });
      const data = await res.json();
      if(res.ok && data.success){
        Object.assign(k, { name, app_name:appName, type });
        closeModal();
        renderApiKeyDetailBody(k);
        animateApiKeyDetail();
      }
      else { msg.textContent = data.error || 'Не удалось сохранить'; }
    } catch(e){ msg.textContent = 'Ошибка соединения'; }
    finally{ setBtnLoading(btn, false, 'Сохранить'); }
  };
}

async function setApiKeyStatus(keyId, status){
  try{
    const res = await apiKeyRequest(`/api/apikeys/${keyId}`, {
      method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ status })
    });
    const data = await res.json();
    if(!res.ok || !data.success) return alert(data.error || 'Не удалось изменить статус ключа');
    const key = apiKeysCache.find(item => String(item.id) === String(keyId));
    if(!key) return;
    key.status = status;
    renderApiKeyDetailBody(key);
    animateApiKeyDetail();
  }catch{ alert('Ошибка соединения'); }
}

async function rotateApiKey(keyId){
  if(!(await confirmModal('Старый секрет немедленно перестанет работать. Сохрани новый ключ после перевыпуска.', { title:'Перевыпустить API-ключ?', okLabel:'Перевыпустить', danger:true, icon:'key' }))) return;
  try{
    const res = await apiKeyRequest(`/api/apikeys/${keyId}/rotate`, { method:'POST' });
    const data = await res.json();
    if(!res.ok || !data.success) return alert(data.error || 'Не удалось перевыпустить ключ');
    const key = apiKeysCache.find(item => String(item.id) === String(keyId));
    if(key){
      apiKeySecrets.set(String(key.id), data.secret);
      key.key_prefix = data.secret.slice(0, 12);
      key.status = 'active';
      renderApiKeyDetailBody(key);
      animateApiKeyDetail();
    }
    showApiKeySecret(data.secret, 'Новый секрет API-ключа');
  }catch{ alert('Ошибка соединения'); }
}

// логи запроса — грузятся сразу при открытии страницы ключа, прямо в блоке (без модалки), со ступенчатой анимацией строк
function apiLogActionLabel(action){
  return ({
    ai_request:'AI-запрос', api_error:'Ошибка запроса', verify:'Проверка ключа', auth_request:'Вход через ключ',
    created:'Ключ создан', edited:'Ключ изменён', rotated:'Ключ перевыпущен', status_active:'Ключ включён',
    status_inactive:'Ключ отключён', balance_request:'Запрос баланса', balance_add:'Баланс пополнен',
    balance_spend:'С баланса списано'
  })[action] || String(action || 'Событие').replaceAll('_', ' ');
}

function openApiKeyLogDetails(log){
  const labels = {
    ip:'IP-адрес', origin:'Источник', endpoint:'Маршрут', app:'Приложение', model:'Модель',
    userId:'ID пользователя', username:'Логин', currency:'Валюта', amount:'Сумма', fields:'Запрошенные поля',
    stream:'Потоковый ответ', type:'Тип', status:'HTTP-статус', method:'Метод', success:'Результат',
    request:'Содержимое запроса', error:'Ошибка / ответ сервера', persona:'Персона', max_tokens:'Лимит токенов'
  };
  const meta = log.meta && typeof log.meta === 'object' ? log.meta : {};
  const messages = Array.isArray(meta.request?.messages) ? meta.request.messages : [];
  const question = [...messages].reverse().find(message => message?.role === 'user')?.content;
  const questionText = typeof question === 'string' ? question : question ? JSON.stringify(question) : '';
  const formatValue = value => typeof value === 'string' ? value : JSON.stringify(value ?? '—', null, 2);
  const rows = Object.entries(meta).map(([key, value]) => {
    const label = labels[key] || key.replaceAll('_', ' ');
    const expandable = ['request', 'error'].includes(key) || (value && typeof value === 'object');
    if(expandable){
      const content = formatValue(value);
      return `<details class="api-log-payload" ${key === 'error' ? 'open' : ''}><summary>${escapeHtml(label)}<span>${escapeHtml(typeof value === 'object' && value ? `${Object.keys(value).length} полей` : `${String(content).split(/\r?\n/).length} строк`)}</span></summary><pre>${escapeHtml(content)}</pre></details>`;
    }
    return `<div class="api-log-detail-row"><span class="api-log-detail-key">${escapeHtml(label)}</span><span class="api-log-detail-value">${escapeHtml(String(value ?? '—'))}</span></div>`;
  }).join('');
  const createdAt = log.created_at ? new Date(log.created_at) : null;
  const date = createdAt && !Number.isNaN(createdAt.getTime())
    ? createdAt.toLocaleString('ru-RU', { timeZone:'Europe/Moscow', dateStyle:'long', timeStyle:'medium' }) + ' МСК'
    : 'Дата недоступна';
  const failed = log.action === 'api_error' || Number(meta.status) >= 400 || meta.success === false;
  openModal(`<div class="api-log-detail">
    <div class="api-log-detail-heading"><div><div class="modal-title">${failed ? 'Ошибка запроса' : 'Детали запроса'}</div><div class="api-log-detail-date">${escapeHtml(date)}</div></div><span class="api-log-result ${failed ? 'is-error' : 'is-ok'}">${failed ? 'Не выполнен' : 'Успешно'}</span></div>
    <div class="api-log-detail-hero"><div class="api-log-detail-action">${escapeHtml(apiLogActionLabel(log.action))}</div><div class="api-log-detail-context">${escapeHtml(meta.method || '')}${meta.method && meta.endpoint ? ' · ' : ''}${escapeHtml(meta.endpoint || '')}${meta.model ? ` · ${escapeHtml(meta.model)}` : ''}</div>${questionText ? `<div class="api-log-detail-question">${escapeHtml(questionText.slice(0, 600))}${questionText.length > 600 ? '…' : ''}</div>` : ''}</div>
    ${rows ? `<div class="api-log-detail-rows">${rows}</div>` : '<div class="empty-box" style="padding:1rem 0;">Дополнительных данных нет</div>'}
    <div class="modal-actions"><button type="button" class="btn btn-dark" id="apiLogDetailsClose">Закрыть</button></div>
  </div>`);
  $('genericModal').classList.add('api-log-detail-active');
  if(window.anime && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const targets = $('genericModalBox').querySelectorAll('.api-log-detail-heading, .api-log-detail-hero, .api-log-payload, .api-log-detail-row, .modal-actions');
    anime.set(targets, { opacity:0, translateY:9 });
    anime({ targets, opacity:[0,1], translateY:[9,0], delay:anime.stagger(45), duration:380, easing:'easeOutCubic' });
  }
  $('apiLogDetailsClose').addEventListener('click', closeModal);
}

async function loadKeyLogsInline(keyId){
  const box = $('keyLogsBody');
  if(!box) return;
  try{
    const res = await apiKeyRequest(`/api/apikeys/${keyId}/logs`);
    const data = await res.json();
    if(!res.ok || !data.success){
      box.innerHTML = `<div class="empty-box" style="padding:1.2rem 0;"><div class="desc">${escapeHtml(data.error||'Не удалось загрузить')}</div></div>`;
      return;
    }
    const logs = data.logs || [];
    if(!logs.length){
      box.innerHTML = `<div class="empty-box" style="padding:1.2rem 0;"><div class="desc">Запросов по этому ключу пока не было</div></div>`;
      return;
    }
    box.innerHTML = `<div class="scroll-area" style="max-height:420px;">` + logs.map((log, index) => {
      const failed = log.action === 'api_error' || Number(log.meta?.status) >= 400 || log.meta?.success === false;
      const messages = Array.isArray(log.meta?.request?.messages) ? log.meta.request.messages : [];
      const question = [...messages].reverse().find(message => message?.role === 'user')?.content;
      const preview = typeof question === 'string' ? question : question ? JSON.stringify(question) : '';
      return `
      <button type="button" class="api-log-row log-row" data-api-log-index="${index}" style="animation-delay:${Math.min(index*40, 480)}ms;">
        <span class="api-log-row-label"><i class="cico cico-list" aria-hidden="true"></i><span class="api-log-row-copy"><b>${escapeHtml(apiLogActionLabel(log.action))}</b>${preview ? `<small>${escapeHtml(preview.slice(0, 180))}${preview.length > 180 ? '…' : ''}</small>` : ''}</span></span>
        <span class="api-log-row-status${failed?' error':''}">${failed?'ошибка':'успешно'}</span>
        <span class="api-log-row-date">${log.created_at ? escapeHtml(new Date(log.created_at).toLocaleString('ru-RU',{timeZone:'Europe/Moscow'})) : '—'}　›</span>
      </button>`;
    }).join('') + `</div>`;
    box.querySelectorAll('[data-api-log-index]').forEach(button => {
      button.addEventListener('click', () => openApiKeyLogDetails(logs[Number(button.dataset.apiLogIndex)]));
    });
    animateApiKeyDetail();
  } catch(e){
    box.innerHTML = `<div class="empty-box" style="padding:1.2rem 0;"><div class="desc">Ошибка соединения</div></div>`;
  }
}

async function deleteApiKey(keyId){
  if(!(await confirmModal('Действие необратимо. Все интеграции, использующие этот ключ, перестанут работать.', { title:'Удалить API-ключ?', okLabel:'Удалить', danger:true, icon:'key' }))) return;
  try{
    const res = await apiKeyRequest(`/api/apikeys/${keyId}`, { method:'DELETE' });
    const data = await res.json();
    if(res.ok && data.success) loadApiKeys();
    else alert(data.error || 'Не удалось удалить ключ');
  } catch(e){ alert('Ошибка соединения'); }
}


/* ══════════════════════════════════════════
   АДМИН: ОБРАЩЕНИЯ — полноценное рассмотрение
   ══════════════════════════════════════════ */
let adminTicketsCache = [];
let adminTicketsTab = 'active';

document.querySelectorAll('#section-admintickets .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#section-admintickets .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
    adminTicketsTab = btn.dataset.admtab;
    renderAdminTicketsList();
  });
});
$('adminTicketDetailBack').addEventListener('click', () => {
  $('adminTicketDetailPanel').style.display = 'none';
  $('adminTicketsListPanel').style.display = '';
});

async function loadAdminTicketsList(){
  $('adminTicketDetailPanel').style.display = 'none';
  $('adminTicketsListPanel').style.display = '';
  $('adminTicketsListBody').innerHTML = `<div class="loader">Загрузка…</div>`;
  try{
    const res = await fetch(`${API}/api/admin/tickets?adminId=${currentUser.id}`);
    const data = await res.json();
    if(!data.success){
      $('adminTicketsListBody').innerHTML = `<div class="empty-box"><div class="title">Нет доступа</div><div class="desc">${escapeHtml(data.error||'')}</div></div>`;
      return;
    }
    adminTicketsCache = data.tickets || [];
    $('adminTicketsBadge').textContent = adminTicketsCache.filter(t => t.status !== 'closed').length;
    renderAdminTicketsList();
  } catch(e){
    $('adminTicketsListBody').innerHTML = `<div class="empty-box"><div class="title">Ошибка соединения</div></div>`;
  }
}

function renderAdminTicketsList(){
  const closed = adminTicketsCache.filter(t => t.status === 'closed');
  const active = adminTicketsCache.filter(t => t.status !== 'closed');
  const list = adminTicketsTab === 'active' ? active : closed;
  const statusLabels = { open: 'Открыто', in_progress: 'В работе', closed: 'Закрыто' };

  if(!list.length){
    $('adminTicketsListBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('mail')}</div><div class="title">${adminTicketsTab === 'active' ? 'Активных обращений нет' : 'Закрытых обращений нет'}</div></div>`;
    return;
  }
  $('adminTicketsListBody').innerHTML = list.map(t => {
    const pillClass = t.status === 'closed' ? 'pill-green' : (t.status === 'in_progress' ? 'pill-amber' : 'pill-red');
    const dt = t.created_at ? new Date(t.created_at).toLocaleString('ru-RU',{timeZone:'Europe/Moscow'}) : '';
    return `<div class="ticket-row" data-num="${escapeHtml(t.ticket_num)}">
      <div class="ticket-row-ico">${icon('mail')}</div>
      <div class="ticket-row-main">
        <div class="ticket-row-title">${escapeHtml(t.ticket_num)} · ${escapeHtml(t.type || '—')}</div>
        <div class="ticket-row-meta">${escapeHtml(t.user_nick || '—')} · ${escapeHtml(dt)}</div>
      </div>
      <span class="pill ${pillClass}">${escapeHtml(statusLabels[t.status] || t.status)}</span>
    </div>`;
  }).join('');
  $('adminTicketsListBody').querySelectorAll('.ticket-row').forEach(row => {
    row.addEventListener('click', () => openAdminTicketDetail(row.dataset.num));
  });
}

function openAdminTicketDetail(num){
  const t = adminTicketsCache.find(x => x.ticket_num === num);
  if(!t) return;
  $('adminTicketsListPanel').style.display = 'none';
  $('adminTicketDetailPanel').style.display = '';
  renderAdminTicketDetail(t);
  $('adminTicketDetailPanel').scrollIntoView({ behavior:'smooth', block:'start' });
}

function renderAdminTicketDetail(t){
  const statusLabels = { open: 'Открыто', in_progress: 'В работе', closed: 'Закрыто' };
  const history = (typeof t.history === 'string' ? JSON.parse(t.history) : t.history) || [];
  const historyHtml = history.map((h, i) => `
    <div class="timeline-item">
      <div class="timeline-date">${escapeHtml(h.date)}</div>
      <div class="timeline-text">${escapeHtml(h.status)}</div>
      <div class="timeline-actions">
        <button class="timeline-mini-btn" data-edit-idx="${i}">Редактировать</button>
        <button class="timeline-mini-btn danger" data-del-idx="${i}">Удалить</button>
      </div>
    </div>`).join('');

  $('adminTicketDetailBody').innerHTML = `
    <div class="panel-head">
      <div>
        <div class="panel-title">${icon('mail','ic')}Обращение ${escapeHtml(t.ticket_num)}</div>
        <div class="panel-sub">${escapeHtml(t.user_nick || '—')} · Telegram: ${escapeHtml(t.telegram_id || '—')}</div>
      </div>
    </div>
    <div class="row-line"><div class="row-label">Тип</div><div class="row-value">${escapeHtml(t.type || '—')}</div></div>
    <div class="row-line"><div class="row-label">Ведёт</div><div class="row-value">${escapeHtml(t.admin_nick || 'Не назначен')}</div></div>
    <div class="row-line"><div class="row-label">Создано</div><div class="row-value">${t.created_at ? new Date(t.created_at).toLocaleString('ru-RU',{timeZone:'Europe/Moscow'}) : '—'}</div></div>
    ${t.description ? `<div class="row-line"><div class="row-label">Описание</div><div class="row-value" style="display:block;text-align:left;max-width:62%;font-weight:500;">${escapeHtml(t.description)}</div></div>` : ''}

    <div class="status-btn-row">
      <button class="status-btn st-open ${t.status==='open'?'is-active':''}" data-status="open">Открыто</button>
      <button class="status-btn st-progress ${t.status==='in_progress'?'is-active':''}" data-status="in_progress">В работе</button>
      <button class="status-btn st-closed ${t.status==='closed'?'is-active':''}" data-status="closed">Закрыть</button>
    </div>

    <button class="btn btn-outline" id="addLabelBtn" style="width:100%;margin-bottom:1rem;">+ Добавить запись в историю</button>

    <div class="timeline">${historyHtml || '<div style="color:var(--muted);font-size:.83rem;">История пуста</div>'}</div>
  `;

  $('adminTicketDetailBody').querySelectorAll('[data-status]').forEach(btn => {
    btn.addEventListener('click', () => changeTicketStatus(t.ticket_num, btn.dataset.status));
  });
  $('addLabelBtn').addEventListener('click', () => openAddLabelModal(t.ticket_num));
  $('adminTicketDetailBody').querySelectorAll('[data-edit-idx]').forEach(btn => {
    btn.addEventListener('click', () => openEditLabelModal(t.ticket_num, +btn.dataset.editIdx, history[+btn.dataset.editIdx].status));
  });
  $('adminTicketDetailBody').querySelectorAll('[data-del-idx]').forEach(btn => {
    btn.addEventListener('click', () => deleteTicketLabel(t.ticket_num, +btn.dataset.delIdx));
  });
}

async function changeTicketStatus(ticketNum, status){
  try{
    const res = await fetch(`${API}/api/admin/tickets/${encodeURIComponent(ticketNum)}/system-status`, {
      method:'PATCH', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ status, adminId: currentUser.id, adminNick: currentUser.username })
    });
    const data = await res.json();
    if(data.success) refreshAdminTicketDetail(ticketNum);
    else alert(data.error || 'Не удалось изменить статус');
  } catch(e){ alert('Ошибка соединения'); }
}

async function refreshAdminTicketDetail(ticketNum){
  try{
    const res = await fetch(`${API}/api/admin/tickets?adminId=${currentUser.id}`);
    const data = await res.json();
    if(!data.success) return;
    adminTicketsCache = data.tickets || [];
    $('adminTicketsBadge').textContent = adminTicketsCache.filter(t => t.status !== 'closed').length;
    const t = adminTicketsCache.find(x => x.ticket_num === ticketNum);
    if(t) renderAdminTicketDetail(t);
  } catch(e){}
}

function openAddLabelModal(ticketNum){
  openModal(`
    <div class="modal-title">Добавить запись</div>
    <div class="field" style="margin-bottom:0;"><label class="field-label">Текст</label><textarea class="field-input" id="labelText" rows="3" style="resize:vertical;font-family:inherit;" placeholder="Например: Запросили доп. информацию у пользователя"></textarea></div>
    <div class="form-msg" id="labelMsg"></div>
    <div class="modal-actions">
      <button class="btn btn-outline" onclick="closeModal()">Отмена</button>
      <button class="btn btn-dark" id="labelSubmit">Добавить</button>
    </div>
  `);
  $('labelSubmit').onclick = async () => {
    const text = $('labelText').value.trim();
    const msg = $('labelMsg');
    if(!text){ msg.textContent = 'Введи текст записи'; return; }
    const btn = $('labelSubmit'); setBtnLoading(btn, true, 'Добавить');
    try{
      const res = await fetch(`${API}/api/admin/tickets/${encodeURIComponent(ticketNum)}/add-status`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ text, adminId: currentUser.id, adminNick: currentUser.username })
      });
      const data = await res.json();
      if(data.success){ closeModal(); refreshAdminTicketDetail(ticketNum); }
      else { msg.textContent = data.error || 'Не удалось добавить'; }
    } catch(e){ msg.textContent = 'Ошибка соединения'; }
    finally{ setBtnLoading(btn, false, 'Добавить'); }
  };
}

function openEditLabelModal(ticketNum, index, currentText){
  openModal(`
    <div class="modal-title">Редактировать запись</div>
    <div class="field" style="margin-bottom:0;"><label class="field-label">Текст</label><textarea class="field-input" id="editLabelText" rows="3" style="resize:vertical;font-family:inherit;">${escapeHtml(currentText)}</textarea></div>
    <div class="form-msg" id="editLabelMsg"></div>
    <div class="modal-actions">
      <button class="btn btn-outline" onclick="closeModal()">Отмена</button>
      <button class="btn btn-dark" id="editLabelSubmit">Сохранить</button>
    </div>
  `);
  $('editLabelSubmit').onclick = async () => {
    const text = $('editLabelText').value.trim();
    const msg = $('editLabelMsg');
    if(!text){ msg.textContent = 'Введи текст записи'; return; }
    const btn = $('editLabelSubmit'); setBtnLoading(btn, true, 'Сохранить');
    try{
      await fetch(`${API}/api/admin/tickets/${encodeURIComponent(ticketNum)}/history/${index}`, {
        method:'DELETE', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ adminId: currentUser.id })
      });
      const res = await fetch(`${API}/api/admin/tickets/${encodeURIComponent(ticketNum)}/add-status`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ text, adminId: currentUser.id, adminNick: currentUser.username })
      });
      const data = await res.json();
      if(data.success){ closeModal(); refreshAdminTicketDetail(ticketNum); }
      else { msg.textContent = data.error || 'Не удалось сохранить'; }
    } catch(e){ msg.textContent = 'Ошибка соединения'; }
    finally{ setBtnLoading(btn, false, 'Сохранить'); }
  };
}

async function deleteTicketLabel(ticketNum, index){
  if(!(await confirmModal('Эта запись из истории обращения будет удалена без возможности восстановления.', { title:'Удалить запись?', okLabel:'Удалить', danger:true }))) return;
  try{
    const res = await fetch(`${API}/api/admin/tickets/${encodeURIComponent(ticketNum)}/history/${index}`, {
      method:'DELETE', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ adminId: currentUser.id })
    });
    const data = await res.json();
    if(data.success) refreshAdminTicketDetail(ticketNum);
    else alert(data.error || 'Не удалось удалить');
  } catch(e){ alert('Ошибка соединения'); }
}

/* ══════════════════════════════════════════
   ЗАЯВКИ НА АДМИНИСТРАТОРА — подача (все пользователи)
   ══════════════════════════════════════════ */
const ALL_QUESTIONS = [
  {q:'Какое наказание грозит за оскорбления и угрозы (первое нарушение)?',opts:['Немедленный бан','Предупреждение  Мут 1 час  Бан','Мут 3 часа','Выговор'],ans:1,exp:'Правило 1.1: Предупреждение  Мут 1 час  Бан.'},
  {q:'Что запрещено по правилу «доксинг» (1.2)?',opts:['Спам командами бота','Публикация личных данных человека без его согласия','Реклама сторонних ресурсов','Использование мультиаккаунтов'],ans:1,exp:'Правило 1.2 запрещает публикацию личной информации (имя, адрес, телефон и т.д.) без согласия.'},
  {q:'Какой контент влечёт немедленный бан без предупреждения?',opts:['Спам в голосовом чате','Нелегальный контент (экстремизм, призывы к насилию и т.д.)','Флуд командами','Ссылки на непроверенные источники'],ans:1,exp:'Правило 2.1: нелегальный контент — немедленный бан без предупреждения.'},
  {q:'Как решаются споры с решениями модераторов согласно правилам?',opts:['В общем чате публично','Через голосование участников','В личных сообщениях администрации','Через анонимную жалобу'],ans:2,exp:'Правило 3.1: спорные вопросы решаются в ЛС, публичное обсуждение запрещено.'},
  {q:'Что грозит за использование мультиаккаунта для нарушения правил?',opts:['Мут 3 часа','Предупреждение','Бан всех связанных аккаунтов','Обнуление баланса'],ans:2,exp:'Правило 6.1: бан всех связанных аккаунтов.'},
  {q:'Какое наказание за намеренную перегрузку бота (правило 7.1)?',opts:['Предупреждение','Обнуление баланса  Мут 5 часов  Бан 3 дня','Мут 30 минут','Немедленный бан'],ans:1,exp:'Правило 7.1: обнуление баланса  мут 5 часов  бан 3 дня.'},
  {q:'За что администратору полагается выговор по правилу 8.3?',opts:['За опоздание на дежурство','За превышение полномочий и наказание без оснований','За оскорбление в голосовом чате','За разглашение информации'],ans:1,exp:'Правило 8.3: превышение полномочий — выговор.'},
  {q:'Какой мут получает нарушитель за первичную клевету/ложные обвинения (3.2)?',opts:['1 час','3 часа','30 минут','5 часов'],ans:2,exp:'Правило 3.2: мут 30 минут при первичном нарушении.'},
  {q:'Что запрещено публиковать согласно правилу 5.1?',opts:['Мемы без источника','Ссылки на вредоносное ПО и запрещённые сайты','Контент 18+ вне отведённых каналов','Рекламу без разрешения'],ans:1,exp:'Правило 5.1: ссылки на вредоносное ПО, пиратский контент, запрещённые сайты — немедленный бан.'},
  {q:'Что происходит при систематических нарушениях со стороны администратора?',opts:['Только выговор','Снятие с должности или исключение из администрации','Мут 5 часов','Обнуление баланса'],ans:1,exp:'Примечание к разделу 8: систематические нарушения  снятие или исключение из администрации.'},
  {q:'Какое наказание за оскорбления родственников участников (1.3)?',opts:['Предупреждение','Немедленный бан','Мут 1–3 часа  Бан 3–7 дней','Выговор'],ans:2,exp:'Правило 1.3: мут 1–3 часа  бан 3–7 дней.'},
  {q:'Спам функционалом бота без практической цели — это нарушение…',opts:['Правила 2.2','Правила 7.2','Правила 4.2','Правила 5.2'],ans:1,exp:'Правило 7.2 запрещает спам функционалом бота.'},
  {q:'Что происходит в голосовом чате при первом нарушении (4.1)?',opts:['Бан без предупреждения','Предупреждение в тексте','Мут в голосе 30 минут','Выговор'],ans:2,exp:'Правило 4.1: сначала мут в голосовом чате 30 минут.'},
  {q:'Ссылки на непроверенные источники (5.2) при повторном нарушении влекут…',opts:['Немедленный бан','Мут 1 час  Бан','Обнуление баланса','Снятие с должности'],ans:1,exp:'Правило 5.2: предупреждение  мут 1 час  бан.'},
  {q:'Администратор разгласил внутреннюю информацию. Максимальное наказание?',opts:['Мут 5 часов','Выговор / снятие / ЧС','Бан аккаунта','Предупреждение'],ans:1,exp:'Правило 8.5: выговор / снятие / занесение в чёрный список.'},
  {q:'Реклама без разрешения администрации — нарушение какого раздела?',opts:['Раздел 1 — Безопасность','Раздел 2 — Запрещённый контент (2.2)','Раздел 3 — Модерация','Раздел 5 — Ссылки'],ans:1,exp:'Правило 2.2: реклама без разрешения — несогласованная реклама/спам.'},
  {q:'Использование ботов для нарушений в голосе (4.2) влечёт…',opts:['Мут 30 минут','Предупреждение','Немедленный бан с проверкой','Выговор'],ans:2,exp:'Правило 4.2: немедленный бан с проверкой действий администрацией.'},
  {q:'Что администрация вправе делать при злостных нарушениях?',opts:['Только выносить предупреждения','Применять наказания по усмотрению и ужесточать их','Снимать баланс без причины','Ничего сверх установленного'],ans:1,exp:'Примечание: администрация вправе применять и ужесточать наказания по усмотрению.'},
  {q:'Что из перечисленного НЕ является нарушением правил?',opts:['Публичное обсуждение решений модератора','Реклама без разрешения','Вежливый тематический вопрос в общем чате','Угрозы участникам'],ans:2,exp:'Вежливый тематический вопрос — нормальное поведение, не нарушающее правила.'},
  {q:'Что обязан сделать участник, несогласный с решением модератора?',opts:['Публично оспорить в чате','Написать в ЛС администрации','Игнорировать решение','Пожаловаться другим участникам'],ans:1,exp:'Правило 3.1: все спорные вопросы решаются в личных сообщениях.'}
];

let SUPABASE_URL = '', SUPABASE_KEY = '', sbConfigLoaded = false;
async function ensureSbConfig(){
  if(sbConfigLoaded) return;
  try{
    const res = await fetch(`${API}/api/config`);
    const cfg = await res.json();
    SUPABASE_URL = cfg.supabaseUrl; SUPABASE_KEY = cfg.supabaseKey;
    sbConfigLoaded = true;
  } catch(e){}
}
async function sbFetch(path, opts={}){
  await ensureSbConfig();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...opts,
    headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}`, 'Content-Type':'application/json', 'Prefer':'return=representation', ...(opts.headers||{}) }
  });
  const text = await res.text();
  try{ return text ? JSON.parse(text) : []; } catch(e){ return []; }
}

let applyForm = {}, quizQuestions = [], quizCurrent = 0, quizScore = 0, quizAnswered = false;

function loadAdminApplyPage(){
  renderApplyForm();
}

function renderApplySection(html){
  $('adminApplyContent').innerHTML = html;
}

function renderApplyForm(){
  if(!currentUser.telegram_id){
    renderApplySection(`<div class="empty-box" style="padding:1.4rem 0;">
      <div class="emoji-ico">${icon('link')}</div>
      <div class="title">Нужен привязанный Telegram</div>
      <div class="desc">Привяжи Telegram в разделе «Безопасность», чтобы подать заявку и получать уведомления о её рассмотрении.</div>
    </div>`);
    return;
  }
  renderApplySection(`
    <div class="panel-head"><div><div class="panel-title">${icon('doc','ic')}Заявка на Администратора</div><div class="panel-sub">Расскажи о себе, затем пройди небольшой тест на знание правил</div></div></div>
    <div class="field"><label class="field-label">Имя</label><input class="field-input" id="af-name" placeholder="Как тебя зовут?" maxlength="60"></div>
    <div class="field"><label class="field-label">Возраст</label><input class="field-input" id="af-age" type="number" placeholder="Твой возраст" min="10" max="99"></div>
    <div class="field"><label class="field-label">Почему хочешь стать администратором?</label><textarea class="field-input" id="af-why" rows="3" style="resize:vertical;font-family:inherit;" placeholder="Опиши свою мотивацию..." maxlength="500"></textarea></div>
    <div class="field"><label class="field-label">Почему именно ты?</label><textarea class="field-input" id="af-whyme" rows="3" style="resize:vertical;font-family:inherit;" placeholder="Чем ты лучше других кандидатов?" maxlength="500"></textarea></div>
    <div class="field"><label class="field-label">Подробнее о себе</label><textarea class="field-input" id="af-about" rows="3" style="resize:vertical;font-family:inherit;" placeholder="Расскажи о себе..." maxlength="600"></textarea></div>
    <div class="field"><label class="field-label">Чем занимаешься</label><input class="field-input" id="af-occupation" placeholder="Учёба, работа, хобби..." maxlength="200"></div>
    <div class="field"><label class="field-label">Средний онлайн в Telegram</label><input class="field-input" id="af-online" placeholder="Например: 4–6 часов в день" maxlength="100"></div>
    <div class="form-msg" id="af-msg"></div>
    <button class="submit-btn" style="border-radius:100px;" id="af-submit">Далее — Тест на знание правил </button>
  `);
  $('af-submit').onclick = submitApplyForm;
}

function submitApplyForm(){
  const fields = ['af-name','af-age','af-why','af-whyme','af-about','af-occupation','af-online'];
  const vals = fields.map(f => $(f)?.value?.trim() || '');
  const msg = $('af-msg'); msg.style.color = 'var(--red)';
  if(vals.some(v => !v)){ msg.textContent = 'Заполни все поля'; return; }
  if(isNaN(vals[1]) || +vals[1] < 10 || +vals[1] > 99){ msg.textContent = 'Укажи корректный возраст'; return; }
  applyForm = { name:vals[0], age:vals[1], why:vals[2], whyme:vals[3], about:vals[4], occupation:vals[5], online:vals[6] };
  startQuiz();
}

function startQuiz(){
  const shuffled = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5);
  quizQuestions = shuffled.slice(0, 5);
  quizCurrent = 0; quizScore = 0;
  renderQuizQuestion();
}

function renderQuizQuestion(){
  const q = quizQuestions[quizCurrent];
  const pct = Math.round((quizCurrent / quizQuestions.length) * 100);
  quizAnswered = false;
  renderApplySection(`
    <div class="panel-head"><div><div class="panel-title">${icon('doc','ic')}Тест на знание правил</div><div class="panel-sub">Ответь на все вопросы. Минимум 4 из 5 для прохождения</div></div></div>
    <div style="height:6px;border-radius:100px;background:var(--field);overflow:hidden;margin-bottom:1rem;"><div style="height:100%;width:${pct}%;background:var(--ink);border-radius:100px;"></div></div>
    <div style="font-size:.72rem;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:.4rem;">Вопрос ${quizCurrent+1} из ${quizQuestions.length}</div>
    <div style="font-weight:700;font-size:1rem;margin-bottom:1rem;">${escapeHtml(q.q)}</div>
    <div id="quizOpts" style="display:flex;flex-direction:column;gap:.6rem;margin-bottom:1rem;">
      ${q.opts.map((opt,i) => `<button class="btn btn-outline" data-opt="${i}" style="text-align:left;justify-content:flex-start;">${escapeHtml(opt)}</button>`).join('')}
    </div>
    <div class="form-msg" id="quizFeedback" style="color:var(--ink);"></div>
    <button class="btn btn-dark" id="quizNextBtn" style="display:none;">${quizCurrent+1 < quizQuestions.length ? 'Следующий вопрос ' : 'Завершить тест'}</button>
  `);
  $('quizOpts').querySelectorAll('[data-opt]').forEach(btn => {
    btn.addEventListener('click', () => selectQuizOpt(+btn.dataset.opt));
  });
  $('quizNextBtn').onclick = nextQuizQuestion;
}

function selectQuizOpt(idx){
  if(quizAnswered) return;
  quizAnswered = true;
  const q = quizQuestions[quizCurrent];
  const isCorrect = idx === q.ans;
  if(isCorrect) quizScore++;
  $('quizOpts').querySelectorAll('[data-opt]').forEach((btn,i) => {
    btn.disabled = true;
    if(i === idx) btn.style.borderColor = isCorrect ? 'var(--green)' : 'var(--red)';
    if(i === q.ans && !isCorrect) btn.style.borderColor = 'var(--green)';
  });
  const fb = $('quizFeedback');
  fb.style.color = isCorrect ? 'var(--green)' : 'var(--red)';
  fb.innerHTML = (isCorrect ? icon('check','ic') : icon('cross','ic')) + (isCorrect ? 'Верно! ' : 'Неверно. ') + escapeHtml(q.exp);
  $('quizNextBtn').style.display = '';
}

function nextQuizQuestion(){
  quizCurrent++;
  if(quizCurrent < quizQuestions.length) renderQuizQuestion();
  else renderQuizResult();
}

async function renderQuizResult(){
  const total = quizQuestions.length;
  const passed = quizScore >= 4;
  let saved = false;
  try{
    const payload = {
      user_id: String(currentUser.id), username: currentUser.username,
      telegram_id: String(currentUser.telegram_id || ''), form: applyForm,
      questions: quizQuestions.map(q => ({ question:q.q, options:q.opts, correct:q.ans, correctText:q.opts[q.ans], exp:q.exp })),
      score: quizScore, total, passed, status: 'new'
    };
    await sbFetch('admin_applications', { method:'POST', headers:{ Prefer:'return=minimal' }, body: JSON.stringify(payload) });
    saved = true;
    try{
      const admins = await sbFetch('users?role=eq.admin&select=telegram_id,username');
      for(const admin of (admins||[])){
        if(!admin.telegram_id) continue;
        await fetch(`${API}/api/telegram/send-message`, {
          method:'POST', headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ telegram_id:String(admin.telegram_id),
            text:`<b>Новая заявка на Администратора!</b>\n\n<blockquote>Пользователь: <b>${currentUser.username}</b>\nID: <code>${currentUser.id}</code>\nРезультат теста: <b>${quizScore}/${total}</b></blockquote>` })
        });
      }
    } catch(e){}
  } catch(e){}

  renderApplySection(`
    <div class="panel-head"><div><div class="panel-title">${icon('doc','ic')}Результат заявки</div></div></div>
    <div style="text-align:center;padding:1rem 0;">
      <div style="font-family:'Syne',sans-serif;font-size:2.4rem;font-weight:800;color:${passed?'var(--green)':'var(--red)'};">${quizScore}/${total}</div>
      <div style="font-size:.86rem;color:var(--muted);margin-top:.6rem;line-height:1.6;">${passed
        ? `Ты правильно ответил на <b>${quizScore} из ${total}</b> вопросов.<br>Заявка отправлена администрации на рассмотрение.<br>Ожидай ответа в Telegram.`
        : `Ты правильно ответил на <b>${quizScore} из ${total}</b> вопросов.<br>Для прохождения нужно минимум 4 правильных ответа.`}</div>
      ${saved ? '' : '<div class="form-msg" style="margin-top:.6rem;">Не удалось сохранить заявку, попробуй ещё раз</div>'}
      <button class="btn btn-dark" style="margin-top:1.2rem;" onclick="${passed ? "switchSection('security')" : 'loadAdminApplyPage()'}">${passed ? 'Вернуться к безопасности' : 'Попробовать снова'}</button>
    </div>
  `);
}

/* ══════════════════════════════════════════
   АДМИН: ЗАЯВКИ НА АДМИНИСТРАТОРА — рассмотрение
   ══════════════════════════════════════════ */
let adminAppliesCache = [];

$('adminApplyDetailBack').addEventListener('click', () => {
  $('adminApplyDetailPanel').style.display = 'none';
  $('adminAppliesListPanel').style.display = '';
});

async function loadAdminAppliesList(){
  $('adminApplyDetailPanel').style.display = 'none';
  $('adminAppliesListPanel').style.display = '';
  $('adminAppliesListBody').innerHTML = `<div class="loader">Загрузка…</div>`;
  try{
    const data = await sbFetch('admin_applications?order=created_at.desc&select=*');
    adminAppliesCache = Array.isArray(data) ? data : [];
    renderAdminAppliesList();
  } catch(e){
    $('adminAppliesListBody').innerHTML = `<div class="empty-box"><div class="title">Ошибка соединения</div></div>`;
  }
}

function renderAdminAppliesList(){
  if(!adminAppliesCache.length){
    $('adminAppliesListBody').innerHTML = `<div class="empty-box"><div class="emoji-ico">${icon('doc')}</div><div class="title">Заявок пока нет</div><div class="desc">Здесь появятся заявки пользователей на позицию администратора.</div></div>`;
    return;
  }
  const statusMap = { new: ['pill-amber','Новая'], accepted: ['pill-green','Принята'], rejected: ['pill-red','Отклонена'] };
  $('adminAppliesListBody').innerHTML = adminAppliesCache.map(a => {
    const [cls, label] = statusMap[a.status] || statusMap.new;
    const dt = a.created_at ? new Date(a.created_at).toLocaleString('ru-RU',{timeZone:'Europe/Moscow'}) : '';
    return `<div class="ticket-row" data-id="${a.id}">
      <div class="ticket-row-ico">${icon('crown')}</div>
      <div class="ticket-row-main">
        <div class="ticket-row-title">${escapeHtml(a.username || '—')} · ${a.score}/${a.total}</div>
        <div class="ticket-row-meta">${escapeHtml(dt)}</div>
      </div>
      <span class="pill ${cls}">${label}</span>
    </div>`;
  }).join('');
  $('adminAppliesListBody').querySelectorAll('.ticket-row').forEach(row => {
    row.addEventListener('click', () => openApplyDetail(row.dataset.id));
  });
}

function openApplyDetail(id){
  const a = adminAppliesCache.find(x => String(x.id) === String(id));
  if(!a) return;
  $('adminAppliesListPanel').style.display = 'none';
  $('adminApplyDetailPanel').style.display = '';
  const f = a.form || {};
  const passed = a.passed;
  const statusMap = { new: ['var(--amber)','Новая'], accepted: ['var(--green)','Принята'], rejected: ['var(--red)','Отклонена'] };
  const [sc, sl] = statusMap[a.status] || statusMap.new;
  $('adminApplyDetailBody').innerHTML = `
    <div class="panel-head"><div><div class="panel-title">${icon('crown','ic')}Заявка ${escapeHtml(a.username||'')}</div><div class="panel-sub">${a.created_at ? new Date(a.created_at).toLocaleString('ru-RU',{timeZone:'Europe/Moscow'}) : ''}</div></div></div>
    <div class="grid2">
      <div class="stat-box">
        ${[['Имя',f.name],['Возраст',(f.age||'—')+' лет'],['Занятие',f.occupation],['Онлайн в TG',f.online],['Почему хочет',f.why],['Почему он',f.whyme],['О себе',f.about]]
          .map(([l,v])=>`<div style="margin-bottom:.6rem;"><div class="stat-label">${l}</div><div style="font-size:.83rem;line-height:1.5;">${escapeHtml(v||'—')}</div></div>`).join('')}
      </div>
      <div>
        <div class="stat-box" style="margin-bottom:1rem;text-align:center;">
          <div class="stat-label" style="justify-content:center;">Результат теста</div>
          <div style="font-family:'Syne',sans-serif;font-size:2.2rem;font-weight:800;color:${passed?'var(--green)':'var(--red)'};">${a.score}/${a.total}</div>
          <div style="font-size:.78rem;color:var(--muted);">${passed?'Тест пройден':'Тест не пройден'}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Текущий статус</div>
          <div style="font-weight:700;color:${sc};">${sl}</div>
        </div>
      </div>
    </div>
    ${a.status === 'new' ? `
      <div style="display:flex;gap:.7rem;margin-top:1.2rem;max-width:420px;">
        <button class="btn btn-danger" id="rejectApplyBtn" style="flex:1;">${icon('cross','ic')}Отклонить</button>
        <button class="btn btn-dark" id="acceptApplyBtn" style="flex:1;">${icon('check','ic')}Принять</button>
      </div>
    ` : `<div class="empty-box" style="padding:1rem 0;"><div class="desc">Заявка уже рассмотрена администратором.</div></div>`}
  `;
  if(a.status === 'new'){
    $('rejectApplyBtn').addEventListener('click', () => reviewApply(a.id, 'rejected'));
    $('acceptApplyBtn').addEventListener('click', () => reviewApply(a.id, 'accepted'));
  }
}

async function reviewApply(applyId, verdict){
  try{
    await sbFetch(`admin_applications?id=eq.${applyId}`, {
      method:'PATCH', headers:{ Prefer:'return=minimal' },
      body: JSON.stringify({ status: verdict, reviewed_by: currentUser.username })
    });
    const apps = await sbFetch(`admin_applications?id=eq.${applyId}&select=*`);
    const app = apps[0];
    if(app?.telegram_id){
      const verdictText = verdict === 'accepted' ? 'Принята' : 'Отклонена';
      await fetch(`${API}/api/telegram/send-message`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ telegram_id: app.telegram_id,
          text:`<b>Ваша заявка на администратора рассмотрена</b>\n\n<blockquote>Администратор: <b>${currentUser.username}</b>\nВердикт: <b>${verdictText}</b></blockquote>` })
      });
    }
    loadAdminAppliesList();
  } catch(e){ alert('Не удалось сохранить решение'); }
}

/* ---------- init ---------- */
(function init(){
  const raw = localStorage.getItem(STORE_KEY);
  if(raw){
    try{
      const { username } = JSON.parse(raw);
      $('autoUsername').textContent = username || '—';
    } catch(e){}
    showSection('autologin');
    bootDashboard();
  }
})();
</script>
</body>
</html>
