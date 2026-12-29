const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],goc=document.documentElement,yen=matchMedia('(prefers-reduced-motion: reduce)').matches,kep=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
goc.classList.add('js');
// Hiện dần khi cuộn tới
const hien=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vao');hien.unobserve(e.target)}}),{rootMargin:'0px 0px -8%'});$$('.hien').forEach(e=>hien.observe(e));
// Vòng vẽ: chỉ chạy khi phần tử đang trên màn hình; người tắt hiệu ứng chỉ thấy hình tĩnh
function vong(el,ve){let on=false,id=0,truoc=0,t=6;const b=n=>{const d=Math.min(.05,(n-truoc)/1000);truoc=n;t+=d;ve(t,d);id=on?requestAnimationFrame(b):0};
new IntersectionObserver(es=>{on=es[es.length-1].isIntersecting;if(yen){if(on)ve(6,0)}else if(on&&!id){truoc=performance.now();id=requestAnimationFrame(b)}}).observe(el);
if(yen){addEventListener('scroll',()=>on&&ve(6,0),{passive:true});addEventListener('resize',()=>on&&ve(6,0))}}
// WebGL gọn: trả về null nếu máy không hỗ trợ
function taoGL(cv,vs,fs,tuy){const g=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,...tuy});if(!g)return null;const p=g.createProgram();
for(const[k,s]of[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const h=g.createShader(k);g.shaderSource(h,'#version 300 es\nprecision highp float;\n'+s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(h));return null}g.attachShader(p,h)}
g.linkProgram(p);g.useProgram(p);const o={};return{g,p,u:(n,...v)=>{o[n]??=g.getUniformLocation(p,n);v.length===1&&v[0].length?g[`uniform${v[0].length}fv`](o[n],v[0]):g[`uniform${v.length}f`](o[n],...v)},
co(max=1.5){const r=Math.min(devicePixelRatio,max),w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.viewport(0,0,w,h);return[w,h]}}}
const VS_PHANG='void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}';
// Chuột đi mượt, có quán tính
const chuot={x:.5,y:.5,dx:.5,dy:.5,co:false};addEventListener('pointermove',e=>{if(yen||(!chuot.co&&!e.movementX&&!e.movementY))return;chuot.dx=e.clientX/innerWidth;chuot.dy=e.clientY/innerHeight;if(!chuot.co){chuot.x=chuot.dx;chuot.y=chuot.dy}chuot.co=true},{passive:true});
const duoi=(d,k=4)=>{const a=1-Math.exp(-k*d);chuot.x+=(chuot.dx-chuot.x)*a;chuot.y+=(chuot.dy-chuot.y)*a};
// Vị trí cuộn giữa các phần: 0 là phần đầu, 1.5 là đang ở giữa phần thứ hai và thứ ba
const chang=ks=>{const g=scrollY+innerHeight*.5,T=ks.map(e=>{const b=e.getBoundingClientRect();return b.top+scrollY+b.height/2});T[0]=Math.min(T[0],innerHeight*.5);let i=0;while(i<T.length-2&&g>T[i+1])i++;return i+kep((g-T[i])/(T[i+1]-T[i]))};
const em=x=>x*x*(3-2*x),tron=(a,b,x)=>a+(b-a)*x;
// Vực giấy: các lớp giấy khoét lỗ, tuôn ra từ tâm không dứt. Cuộn thì lao sâu hơn
const goc_so=+document.body.dataset.so||0;
$$('.vuc canvas').forEach((cv,so)=>{const k=taoGL(cv,VS_PHANG,`uniform vec2 r,m;uniform float t,ph,doi;out vec4 o;const float N=9.;
vec3 mau(float i){i=mod(i+doi*2.,5.);return i<1.?vec3(.957,.376,.353):i<2.?vec3(1.,.812,.337):i<3.?vec3(.098,.655,.561):i<4.?vec3(.122,.471,.706):vec3(1.,.851,.839);}
float lo(vec2 p,float k,float id){float a=atan(p.y,p.x)+id*1.7+t*.05*(mod(id,2.)*2.-1.);float R=.7*pow(1.17,N-1.-k);R*=1.+.05*sin(a*5.)+.035*sin(a*3.+id*2.+t*.4)+.022*sin(a*9.-id);return length(p)-R;}
float hat(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.55);}
void main(){vec2 p=(gl_FragCoord.xy*2.-r)/r.y;float asp=r.x/r.y;p.x/=clamp(asp*.74,.52,1.5);float f=fract(ph),n=floor(ph);vec3 day=vec3(.09,.149,.302),c=day;float g=(hat(floor(gl_FragCoord.xy))-.5)*.035;
for(float j=N-1.;j>=0.;j--){float k=j-f,id=j+n;vec2 q=p-m*(N-k)*.018*-1.-m*.1;float d=lo(q,k,id),x=fwidth(d),v=smoothstep(N-1.,N-2.4,k);
float b=lo(q+vec2(-.018,.045),k,id);float bong=1.-(.5*exp(min(-b*-1.,0.)*13.)+.16*exp(min(b,0.)*42.))*v*step(b,.2);c*=mix(1.,bong,1.);
vec3 g1=mau(id);g1=mix(day,g1,v);float vien=smoothstep(.014,.0,d)*.22*v;c=mix(c,g1*(1.+g)+vien,smoothstep(-x*.7,x*.7,d));}
o=vec4(c+g*.4,1);}`);if(!k){cv.parentNode.style.background='#17264d url(/vuc.jpg) center/100% 100%';cv.remove();return}
let mx=0,my=0,ph=(so+goc_so)*3,cu=scrollY,v=0;vong(cv,(t,d)=>{duoi(d,3);const s=scrollY;v+=((s-cu)*.012-v)*(1-Math.exp(-6*d));cu=s;ph+=d*.24+v*(yen?0:.5);ph=Math.max(0,ph);const[w,h]=k.co(1.5);mx=chuot.co?chuot.x*2-1:Math.sin(t*.4)*.5;my=chuot.co?1-chuot.y*2:Math.cos(t*.5)*.5;k.u('r',w,h);k.u('t',t);k.u('ph',ph);k.u('doi',so+goc_so);k.u('m',mx,my);k.g.drawArrays(k.g.TRIANGLES,0,3)})})

// Thẻ tác vụ ở bài 3
{const b=$$('[role=tab]'),p=$$('[role=tabpanel]');const chon=i=>{b.forEach((x,j)=>{x.setAttribute('aria-selected',j===i);x.tabIndex=j===i?0:-1});p.forEach((x,j)=>x.hidden=j!==i)};
if(b.length){chon(0);b.forEach((x,i)=>{x.onclick=()=>chon(i);x.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+b.length)%b.length;chon(n);b[n].focus()}}})}}
// Lọc nguồn ở bài 2
{const b=$$('.loc button');b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));$$('[data-n]').forEach(r=>r.hidden=x.dataset.l&&r.dataset.n!==x.dataset.l)})}
