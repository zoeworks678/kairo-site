{
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
/* striated light wave */
const cv=document.getElementById('wave'),cx=cv.getContext('2d');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W=0,H=0,cols=[],last=0;
const stops=[[0,[246,196,110]],[.45,[238,112,86]],[.75,[232,86,104]],[1,[214,64,122]]];
const col=p=>{for(let i=1;i<stops.length;i++){if(p<=stops[i][0]){const [a,ca]=stops[i-1],[b,cb]=stops[i],f=(p-a)/(b-a);return ca.map((v,j)=>Math.round(v+(cb[j]-v)*f))}}return stops[3][1]};
const size=()=>{const r=cv.getBoundingClientRect(),dp=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*dp;cv.height=H*dp;cx.setTransform(dp,0,0,dp,0,0);
  const gap=2.5;cols=[];for(let x=0;x<W;x+=gap)cols.push({x,j:Math.random(),w:1.2+Math.random()*1.6})};
const frame=t=>{
  t/=1000;cx.clearRect(0,0,W,H);
  const dk=dark();
  for(const c of cols){
    const u=c.x/W;
    const env=Math.max(0,Math.min(1,(u-.22)/.22));
    if(env<=0)continue;
    const cy=H*(.5+.16*Math.sin(u*5.2+t*.35)+.07*Math.sin(u*13-t*.6));
    const amp=H*(.3+.16*Math.sin(u*3.1-t*.25)+.08*Math.sin(u*21+t*.5+c.j*2));
    const top=Math.max(0,cy-amp*(1.1+c.j*.6)),bot=Math.min(H,cy+amp*(1.3+c.j*.5));
    const [r,g,b]=col(Math.min(1,Math.max(0,(u-.3)/.7*.85+.15*Math.sin(t*.2+u*4))));
    const a=env*(.6+.4*c.j)*(dk?.85:1);
    const gr=cx.createLinearGradient(0,top,0,bot);
    gr.addColorStop(0,`rgba(${r},${g},${b},0)`);
    gr.addColorStop(.45,`rgba(${r},${g},${b},${a})`);
    gr.addColorStop(.7,`rgba(${Math.min(255,r+10)},${g},${b+20},${a*.9})`);
    gr.addColorStop(1,`rgba(${r},${g},${b},0)`);
    cx.fillStyle=gr;cx.fillRect(c.x,top,c.w,bot-top);
  }
};
const loop=t=>{if(t-last>33){frame(t);last=t}requestAnimationFrame(loop)};
const ro=new ResizeObserver(()=>{size();frame(performance.now())});ro.observe(cv);
if(!still)requestAnimationFrame(loop);

}
