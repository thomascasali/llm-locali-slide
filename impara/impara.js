document.addEventListener('keydown',function(e){
if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
var t=(e.target.tagName||'').toLowerCase();if(t==='input'||t==='textarea'||t==='select')return;
var sel=null;
if(e.key==='ArrowRight')sel='a[rel~=next]';
else if(e.key==='ArrowLeft')sel='a[rel~=prev]';
else if(e.key==='1')sel='a[data-lv="1"]';
else if(e.key==='2')sel='a[data-lv="2"]';
else if(e.key==='m'||e.key==='M')sel='a[data-map]';
if(!sel)return;var a=document.querySelector(sel);
if(a&&a.getAttribute('href')){e.preventDefault();location.href=a.getAttribute('href');}
});