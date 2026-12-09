(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce)return;
/* Effect 1: pinned hero scenes */
var st=document.querySelector('.wch-stage'),track=document.querySelector('.wch-track');
if(st&&track){
  var slides=[].slice.call(st.querySelectorAll('.wch-slide')),n=slides.length,meter=st.querySelector('.wch-meter i'),cur=-1,tick=false,loaded=false;
  function load(){if(loaded)return;loaded=true;[].forEach.call(st.querySelectorAll('.wch-bg'),function(b){b.style.backgroundImage="url('"+b.getAttribute('data-bg')+"')"})}
  function upd(){
    tick=false;var r=track.getBoundingClientRect(),total=track.offsetHeight-window.innerHeight;
    var p=total>0?Math.min(1,Math.max(0,-r.top/total)):0,i=Math.min(n-1,Math.floor(p*n));
    if(meter)meter.style.transform='scaleX('+p.toFixed(3)+')';
    if(p>0)load();
    if(i===cur)return;cur=i;st.setAttribute('data-scene',i);
    slides.forEach(function(s,k){s.classList.toggle('is-on',k===i)});
  }
  function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
  if('requestIdleCallback' in window)requestIdleCallback(load,{timeout:4000});else setTimeout(load,3000);
  upd();
}
/* Effect 4: touchable property images */
var raf=0,pend=null;
function fig(t){return t&&t.closest?t.closest('.prop-card .fx-img'):null}
function ensure(f){var g=f.querySelector('.fx-glow');if(!g){g=document.createElement('span');g.className='fx-glow';f.appendChild(g)}return g}
function apply(){
  raf=0;if(!pend)return;var d=pend;pend=null;
  var r=d.f.getBoundingClientRect(),x=d.x-r.left,y=d.y-r.top;
  d.f.style.transform='perspective(800px) rotateY('+(((x/r.width)-.5)*7).toFixed(2)+'deg) rotateX('+((.5-(y/r.height))*7).toFixed(2)+'deg) scale(1.02)';
  ensure(d.f).style.transform='translate3d('+x.toFixed(0)+'px,'+y.toFixed(0)+'px,0)';
}
document.addEventListener('pointermove',function(e){
  if(e.pointerType!=='mouse')return;var f=fig(e.target);if(!f)return;
  f.classList.add('fx-hot','fx-live');pend={f:f,x:e.clientX,y:e.clientY};if(!raf)raf=requestAnimationFrame(apply);
},{passive:true});
document.addEventListener('pointerout',function(e){
  if(e.pointerType!=='mouse')return;var f=fig(e.target);if(!f)return;
  if(e.relatedTarget&&f.contains(e.relatedTarget))return;
  f.classList.remove('fx-hot','fx-live');f.style.transform='';
},{passive:true});
document.addEventListener('pointerdown',function(e){
  var f=fig(e.target);if(!f)return;var r=f.getBoundingClientRect();
  var s=document.createElement('span');s.className='fx-ripple';
  s.style.setProperty('--x',(e.clientX-r.left).toFixed(0)+'px');s.style.setProperty('--y',(e.clientY-r.top).toFixed(0)+'px');
  f.appendChild(s);s.addEventListener('animationend',function(){s.remove()});
},{passive:true});
})();
