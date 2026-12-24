P.clk=clock(3);
const TO=(h,m)=>h*100+m,UN=v=>[Math.floor(v/100),v%100];
return {id:'tutu-m8',title:"Clock Island",voiceBase:'/images/learn/voice/p1m/',
 clips:['hello','clocks','set1','set2','recap','g_balloon','g_train','g_feed','g_bridge'],
 slides:[
  {t:'hello',v:'hello',text:"Hi there! Today we tell the time: <b>o'clock</b> and <b>half past</b>!"},
  {t:'reveal',v:'clocks',text:'Tap each clock to read the time. The <b>short hand</b> shows the hour.',items:[[7,0],[3,0],[3,30],[8,30]].map(([h,m])=>({pic:clock(h,m),back:tname(h,m)}))},
  {t:'setclock',v:'set1',h:4,start:1,text:"Can you show <b>4 o'clock</b>? Turn the hour hand!",done:"<b>4 o'clock!</b> The long hand points to 12."},
  {t:'setclock',v:'set2',h:6,m:30,start:2,text:'Now show <b>half past 6</b>. Turn both hands!',done:'<b>Half past 6!</b> The long hand points to 6.'},
  {t:'recap',v:'recap',text:"Super! At o'clock the long hand points to 12. At half past, it points to 6.",items:[TO(7,0),TO(12,0),TO(3,30),TO(9,30)],label:v=>`<span class="rclk">${clock(...UN(v))}</span><b>${tname(...UN(v))}</b>`}],
 levels:[
  {id:'balloon',type:'balloon',name:'Time & Pop',icon:'clk',title:'Time & Pop',hint:'What time is it? Pop it!',
   rounds:()=>shuffle(range(1,12)).slice(0,5).map(h=>{const m=pick([0,30]),o=h%12+1;return {show:clock(h,m),ans:tname(h,m),opts:[tname(h,m),tname(h,m?0:30),tname(o,m)]}})},
  {id:'train',type:'train',name:'Clock Bus',icon:'clk',title:'Clock Bus',hint:'Each clock is 1 hour later. Which clock is missing?',showCars:1,show:h=>clock(h),
   rounds:()=>range(1,5).map(()=>{const s=1+Math.floor(Math.random()*8),seq=range(s,s+3),g=1+Math.floor(Math.random()*3);return {cars:seq.map((v,i)=>i===g?null:v),ans:seq[g],opts:shuffle([seq[g],seq[g]%12+1,seq[g]>1?seq[g]-1:12]).filter((x,i,a)=>a.indexOf(x)===i)}})},
  {id:'cat',type:'feed',name:'Feed the Kitten',icon:'cat',title:'Feed the Kitten',hint:'This kitten only eats <b style="color:#ff6a3d">half past</b> clocks!',good:[130,430,730,1030,630],bad:[100,400,700,1000,600],render:v=>`<div class="num">${clock(...UN(v))}</div>`},
  {id:'bridge',type:'bridge',name:'Bridge Builder',icon:'clk',title:'Bridge Builder',hint:'Earliest time first, then later!',show:h=>clock(h),
   rounds:()=>range(1,4).map(()=>({seq:shuffle(range(1,11)).slice(0,3).sort((a,b)=>a-b)}))}],
 next:{href:'../numbers-to-100/',label:'Chapter 9: numbers to 100'}};
