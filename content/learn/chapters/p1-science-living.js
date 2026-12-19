const LIV=['cat','dog','hen','pig','fish','frog','tree','flower'],NON=['rock','ball','box','pot','pen','bag','van','bell'];
const show=w=>P[w]||'';
return {id:'tutu-s1',title:"Tutu's<br>Nature Island",
 clips:['hello','reveal1','reveal2','recap','p_yay','p_woohoo','p_gotit','p_high5','p_amazing','t_oops','t_almost','yum','bleh','level','hooray','g_balloon','g_train','g_feed','g_bridge'],
 slides:[
  {t:'hello',v:'hello',text:"Hi! I'm <b>Tutu</b>! Today we find out what is <b>living</b> and what is <b>non-living</b>."},
  {t:'reveal',v:'reveal1',text:'Living things <b>grow</b>, <b>breathe</b>, <b>move</b> and <b>need food and water</b>. Tap each one!',done:'These are all <b>living</b> things!',items:[{pic:P.cat,back:'grows'},{pic:P.tree,back:'needs water'},{pic:P.fish,back:'breathes'},{pic:P.hen,back:'needs food'}]},
  {t:'reveal',v:'reveal2',text:'Non-living things do <b>not</b> grow, breathe or need food. Tap each one!',done:'These are all <b>non-living</b> things!',items:[{pic:P.rock,back:'does not grow'},{pic:P.ball,back:'does not eat'},{pic:P.box,back:'does not breathe'},{pic:P.van,back:'does not grow'}]},
  {t:'recap',v:'recap',text:'Super! A dog is <b>living</b>. A rock is <b>non-living</b>.',items:['dog','flower','rock','ball'],label:w=>'<b>'+(LIV.includes(w)?'living':'non-living')+'</b>'}],
 levels:[
  {id:'balloon',type:'balloon',name:'Living or Not?',icon:'tree',title:'🎈 Living or Not?',hint:'Is it living or non-living? Pop the answer!',
   rounds:()=>shuffle([...shuffle(LIV).slice(0,3),...shuffle(NON).slice(0,2)]).map(w=>({show:P[w],ans:LIV.includes(w)?'living':'non-living',opts:['living','non-living']}))},
  {id:'train',type:'train',name:'Growing Train',icon:'hen',title:'🚂 Growing Train',hint:'How does it grow? Find the missing one!',
   rounds:()=>shuffle([[['egg','chick','hen'],1],[['seed','sprout','tree'],1],[['egg','tadpole','frog'],1],[['baby','child','adult'],1],[['seed','sprout','flower'],2]]).map(([seq,g])=>({cars:seq.map((v,i)=>i===g?null:v),ans:seq[g],opts:shuffle([seq[g],...shuffle(['rock','ball','car','box'].filter(x=>x!==seq[g])).slice(0,2)])}))},
  {id:'cat',type:'feed',name:'Living Collector',icon:'cat',title:'😺 Living Collector',hint:'This cat only collects <b style="color:#ff6b5b">living</b> things!',good:['dog','hen','pig','fish','frog','tree','flower'],bad:NON,render:w=>P[w]+'<span>'+w+'</span>'},
  {id:'bridge',type:'bridge',name:'Tutu’s Bridge',icon:'frog',title:'🌉 Tutu’s Bridge',hint:'Put them in order as they grow!',
   rounds:()=>shuffle([['egg','chick','hen'],['seed','sprout','tree'],['egg','tadpole','frog'],['baby','child','adult']]).map(seq=>({seq}))}],
 next:{href:'../five-senses/',label:'Chapter 2: my senses'}};
