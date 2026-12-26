const ICS=['apple','star','cookie'];
const near=(n,lo,hi)=>{const s=new Set([n]);while(s.size<3){const v=n+pick([-2,-1,1,2]);if(v>=lo&&v<=hi)s.add(v)}return [...s]};
const pair=()=>{const t=2+Math.floor(Math.random()*9),a=1+Math.floor(Math.random()*(t-1));return [a,t-a]};
return {id:'tutu-m2',title:"Adding Island",voiceBase:'/images/learn/voice/p1m/',
 clips:['hello','join1','join2','hop','recap','g_balloon','g_train','g_feed','g_bridge','p_yay','p_woohoo','p_gotit','p_high5','p_amazing','t_oops','t_almost','yum','bleh','level','hooray',...range(0,10).map(n=>'n_'+n)],
 slides:[
  {t:'hello',v:'hello',text:"Hi there! Today we learn to <b>add</b>. Adding means putting things together!"},
  {t:'join',v:'join1',a:3,b:2,icon:'apple',text:'3 apples and 2 apples. Tap the button to put them together!'},
  {t:'join',v:'join2',a:4,b:3,icon:'star',text:'4 stars and 3 stars. How many altogether?'},
  {t:'hop',v:'hop',start:6,add:2,text:'Count on! Start at <b>6</b> and hop <b>2</b> more.'},
  {t:'recap',v:'recap',text:'Super! All of these make <b>5</b>!',items:['1 + 4','2 + 3','3 + 2','4 + 1'],label:s=>`<b>${s} = 5</b>`}],
 levels:[
  {id:'balloon',type:'balloon',name:'Add & Pop',icon:'apple',title:'Add & Pop',hint:'Add them up, then pop the answer!',
   rounds:()=>range(1,5).map(()=>{const [a,b]=pair(),ic=pick(ICS);return {wide:1,show:`<div class="addrow">${icons(a,ic)}<b>+</b>${icons(b,ic)}</div><div class="eqsmall">${a} + ${b} = ?</div>`,ans:a+b,opts:near(a+b,2,10)}})},
  {id:'train',type:'train',name:'Number Bus',icon:7,title:'Number Bus',hint:'Which number is missing?',
   rounds:()=>range(1,5).map(()=>{const [a,b]=pair();return {cars:[a,'+',null,'=',a+b],ans:b,opts:near(b,0,9)}})},
  {id:'cat',type:'feed',name:'Feed the Kitten',icon:'cat',title:'Feed the Kitten',hint:'This kitten only eats sums that make <b style="color:#ff6b5b">6</b>!',
   good:['1 + 5','2 + 4','3 + 3','4 + 2','5 + 1','6 + 0'],bad:['2 + 3','4 + 3','1 + 4','5 + 2','3 + 4','2 + 2'],render:s=>`<div class="num">${s}</div>`},
  {id:'bridge',type:'bridge',name:'Bridge Builder',icon:'star',title:'Bridge Builder',hint:'Smallest answer first!',
   rounds:()=>range(1,4).map(()=>{const ts=shuffle(range(2,10)).slice(0,3).sort((a,b)=>a-b);return {seq:ts.map(t=>{const a=1+Math.floor(Math.random()*(t-1));return `${a}+${t-a}`})}})}],
 next:{href:'../subtraction/',label:'Chapter 3: subtraction'}};
