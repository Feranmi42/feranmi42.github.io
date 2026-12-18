// Edit the semester labels and course lists here.
const plan = {
 'Spring 2027':'Foundations of Computer Science II · Intensive Programming in Linux · Linear Algebra · Introduction to Data Science · Professional Development (timing flexible)',
 'Summers 2027–28':'Internship or summer research, with CS electives as an alternative.',
 'Fall 2027':'Computer Systems · Computer Networks · Natural science elective · Advanced Database Systems (tentative)',
 'Spring 2028':'Software Engineering Design · Advanced Algorithms · Machine Learning · Cybersecurity'
}
for(const [name,subjects] of Object.entries(plan)){
 const tab=document.createElement('button')
 tab.textContent=name
 tab.onclick=()=>{
  document.querySelectorAll('#terms button').forEach(b=>{
   b.classList.toggle('active',b===tab)
   b.setAttribute('aria-pressed',b===tab)
  })
  document.querySelector('#courses').textContent=subjects
 }
 document.querySelector('#terms').append(tab)
}
document.querySelector('#terms button').click()
const links=[...document.querySelectorAll('nav div a[href^="#"]')]
function highlight(){
 const current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<160).pop()
 links.forEach(a=>a.classList.toggle('active',a===current))
}
onscroll=highlight
highlight()

// Construct a trefoil tube from rings perpendicular to the curve.
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const {sin,cos,PI}=Math, points=[]
const curve=t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)]
for(let i=0;i<500;i++){
 const t=i*2*PI/500,p=curve(t),v=curve(t+.001).map((x,j)=>x-p[j])
 const [a,b,c]=v.map(x=>x/Math.hypot(...v)),r=Math.hypot(a,b)
 for(let j=0;j<64;j++){
  const u=j*PI/32,m=.71*cos(u),n=.71*sin(u)
  points.push([p[0]+(m*b+n*a*c)/r,p[1]+(-m*a+n*b*c)/r,p[2]-n*r,(sin(t+u*.1)+1)*.5,j%4===0])
 }
}
let pitch=.48,yaw=-.38,spin=.36,drag=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
const pause=document.querySelector('figcaption button')
function label(){
 pause.textContent=playing?'Ⅱ':'▶'
 pause.setAttribute('aria-label',playing?'Pause animation':'Play animation')
}
pause.onclick=()=>{playing=!playing;label()}
label()
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=true}
canvas.onlostpointercapture=()=>drag=false
canvas.onpointermove=e=>{if(drag){yaw+=e.movementX*.012;pitch+=e.movementY*.012;draw()}}
canvas.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 yaw+=(e.key==='ArrowRight')*.16-(e.key==='ArrowLeft')*.16
 pitch+=(e.key==='ArrowDown')*.16-(e.key==='ArrowUp')*.16
 draw()
}
const palette=Array.from({length:32},(_,i)=>Array.from({length:32},(_,j)=>'hsla('+(163+i*1.8)+',100%,'+(50+j*.92)+'%,'+(.09+j*.027)+')'))
function draw(){
 const w=canvas.width
 ctx.clearRect(0,0,w,w)
 const A=cos(yaw),B=sin(yaw),C=cos(pitch),D=sin(pitch),E=cos(spin),F=sin(spin)
 for(const [x,y,z,h,bold] of points){
  const X=x*A+z*B,Z=z*A-x*B,Y=y*C-Z*D,d=Z*C+y*D
  const scale=w/(8.2-d*.28),s=scale*(bold?.025:.014)*(1+d*.105)
  ctx.fillStyle=palette[Math.floor(31*h)][Math.max(0,Math.min(31,Math.floor(16+d*6)))]
  ctx.fillRect(w*.5+(X*E-Y*F)*scale,w*.49+(Y*E+X*F)*scale,s,s)
 }
}
new ResizeObserver(()=>{canvas.width=canvas.height=Math.min(1400,canvas.clientWidth*2);draw()}).observe(canvas)
let last=0
function animate(now){
 if(now-last>32){
  if(playing&&!drag&&canvas.getBoundingClientRect().bottom>0){
   spin+=Math.min(now-last,60)*.00016
   draw()
  }
  last=now
 }
 requestAnimationFrame(animate)
}
requestAnimationFrame(animate)
