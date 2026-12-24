P.c10=coin(10);P.c20=coin(20);P.c50=coin(50);P.c100=coin(100);
const sums=()=>{const pool=[10,10,20,20,50,5];const k=2+Math.floor(Math.random()*2),c=shuffle(pool).slice(0,k).sort((a,b)=>b-a);return c};
const nearM=v=>{const s=new Set([v]);while(s.size<3){const x=v+pick([-20,-10,10,20,5,-5]);if(x>0&&x<=120)s.add(x)}return [...s].map(money)};
return {id:'tutu-m7',title:"Money Island",voiceBase:'/images/learn/voice/p1m/',
 clips:['hello','coins','count10','pay1','pay2','recap','g_balloon','g_train','g_feed','g_bridge',...range(1,10).map(n=>'n_'+n*10)],
 slides:[
  {t:'hello',v:'hello',text:"Hi there! Today we learn about <b>coins</b> and <b>notes</b>. Let's go shopping!"},
  {t:'reveal',v:'coins',text:'Tap each coin and note to see how much it is worth.',items:[[5,'5 cents'],[10,'10 cents'],[20,'20 cents'],[50,'50 cents'],[100,'1 dollar'],[200,'2 dollars']].map(([v,b])=>({pic:coin(v),back:b}))},
  {t:'count',v:'count10',n:5,icon:'c10',step:10,text:'Count the 10-cent coins in tens: 10, 20, 30 …',done:'Five 10-cent coins make <b>50¢</b>!'},
  {t:'pay',v:'pay1',item:'apple',price:30,coins:[10,20,50],text:'An apple costs <b>30¢</b>. Tap the coins to pay exactly 30¢.',done:'You paid <b>30¢</b>. Here is your apple!'},
  {t:'pay',v:'pay2',item:'cupcake',price:70,coins:[10,20,50],text:'A cupcake costs <b>70¢</b>. Can you pay exactly 70¢?',done:'<b>50¢ + 20¢ = 70¢</b>. Yum!'},
  {t:'recap',v:'recap',text:'Super! 100 cents make 1 dollar.',items:[10,20,50,100],label:v=>`<span class="rcoin">${coin(v)}</span><b>${money(v)}</b>`}],
 levels:[
  {id:'balloon',type:'balloon',name:'Count & Pop',icon:'c20',title:'Count & Pop',hint:'How much money is this? Pop it!',
   rounds:()=>range(1,5).map(()=>{const c=sums(),v=c.reduce((a,b)=>a+b,0);return {wide:1,show:coins(c),ans:money(v),opts:nearM(v)}})},
  {id:'train',type:'train',name:'Money Bus',icon:'c10',title:'Money Bus',hint:'Count on in tens. Which amount is missing?',
   rounds:()=>range(1,5).map(()=>{const s=1+Math.floor(Math.random()*6),seq=range(s,s+3).map(x=>x*10),g=1+Math.floor(Math.random()*3);return {cars:seq.map((v,i)=>i===g?null:money(v)),ans:money(seq[g]),opts:shuffle([seq[g],seq[g]+10,seq[g]-10>0?seq[g]-10:seq[g]+20]).map(money)}})},
  {id:'cat',type:'feed',name:'Feed the Kitten',icon:'cat',title:'Fill the Piggy Bank',hint:'This kitten only saves coins worth <b style="color:#ff6a3d">more than 10¢</b>!',good:[20,50,100],bad:[5,10],render:v=>`<div class="num">${coin(v)}</div>`},
  {id:'bridge',type:'bridge',name:'Bridge Builder',icon:'c50',title:'Bridge Builder',hint:'Smallest coin value first, then bigger!',show:v=>coin(v),
   rounds:()=>range(1,4).map(()=>({seq:shuffle([5,10,20,50,100]).slice(0,3).sort((a,b)=>a-b)}))}],
 next:{href:'../time/',label:'Chapter 8: time'}};
