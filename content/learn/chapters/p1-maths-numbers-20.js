const near=(n,lo,hi)=>{const s=new Set([n]);while(s.size<3){const v=n+pick([-2,-1,1,2]);if(v>=lo&&v<=hi)s.add(v)}return [...s]};
return {id:'tutu-m4',title:"Twenty Island",voiceBase:'/images/learn/voice/p1m/',
 clips:['hello','join1','line','recap','p_yay','p_woohoo','p_gotit','p_high5','p_amazing','t_oops','t_almost','yum','bleh','level','hooray','g_balloon','g_train','g_feed','g_bridge',...range(10,20).map(n=>'n_'+n)],
 slides:[
  {t:'hello',v:'hello',text:"Hi there! Today we count all the way to <b>20</b>!"},
  {t:'join',v:'join1',a:10,b:3,icon:'star',text:'<b>10</b> stars and <b>3</b> more. Put them together!'},
  {t:'join',v:'join2',a:10,b:6,icon:'apple',text:'<b>1 ten</b> and <b>6 ones</b>. How many?'},
  {t:'line',v:'line',from:11,to:20,text:'Help me hop! Tap the numbers from 11 to 20 in order.',done:'11, 12 … <b>20</b>! You counted to 20!'},
  {t:'recap',v:'recap',text:'Super! A number like <b>14</b> is 1 ten and 4 ones.',items:[12,15,18,20],label:n=>'<b>'+n+'</b><br><small>'+(n===20?'2 tens':'1 ten, '+(n-10)+' ones')+'</small>'}],
 levels:[
  {id:'balloon',type:'balloon',name:'Count & Pop',icon:'star',title:'Count & Pop',hint:'10 and some more. How many? Pop it!',
   rounds:()=>shuffle(range(11,19)).slice(0,5).map(n=>({wide:1,show:'<div class="addrow">'+icons(10,'star')+'<b>+</b>'+icons(n-10,'apple')+'</div>',ans:n,opts:near(n,10,20)}))},
  {id:'train',type:'train',name:'Number Bus',icon:15,title:'Number Bus',hint:'Which number is missing?',
   rounds:()=>range(1,5).map(()=>{const s=10+Math.floor(Math.random()*7),seq=range(s,s+3),g=1+Math.floor(Math.random()*3);return {cars:seq.map((v,i)=>i===g?null:v),ans:seq[g],opts:near(seq[g],10,20)}})},
  {id:'cat',type:'feed',name:'Feed the Kitten',icon:'cat',title:'Feed the Kitten',hint:'This kitten only eats numbers <b style="color:#ff6b5b">more than 15</b>!',good:[16,17,18,19,20],bad:[11,12,13,14,15],render:n=>numCard(n)},
  {id:'bridge',type:'bridge',name:'Bridge Builder',icon:'star',title:'Bridge Builder',hint:'Smallest number first, then bigger!',
   rounds:()=>range(1,4).map(()=>({seq:shuffle(range(10,20)).slice(0,3).sort((a,b)=>a-b)}))}],
 next:{href:'../shapes/',label:'Chapter 5: shapes'}};
