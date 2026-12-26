const near=(n,lo,hi)=>{const s=new Set([n]);while(s.size<3){const v=n+pick([-2,-1,1,2]);if(v>=lo&&v<=hi)s.add(v)}return [...s]};
const pr=()=>{const a=2+Math.floor(Math.random()*9),b=1+Math.floor(Math.random()*(a-1));return [a,b]};
const crossed=(a,b,ic)=>'<div class="icons">'+range(1,a).map(i=>'<span style="'+(i>a-b?'opacity:.25':'')+'">'+P[ic]+'</span>').join('')+'</div>';
return {id:'tutu-m3',title:"Take-Away Island",voiceBase:'/images/learn/voice/p1m/',
 clips:['hello','take1','take2','hop','recap','p_yay','p_woohoo','p_gotit','p_high5','p_amazing','t_oops','t_almost','yum','bleh','level','hooray','g_balloon','g_train','g_feed','g_bridge',...range(0,10).map(n=>'n_'+n)],
 slides:[
  {t:'hello',v:'hello',text:"Hi there! Today we learn to <b>subtract</b>. Subtract means <b>take away</b>!"},
  {t:'take',v:'take1',a:5,b:2,icon:'apple',text:'There are 5 apples. Tap 2 apples to take them away!'},
  {t:'take',v:'take2',a:7,b:3,icon:'cupcake',text:'There are 7 cupcakes. Take away 3!'},
  {t:'hop',v:'hop',start:8,add:-3,text:'Count back! Start at <b>8</b> and hop back <b>3</b>.'},
  {t:'recap',v:'recap',text:'Super! You can take away!',items:['5 − 2','7 − 3','8 − 3','10 − 4'],label:s=>{const [a,b]=s.split(' − ').map(Number);return '<b>'+s+' = '+(a-b)+'</b>'}}],
 levels:[
  {id:'balloon',type:'balloon',name:'Take-Away Pop',icon:'apple',title:'Take-Away Pop',hint:'How many are left? Pop it!',
   rounds:()=>range(1,5).map(()=>{const [a,b]=pr();return {wide:1,show:crossed(a,b,pick(['apple','cookie','cupcake']))+'<div class="eqsmall">'+a+' − '+b+' = ?</div>',ans:a-b,opts:near(a-b,0,9)}})},
  {id:'train',type:'train',name:'Number Bus',icon:4,title:'Number Bus',hint:'Which number is missing?',
   rounds:()=>range(1,5).map(()=>{const [a,b]=pr();return {cars:[a,'−',b,'=',null],ans:a-b,opts:near(a-b,0,9)}})},
  {id:'cat',type:'feed',name:'Feed the Kitten',icon:'cat',title:'Feed the Kitten',hint:'This kitten only eats sums that make <b style="color:#ff6b5b">3</b>!',
   good:['5 − 2','4 − 1','6 − 3','7 − 4','9 − 6','3 − 0'],bad:['5 − 1','6 − 2','8 − 3','4 − 2','7 − 2','9 − 3'],render:s=>'<div class="num">'+s+'</div>'},
  {id:'bridge',type:'bridge',name:'Bridge Builder',icon:'star',title:'Bridge Builder',hint:'Smallest answer first!',
   rounds:()=>range(1,4).map(()=>{const ts=shuffle(range(0,8)).slice(0,3).sort((a,b)=>a-b);return {seq:ts.map(t=>{const b=1+Math.floor(Math.random()*(9-t));return (t+b)+'−'+b})}})}],
 next:{href:'../numbers-to-20/',label:'Chapter 4: numbers to 20'}};
