const near=(n,lo,hi)=>{const s=new Set([n]);while(s.size<3){const v=n+pick([-10,-1,1,10]);if(v>=lo&&v<=hi)s.add(v)}return [...s]};
return {id:'tutu-m9',title:"Hundred Island",voiceBase:'/images/learn/voice/p1m/',
 clips:['hello','tens1','tens2','tens3','recap','g_balloon','g_train','g_feed','g_bridge',...range(1,10).map(n=>'n_'+n*10)],
 slides:[
  {t:'hello',v:'hello',text:"Hi there! Today we count in <b>tens</b>, all the way to <b>100</b>!"},
  {t:'count',v:'tens1',n:10,icon:'bundle',step:10,text:'Each bundle has 10 sticks. Tap the bundles to count in tens!',done:'10 tens make <b>100</b>!'},
  {t:'tens',v:'tens2',tn:3,on:4,text:'Tap the bundles first, then the single sticks.',done:'3 tens and 4 ones make <b>34</b>!'},
  {t:'tens',v:'tens3',tn:5,on:2,text:'Your turn! Tens first, then ones.',done:'5 tens and 2 ones make <b>52</b>!'},
  {t:'recap',v:'recap',text:'Super! In <b>68</b>, the 6 means 6 tens and the 8 means 8 ones.',items:[23,40,68,100],label:n=>`<b>${n}</b><br><small>${n===100?'10 tens':`${Math.floor(n/10)} tens, ${n%10} ones`}</small>`}],
 levels:[
  {id:'balloon',type:'balloon',name:'Tens & Pop',icon:'bundle',title:'Tens & Pop',hint:'Count the tens, then the ones. Pop the number!',
   rounds:()=>range(1,5).map(()=>{const t=2+Math.floor(Math.random()*7),o=1+Math.floor(Math.random()*8),n=t*10+o;return {wide:1,show:tensOnes(t,o),ans:n,opts:near(n,10,99)}})},
  {id:'train',type:'train',name:'Number Bus',icon:45,title:'Number Bus',hint:'Which number is missing?',
   rounds:()=>range(1,5).map(()=>{const by=pick([1,10]),s=by===1?21+Math.floor(Math.random()*70):10*(1+Math.floor(Math.random()*6)),seq=[0,1,2,3].map(i=>s+i*by),g=1+Math.floor(Math.random()*3);return {cars:seq.map((v,i)=>i===g?null:v),ans:seq[g],opts:near(seq[g],10,100)}})},
  {id:'cat',type:'feed',name:'Feed the Kitten',icon:'cat',title:'Feed the Kitten',hint:'This kitten only eats numbers <b style="color:#ff6a3d">more than 50</b>!',good:[56,63,71,88,95],bad:[12,25,34,47,50],render:n=>numCard(n)},
  {id:'bridge',type:'bridge',name:'Bridge Builder',icon:'bundle',title:'Bridge Builder',hint:'Smallest number first, then bigger!',
   rounds:()=>range(1,4).map(()=>({seq:shuffle(range(11,99)).slice(0,3).sort((a,b)=>a-b)}))}],
 next:{href:'../ordinal-numbers/',label:'Chapter 10: ordinal numbers'}};
