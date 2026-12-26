const near=(n,lo,hi)=>{const s=new Set([n]);while(s.size<3){const v=n+pick([-2,-1,1,2]);if(v>=lo&&v<=hi)s.add(v)}return [...s]};
const U='calc(clamp(40px,6.4vw,62px) + 2px)';
return {id:'tutu-m6',title:"Length Island",voiceBase:'/images/learn/voice/p1m/',
 clips:['hello','measure1','measure2','recap','g_balloon','g_train','g_feed','g_bridge',...range(1,10).map(n=>'n_'+n)],
 slides:[
  {t:'hello',v:'hello',text:"Hi there! Today we measure things. Which is <b>longer</b>? Which is <b>shorter</b>?"},
  {t:'count',v:'measure1',n:4,icon:'clip',row:1,pic:stickLen(4,false,U),text:'How long is the stick? Tap each paper clip to count!',done:'The stick is <b>4</b> paper clips long!'},
  {t:'count',v:'measure2',n:7,icon:'clip',row:1,pic:`<div style="width:calc(7 * ${U})">${OBJ('worm')}</div>`,text:'Now measure the worm. Tap each clip!',done:'The worm is <b>7</b> clips long. It is <b>longer</b> than the stick!'},
  {t:'recap',v:'recap',text:'Super! We measure length by counting paper clips.',items:[2,4,6,8],label:n=>`<span class="rlen">${stickLen(n,false,'7px')}</span><b>${n} clips</b><br><small>${n<5?'short':'long'}</small>`}],
 levels:[
  {id:'balloon',type:'balloon',name:'Measure & Pop',icon:'clip',title:'Measure & Pop',hint:'How many paper clips long? Pop it!',
   rounds:()=>shuffle(range(2,9)).slice(0,5).map(n=>({wide:1,show:stickLen(n,true,'clamp(16px,2.6vw,26px)'),ans:n,opts:near(n,1,10)}))},
  {id:'train',type:'train',name:'Growing Bus',icon:'stick',title:'Growing Bus',hint:'Each stick is 1 clip longer. Which one is missing?',showCars:1,show:n=>stickLen(n,false,'7px'),
   rounds:()=>range(1,5).map(()=>{const s=1+Math.floor(Math.random()*5),seq=range(s,s+3),g=1+Math.floor(Math.random()*3);return {cars:seq.map((v,i)=>i===g?null:v),ans:seq[g],opts:near(seq[g],1,9)}})},
  {id:'cat',type:'feed',name:'Feed the Kitten',icon:'cat',title:'Feed the Kitten',hint:'This kitten only eats the <b style="color:#ff6a3d">long</b> sticks!',good:[7,8,9],bad:[1,2,3],render:n=>`<div class="num">${stickLen(n,false,'clamp(8px,1.2vw,12px)')}</div>`},
  {id:'bridge',type:'bridge',name:'Bridge Builder',icon:'worm',title:'Bridge Builder',hint:'Shortest stick first, then longer!',show:n=>stickLen(n,false,'7px'),
   rounds:()=>range(1,4).map(()=>({seq:shuffle(range(1,9)).slice(0,3).sort((a,b)=>a-b)}))}],
 next:{href:'../money/',label:'Chapter 7: money'}};
