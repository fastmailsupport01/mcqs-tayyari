
(function(){if(window.__ttLoader)return;window.__ttLoader=1;
var s=document.createElement('style');
s.textContent='#tt-loader{position:fixed;inset:0;background:#fff;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;transition:opacity .45s}'
+'#tt-loader .name{font:700 36px Georgia,serif;color:#111;letter-spacing:1px}'
+'#tt-loader .sub{font:13px Arial;letter-spacing:3px;text-transform:uppercase;color:#555}'
+'#tt-loader .bar{width:220px;max-width:65vw;height:5px;background:#e7e7e7;border-radius:99px;overflow:hidden}'
+'#tt-loader .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#1e63e9,#f97316,#22c55e);border-radius:99px;animation:ttLoad 1.1s ease forwards}'
+'@keyframes ttLoad{0%{width:0}55%{width:72%}100%{width:100%}}#tt-loader.done{opacity:0;pointer-events:none}';
document.head.appendChild(s);
var d=document.createElement('div');d.id='tt-loader';
d.innerHTML='<div class="name">MCQS Tayyari</div><div class="sub">My Computer Quick Services</div><div class="bar"><i></i></div>';
function show(){if(document.body&&!document.getElementById('tt-loader'))document.body.appendChild(d)}
if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
function hide(){setTimeout(function(){d.classList.add('done');setTimeout(function(){d.remove()},500)},650)}
if(document.readyState==='complete')hide();else window.addEventListener('load',hide);
setTimeout(hide,2200);})();
