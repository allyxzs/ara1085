// Trilingual page for ARA 1085 (EN default, PT, ES).
export const Page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1085 — Public Lighting Monitor</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 10% -10%,#5c4a08,transparent),radial-gradient(820px 520px at 112% 112%,#3d3105,transparent),#141105;color:#fffbe8}
.wrap{max-width:1180px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#fff3c4;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#ffd23f,#ffb340);color:#33260a}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 4px}.sub{color:#eadfae;max-width:760px;line-height:1.55}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin-top:18px}
.stat{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:24px;padding:18px;backdrop-filter:blur(14px)}
.stat small{color:#ffd23f;font-weight:800;letter-spacing:.08em}.stat b{display:block;font-size:40px;margin-top:6px}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);margin-top:18px}
.street{margin:22px 0}.street h3{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;margin:0 0 6px}
.poles{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(0,0,0,.35));border-radius:20px;padding:18px 14px 0;overflow:hidden}
.pole{flex:1 1 90px;text-align:center;min-width:84px}
.pole .bulb{width:34px;height:34px;border-radius:50%;margin:0 auto;background:#4a4a52;border:3px solid rgba(255,255,255,.25)}
.pole.on .bulb{background:#ffd23f;box-shadow:0 0 34px 12px rgba(255,210,63,.55)}
.pole.flicker .bulb{background:#ffb340;box-shadow:0 0 22px 6px rgba(255,179,64,.5);animation:blink 1.1s infinite}
@keyframes blink{50%{opacity:.35}}
.pole .mast{width:7px;height:104px;background:linear-gradient(180deg,#d8d8de,#777);margin:4px auto 0;border-radius:4px}
.pole .tag{font-size:13px;padding:8px 2px;color:#f5e9c8}
.road{height:20px;background:repeating-linear-gradient(90deg,#ffd23f 0 34px,transparent 34px 68px) center/100% 4px no-repeat,#26262e;border-radius:0 0 20px 20px}
.alerts{display:flex;flex-wrap:wrap;gap:10px}
.alert{border-radius:999px;padding:9px 16px;font-weight:700;background:rgba(255,210,63,.14);border:1px solid rgba(255,210,63,.55)}
.alert.dark{background:rgba(239,68,68,.16);border-color:#ef4444}
textarea{width:100%;min-height:120px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#1a1505;color:#fffbe8;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 22px;font-weight:800;background:linear-gradient(90deg,#ffd23f,#ffb340);color:#33260a;cursor:pointer;margin-top:12px}
.note{color:#ddd09c;font-size:14px;line-height:1.55;margin-top:16px}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1085</strong></div>
<nav class="pill"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="stats">
<div class="stat"><small data-i18n="uptime"></small><b id="s-uptime">–</b></div>
<div class="stat"><small data-i18n="lamps"></small><b id="s-total">–</b></div>
<div class="stat"><small data-i18n="dark"></small><b id="s-dark">–</b></div>
<div class="stat"><small data-i18n="kwh"></small><b id="s-kwh">–</b></div></section>
<section class="card"><h2 data-i18n="schematic"></h2><div id="streets"></div></section>
<section class="card"><h2 data-i18n="alerts"></h2><div class="alerts" id="alerts"></div></section>
<section class="card"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="analyze"></button><p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p></div>
<script>
const I18N={
en:{title:"Public Lighting Monitor",subtitle:"A night watch for street lighting: which poles are lit, flickering or dark, how much the network consumes per night, and where to send the crew — private and offline.",uptime:"UPTIME",lamps:"LAMPS",dark:"DARK POLES",kwh:"KWH / NIGHT",schematic:"Street schematic",alerts:"Alerts for the maintenance crew",try:"Analyze your lamps",tryhint:"Paste JSON like the example (status on/off/flicker, watts, hours, lux) and analyze locally.",analyze:"Analyze",limits:"Honest limits: a local organizer of readings you supply; lux bands are illustrative. It does not replace the utility or municipal lighting department, official standards or field inspection.",on:"on",off:"dark",flicker:"flickering",dark_alert:"dark pole",flicker_alert:"flickering",dim:"too dim",overbright:"overbright",noalerts:"No alerts — every pole is lit within band.",permonth:"kWh/month",meanlux:"mean lux",ok:"Analysis updated.",err:"Invalid JSON or readings."},
pt:{title:"Monitor de Iluminação Pública",subtitle:"Vigia noturno da iluminação pública: quais postes estão acesos, piscando ou apagados, quanto a rede consome por noite e para onde mandar a equipe — privado e offline.",uptime:"DISPONIBILIDADE",lamps:"POSTES",dark:"POSTES APAGADOS",kwh:"KWH / NOITE",schematic:"Rua esquemática",alerts:"Alertas para a equipe de manutenção",try:"Analise seus postes",tryhint:"Cole JSON como o exemplo (status on/off/flicker, watts, horas, lux) e analise localmente.",analyze:"Analisar",limits:"Limites honestos: organizador local de leituras que você fornece; as faixas de lux são ilustrativas. Não substitui a concessionária nem o departamento municipal de iluminação, normas oficiais ou inspeção de campo.",on:"aceso",off:"apagado",flicker:"piscando",dark_alert:"poste apagado",flicker_alert:"piscando",dim:"fraco demais",overbright:"brilho excessivo",noalerts:"Sem alertas — todos os postes acesos dentro da faixa.",permonth:"kWh/mês",meanlux:"lux médio",ok:"Análise atualizada.",err:"JSON ou leituras inválidas."},
es:{title:"Monitor de Alumbrado Público",subtitle:"Vigía nocturno del alumbrado público: qué postes están encendidos, parpadeando o apagados, cuánto consume la red por noche y adónde enviar la cuadrilla — privado y sin conexión.",uptime:"DISPONIBILIDAD",lamps:"POSTES",dark:"POSTES APAGADOS",kwh:"KWH / NOCHE",schematic:"Calle esquemática",alerts:"Alertas para la cuadrilla de mantenimiento",try:"Analiza tus postes",tryhint:"Pega JSON como el ejemplo (estado on/off/flicker, vatios, horas, lux) y analiza localmente.",analyze:"Analizar",limits:"Límites honestos: organizador local de lecturas que aportas; las bandas de lux son ilustrativas. No sustituye a la empresa eléctrica ni al departamento municipal de alumbrado, las normas oficiales ni la inspección de campo.",on:"encendido",off:"apagado",flicker:"parpadeando",dark_alert:"poste apagado",flicker_alert:"parpadeando",dim:"demasiado tenue",overbright:"brillo excesivo",noalerts:"Sin alertas — todos los postes encendidos dentro de la banda.",permonth:"kWh/mes",meanlux:"lux medio",ok:"Análisis actualizado.",err:"JSON o lecturas no válidas."}};
let lang=localStorage.getItem("ara1085-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function render(){const t=I18N[lang];
 document.getElementById("s-uptime").textContent=data.uptime_pct.toFixed(0)+"%";
 document.getElementById("s-total").textContent=data.total;
 document.getElementById("s-dark").textContent=data.dark;
 document.getElementById("s-kwh").textContent=data.kwh_night.toFixed(1);
 document.getElementById("streets").innerHTML=data.streets.map(st=>{
  const lamps=data.lamps.filter(l=>l.street===st.street);
  return '<div class="street"><h3><span>'+st.street+'</span><span>'+st.uptime_pct.toFixed(0)+'% · '+st.kwh_night.toFixed(2)+' kWh · '+t.meanlux+' '+st.mean_lux.toFixed(0)+'</span></h3>'+
   '<div class="poles">'+lamps.map(l=>'<div class="pole '+l.status+'"><div class="bulb"></div><div class="mast"></div><div class="tag">'+l.id+'<br>'+t[l.status]+' · '+l.lux+' lux</div></div>').join("")+'</div><div class="road"></div></div>';}).join("");
 const kind={dark:"dark_alert",flicker:"flicker_alert",dim:"dim",overbright:"overbright"};
 document.getElementById("alerts").innerHTML=data.alerts.length
  ? data.alerts.map(a=>'<span class="alert '+(a.kind==="dark"?"dark":"")+'">'+a.id+' · '+a.street+' — '+t[kind[a.kind]]+'</span>').join("")
  : '<span class="alert">'+t.noalerts+'</span>';}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1085-lang",lang);apply();});
document.getElementById("run").onclick=async()=>{try{const r=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
 if(!r.ok)throw 0; data=await r.json(); render(); document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
document.getElementById("input").value=JSON.stringify({lamps:[{id:"C-01",street:"Av. Central",status:"on",watts:150,hours:11.5,lux:32},{id:"C-03",street:"Av. Central",status:"off",watts:150,hours:11.5,lux:0}]},null,2);
apply();
</script></body></html>
`;
