P.fri=friend('fox');
const nearO=k=>{const s=new Set([k]);while(s.size<3){const v=k+pick([-2,-1,1,2]);if(v>=1&&v<=10)s.add(v)}return [...s].map(x=>ORD[x])};
return {id:'tutu-m10',title:"Race Island",voiceBase:'/images/learn/voice/p1m/',
 clips:['hello','line','pick1','pick2','recap','g_balloon','g_train','g_feed','g_bridge',...range(1,10).map(k=>'o_'+k)],
 slides:[
  {t:'hello',v:'hello',text:"Hi there! It's race day! We learn <b>1st</b>, <b>2nd</b>, <b>3rd</b> and more."},
  {t:'reveal',v:'line',text:'Here is the finish line-up, from left to right. Tap each animal to see its place.',items:CAST.slice(0,5).map((n,i)=>({pic:friend(n),back:ORD[i+1]+' · '+ORDW[i+1],v:'o_'+(i+1)}))},
  {t:'pickpos',v:'pick1',k:6,asks:[3,1,5],text:'Count from the left. Who is in each place? Tap!',done:'Great! You know 1st, 3rd and 5th!'},
  {t:'pickpos',v:'pick2',k:8,asks:[2,7,4],text:'More animals! Count from the left again.',done:'Brilliant! 2nd, 4th and 7th!'},
  {t:'recap',v:'recap',text:'Super! 1st, 2nd and 3rd tell us the <b>order</b>, or place.',items:[1,2,3,10],label:k=>`<b>${ORD[k]}</b><br><small>${ORDW[k]}</small>`}],
 levels:[
  {id:'balloon',type:'balloon',name:'Place & Pop',icon:'fri',title:'Place & Pop',hint:'Count from the left. Which place has the arrow?',
   rounds:()=>shuffle(range(1,7)).slice(0,5).map(k=>({wide:1,show:lineup(7,k),ans:ORD[k],opts:nearO(k)}))},
  {id:'train',type:'train',name:'Order Bus',icon:'fri',title:'Order Bus',hint:'Which place is missing?',
   rounds:()=>range(1,5).map(()=>{const s=1+Math.floor(Math.random()*6),seq=range(s,s+3),g=1+Math.floor(Math.random()*3);return {cars:seq.map((v,i)=>i===g?null:ORD[v]),ans:ORD[seq[g]],opts:nearO(seq[g])}})},
  {id:'cat',type:'feed',name:'Feed the Kitten',icon:'cat',title:'Feed the Kitten',hint:'This kitten only eats places <b style="color:#ff6a3d">after 5th</b>!',good:['6th','7th','8th','9th','10th'],bad:['1st','2nd','3rd','4th','5th'],render:v=>`<div class="num ord">${v}</div>`},
  {id:'bridge',type:'bridge',name:'Bridge Builder',icon:'fri',title:'Bridge Builder',hint:'Put them in order: 1st, then 2nd, then 3rd …',show:k=>ORD[k],say:k=>'o_'+k,
   rounds:()=>range(1,4).map(()=>({seq:shuffle(range(1,10)).slice(0,3).sort((a,b)=>a-b)}))}],
 next:null};
