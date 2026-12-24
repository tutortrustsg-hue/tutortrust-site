const ICS=['apple','strawberry','cookie','orange'];
const near=(n,lo,hi)=>{const s=new Set([n]);while(s.size<3){const v=n+pick([-2,-1,1,2]);if(v>=lo&&v<=hi)s.add(v)}return [...s]};
return {id:'tutu-m1',title:"Number Island",voiceBase:'/images/learn/voice/p1m/',
 clips:['hello','count5','count8','line','recap','g_balloon','g_train','g_feed','g_bridge','p_yay','p_woohoo','p_gotit','p_high5','p_amazing','t_oops','t_almost','yum','bleh','level','hooray',...range(0,10).map(n=>'n_'+n)],
 slides:[
  {t:'hello',v:'hello',text:"Hi there! Today we count from <b>1</b> to <b>10</b>!"},
  {t:'count',v:'count5',n:5,icon:'apple',text:'Tap each apple to count it!',done:'<b>5</b> apples! The last number we say tells us <b>how many</b>.'},
  {t:'count',v:'count8',n:8,icon:'strawberry',text:'Now count the strawberries!',done:'<b>8</b> strawberries! Great counting!'},
  {t:'line',v:'line',from:1,to:10,text:'Help me hop! Tap the numbers in order, from 1 to 10.',done:'1, 2, 3 … <b>10</b>! You counted to 10!'},
  {t:'recap',v:'recap',text:'Super! You can count to 10!',items:[3,5,7,10],label:n=>icons(n,'apple')+`<b>${n}</b>`}],
 levels:[
  {id:'balloon',type:'balloon',name:'Count & Pop',icon:'apple',title:'Count & Pop',hint:'Count them, then pop the right number!',
   rounds:()=>shuffle(range(2,10)).slice(0,5).map(n=>({wide:1,show:icons(n,pick(ICS)),ans:n,opts:near(n,1,10)}))},
  {id:'train',type:'train',name:'Number Bus',icon:5,title:'Number Bus',hint:'Which number is missing?',
   rounds:()=>range(1,5).map(()=>{const s=1+Math.floor(Math.random()*7),seq=range(s,s+3),g=1+Math.floor(Math.random()*3),ans=seq[g];return {cars:seq.map((v,i)=>i===g?null:v),ans,opts:near(ans,0,10)}})},
  {id:'cat',type:'feed',name:'Feed the Kitten',icon:'cat',title:'Feed the Kitten',hint:'This kitten only eats numbers <b style="color:#ff6b5b">more than 5</b>!',good:[6,7,8,9,10],bad:[1,2,3,4,5],render:n=>numCard(n)},
  {id:'bridge',type:'bridge',name:'Bridge Builder',icon:'star',title:'Bridge Builder',hint:'Smallest number first, then bigger!',
   rounds:()=>range(1,4).map(()=>({seq:shuffle(range(1,10)).slice(0,3).sort((a,b)=>a-b)}))}],
 next:{href:'../addition/',label:'Chapter 2: adding'}};
