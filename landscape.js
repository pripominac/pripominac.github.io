// Layered landscape drawn locally, at the viewport's pixel density.
function paint(){
 const c=document.querySelector('canvas'), ctx=c.getContext('2d'), w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2)
 c.width=w*d;c.height=h*d;ctx.scale(d,d)
 let seed=127
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 function path(color,...p){ctx.fillStyle=color;ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.fill()}
 const horizon=h*.72, sun=w*.42
 const sky=ctx.createRadialGradient(sun,horizon,0,sun,horizon,w*.52)
 sky.addColorStop(0,'#fff5c3');sky.addColorStop(.4,'#fffcee90');sky.addColorStop(1,'#ffffff00')
 ctx.fillStyle=sky;ctx.fillRect(0,0,w,h)
 function disc(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
 disc(sun,horizon-42,48,'#ffce64')
 for(let j=0;j<3;j++)disc(sun,horizon-42,55+j*16,'#ffeeb82b')
 function pine(x,y,s,color){
  path(color,x-s*.018,y,x,y-s,x+s*.024,y)
  for(let i=0;i<10;i++){let b=(i+1)*s*.018,t=y-s+i*s*.077
   path(color,x,t,x+b,t+s*.2,x+b*.55,t+s*.18,x+b*.83,t+s*.214,x,t+s*.17,x-b,t+s*.21,x-b*.68,t+s*.176,x-b*.91,t+s*.19)}
 }
 function ridge(col,base,amp,phase,trees){
  const pts=[0,h];let y=0,noise=0
  for(let x=0;x<w+3;x+=2){
    let u=x/w;noise=noise*.91+(rnd()-.5)*amp*.046
    y=h*base+amp*(Math.sin(u*6+phase)*.55+Math.sin(u*15+phase)*.24+Math.sin(u*34+phase)*.095+Math.sin(u*89)*.033)+noise
    pts.push(x,y)
    if(trees)pine(x,y+3,trees*(.2+.8*rnd()),col)
  }path(col,...pts,w,h)
 }
 ridge('#b5d8d5',.565,64,-1.2,0)
 ridge('#88bfbe',.67,82,-1,0)
 ridge('#599ea7',.743,86,-.75,16)
 ridge('#347e8d',.815,86,-.15,32)
 const lake=ctx.createLinearGradient(0,h*.8,0,h)
 lake.addColorStop(0,'#bde3dc');lake.addColorStop(1,'#5daabb')
 ctx.fillStyle=lake;ctx.fillRect(0,h*.815,w,h)
 for(let i=0;i<550;i++){
   let x=rnd()*w,y=h*(.815+.185*rnd())
   ctx.fillStyle=Math.abs(x-sun)<rnd()*125?'#fff4c596':'#f8fffb48'
   ctx.fillRect(x,y,3+rnd()*50,rnd()*2)
 }
 for(let side of [0,1]){
  ctx.save();if(side){ctx.translate(w,0);ctx.scale(-1,1)}
  for(let j=0;j<2;j++){
    const len=w*(side?.5:.355)*(1-j*.25),col=j?'#123e51':'#216574', pts=[0,h]
    for(let x=0;x<=len;x+=2){
      let t=x/len,y=h*(.75+j*.13+.215*t)+12*Math.sin(t*7+j)
      pts.push(x,y)
      pine(x,y+4,(1-t)*(.25+rnd())*(j?145:83)+5,col)
    }
    path(col,...pts,len,h)
    for(let k=0;k<8;k++){let x=rnd()*len*.46;pine(x,h*(.81+j*.13),70+rnd()*120,col)}
  }
  ctx.restore()
 }
 ctx.strokeStyle='#284e5d';ctx.lineWidth=1.8
 for(const [x,y,s] of [[.422,.24,10],[.449,.21,7],[.46,.267,5],[.355,.59,6],[.37,.565,4]]){
   ctx.beginPath();ctx.moveTo(w*x-s,h*y-s*.4);ctx.quadraticCurveTo(w*x-s*.32,h*y-s*.38,w*x,h*y);ctx.quadraticCurveTo(w*x+s*.35,h*y-s*.63,w*x+s,h*y-s*.72);ctx.stroke()
 }
}
new ResizeObserver(paint).observe(document.querySelector('canvas'));paint()
