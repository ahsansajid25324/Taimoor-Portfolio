// mobile menu
const menu=document.getElementById('menu');
document.getElementById('burger').onclick=()=>menu.classList.toggle('open');
menu.querySelectorAll('a').forEach(a=>a.onclick=()=>menu.classList.remove('open'));
document.getElementById('yr').textContent=new Date().getFullYear();

// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,end=+el.dataset.count,suf=el.dataset.suffix||'';let n=0;
  const step=()=>{n+=Math.max(1,end/40);if(n>=end){el.textContent=end+suf}else{el.textContent=Math.floor(n)+suf;requestAnimationFrame(step)}};
  step();co.unobserve(el);
}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>co.observe(el));

// floating embers
const cv=document.getElementById('embers'),cx=cv.getContext('2d');
let W,H,ps=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}
addEventListener('resize',size);size();
const mk=()=>({x:Math.random()*W,y:H+Math.random()*40,r:Math.random()*1.8+.4,v:Math.random()*.7+.25,d:Math.random()*2*Math.PI,a:Math.random()*.6+.3});
for(let i=0;i<70;i++){const p=mk();p.y=Math.random()*H;ps.push(p)}
(function loop(){
  cx.clearRect(0,0,W,H);
  for(const p of ps){
    p.y-=p.v;p.d+=.02;p.x+=Math.sin(p.d)*.4;p.a-=.0007;
    if(p.y<-10||p.a<=0)Object.assign(p,mk());
    cx.beginPath();cx.fillStyle=`rgba(255,${130+Math.random()*60|0},40,${p.a})`;
    cx.shadowBlur=8;cx.shadowColor='#ff7a1a';cx.arc(p.x,p.y,p.r,0,7);cx.fill();
  }
  requestAnimationFrame(loop);
})();
