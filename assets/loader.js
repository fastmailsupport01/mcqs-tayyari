
(function(){if(window.__ttLoader)return;window.__ttLoader=1;
var s=document.createElement('style');
s.textContent='#tt-loader{position:fixed;inset:0;background:#fff;z-index:99999;display:flex;align-items:center;justify-content:center;transition:opacity .35s}'
+'#tt-loader .spin{width:52px;height:52px;border-radius:50%;border:6px solid #dbeafe;border-top-color:#1e63e9;animation:ttSpin .8s linear infinite}'
+'@keyframes ttSpin{to{transform:rotate(360deg)}}#tt-loader.done{opacity:0;pointer-events:none}';
document.head.appendChild(s);
var d=document.createElement('div');d.id='tt-loader';d.setAttribute('aria-label','Loading');
d.innerHTML='<div class="spin"></div>';
function show(){if(document.body&&!document.getElementById('tt-loader'))document.body.appendChild(d)}
if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
function hide(){setTimeout(function(){d.classList.add('done');setTimeout(function(){d.remove()},400)},250)}
if(document.readyState==='complete')hide();else window.addEventListener('load',hide);
setTimeout(hide,3000);})();
