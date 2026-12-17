const ZH=['零','一','二','三','四','五','六','七','八','九','十'],PY=['líng','yī','èr','sān','sì','wǔ','liù','qī','bā','jiǔ','shí'];
const near=(n)=>{const s=new Set([n]);while(s.size<3){const v=n+pick([-2,-1,1,2]);if(v>=1&&v<=10)s.add(v)}return [...s]};
return {id:'tutu-c1',title:"Tutu 的<br>数字岛",
 clips:['hello','reveal1','reveal2','recap','p_yay','p_woohoo','p_gotit','p_high5','p_amazing','t_oops','t_almost','yum','bleh','level','hooray','g_balloon','g_train','g_feed','g_bridge'],
 slides:[
  {t:'hello',v:'hello',text:"你好！I'm <b>Tutu</b>! Today we learn <b>numbers 1 to 10 in Chinese</b>: 一 to 十!"},
  {t:'reveal',v:'reveal1',text:'Tap each number to see how to say it!',done:'一、二、三、四、五！',items:range(1,5).map(n=>({pic:numCard(n),front:ZH[n],back:PY[n]}))},
  {t:'reveal',v:'reveal2',text:'Now 6 to 10! Tap each one.',done:'六、七、八、九、十！',items:range(6,10).map(n=>({pic:numCard(n),front:ZH[n],back:PY[n]}))},
  {t:'recap',v:'recap',text:'太棒了！Super! You can count to 十!',items:[1,3,5,10],label:n=>'<span class="zh" style="font-size:1.6em">'+ZH[n]+'</span><br>'+PY[n]}],
 levels:[
  {id:'balloon',type:'balloon',name:'数字气球',icon:3,title:'🎈 数字气球 Number Pop',hint:'Pop the Chinese number for this card!',
   rounds:()=>shuffle(range(1,10)).slice(0,5).map(n=>({show:numCard(n),ans:ZH[n],opts:near(n).map(x=>ZH[x])}))},
  {id:'train',type:'train',name:'数字火车',icon:5,title:'🚂 数字火车 Number Train',hint:'Which number is missing?',
   rounds:()=>range(1,5).map(()=>{const s=1+Math.floor(Math.random()*7),seq=range(s,s+3),g=1+Math.floor(Math.random()*3);return {cars:seq.map((v,i)=>i===g?null:ZH[v]),ans:ZH[seq[g]],opts:near(seq[g]).map(x=>ZH[x])}})},
  {id:'cat',type:'feed',name:'喂小猫',icon:'cat',title:'😺 喂小猫 Feed the Cat',hint:'This cat only eats numbers <b style="color:#ff6b5b">bigger than 五</b> (5)!',
   good:ZH.slice(6,11),bad:ZH.slice(1,6),render:z=>'<div class="num zh" style="font-size:clamp(34px,6vw,56px)">'+z+'</div>'},
  {id:'bridge',type:'bridge',name:'小桥',icon:10,title:'🌉 小桥 Tutu’s Bridge',hint:'Smallest number first!',
   rounds:()=>range(1,4).map(()=>({seq:shuffle(range(1,10)).slice(0,3).sort((a,b)=>a-b).map(n=>ZH[n])}))}],
 next:null};
