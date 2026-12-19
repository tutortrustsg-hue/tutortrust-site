const S=[['eye','see'],['ear','hear'],['nose','smell'],['mouth','taste'],['hand','touch']];
return {id:'tutu-s2',title:"Tutu's<br>Senses Island",
 clips:['hello','reveal1','recap','p_yay','p_woohoo','p_gotit','p_high5','p_amazing','t_oops','t_almost','yum','bleh','level','hooray','g_balloon','g_train','g_feed','g_bridge'],
 slides:[
  {t:'hello',v:'hello',text:"Hi! I'm <b>Tutu</b>! We have <b>5 senses</b>. They help us learn about the world!"},
  {t:'reveal',v:'reveal1',text:'Tap each body part to see what it helps us do!',done:'We <b>see</b>, <b>hear</b>, <b>smell</b>, <b>taste</b> and <b>touch</b>!',items:S.map(([p,s])=>({pic:P[p],front:p,back:'I '+s}))},
  {t:'reveal',v:'reveal2',text:'Which sense do we use? Tap each one!',done:'Great! Our senses work together.',items:[{pic:P.flower,back:'smell it'},{pic:P.bell,back:'hear it'},{pic:P.apple,back:'taste it'},{pic:P.star,back:'see it'}]},
  {t:'recap',v:'recap',text:'Super! You know your 5 senses!',items:['eye','ear','nose','hand'],label:w=>'<b>'+S.find(x=>x[0]===w)[1]+'</b>'}],
 levels:[
  {id:'balloon',type:'balloon',name:'Sense Pop',icon:'eye',title:'🎈 Sense Pop',hint:'What does it help us do? Pop it!',
   rounds:()=>shuffle(S).map(([p,s])=>({show:P[p],ans:s,opts:[s,...shuffle(S.filter(x=>x[1]!==s)).slice(0,2).map(x=>x[1])]}))},
  {id:'train',type:'train',name:'Sense Train',icon:'ear',title:'🚂 Sense Train',hint:'Which body part do we use?',
   rounds:()=>shuffle([['bell','ear'],['flower','nose'],['star','eye'],['apple','mouth'],['ball','hand']]).map(([t,p])=>({cars:[P[t],'→',null],ans:p,opts:[p,...shuffle(S.map(x=>x[0]).filter(x=>x!==p)).slice(0,2)]})),show:w=>P[w]},
  {id:'cat',type:'feed',name:'Sound Collector',icon:'cat',title:'😺 Sound Collector',hint:'This cat only collects things we can <b style="color:#ff6b5b">hear</b>!',
   good:['bell','drum','song','thunder','whistle'],bad:['rainbow','picture','colour','star','light'],render:s=>'<div class="num">'+s+'</div>'},
  {id:'bridge',type:'bridge',name:'Tutu’s Bridge',icon:'nose',title:'🌉 Tutu’s Bridge',hint:'Spell what this part helps us do!',
   rounds:()=>shuffle(S.filter(x=>x[1].length<=5)).slice(0,4).map(([p,s])=>({sign:P[p],seq:[...s]}))}],
 next:null};
