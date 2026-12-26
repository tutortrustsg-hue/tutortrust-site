const SH=['circle','square','triangle','rectangle'],SIDES={circle:0,triangle:3,square:4,rectangle:4};
const shp=(n,c)=>P[n].replace(/fill="#[0-9a-f]{6}"/,'fill="'+c+'"');
return {id:'tutu-m5',title:"Shape Island",voiceBase:'/images/learn/voice/p1m/',
 clips:['hello','reveal1','reveal2','recap','p_yay','p_woohoo','p_gotit','p_high5','p_amazing','t_oops','t_almost','yum','bleh','level','hooray','g_balloon','g_train','g_feed','g_bridge'],
 slides:[
  {t:'hello',v:'hello',text:"Hi there! Today we learn about <b>shapes</b>!"},
  {t:'reveal',v:'reveal1',text:'Tap each shape to learn its name!',done:'Circle, square, triangle and rectangle!',items:SH.map(s=>({pic:P[s],back:s}))},
  {t:'reveal',v:'reveal2',text:'Count the <b>sides</b>! Tap each shape.',done:'A triangle has 3 sides. Squares and rectangles have 4!',items:SH.map(s=>({pic:P[s],back:SIDES[s]+' sides'}))},
  {t:'reveal',v:'reveal3',text:'Shapes are all around us! Tap to find the shape.',done:'Shapes are everywhere!',items:[{pic:P.ball,back:'circle'},{pic:P.box,back:'square'},{pic:P.sun,back:'circle'},{pic:P.top,back:'triangle'}]},
  {t:'recap',v:'recap',text:'Super! You know your shapes!',items:SH,label:s=>'<b>'+s+'</b>'}],
 levels:[
  {id:'balloon',type:'balloon',name:'Shape Pop',icon:'circle',title:'Shape Pop',hint:'What shape is it? Pop the name!',
   rounds:()=>shuffle([...SH,pick(SH)]).map(s=>({show:shp(s,pick(NUMC)),ans:s,opts:[s,...shuffle(SH.filter(x=>x!==s)).slice(0,2)]}))},
  {id:'train',type:'train',name:'Pattern Bus',icon:'triangle',title:'Pattern Bus',hint:'What comes next in the pattern?',show:s=>P[s],
   rounds:()=>range(1,5).map(()=>{const [a,b]=shuffle(SH).slice(0,2),seq=[a,b,a,b,a];return {cars:[...seq.slice(0,4).map(x=>P[x]),null],ans:a,opts:shuffle([a,b,SH.find(x=>x!==a&&x!==b)])}})},
  {id:'cat',type:'feed',name:'Feed the Kitten',icon:'cat',title:'Feed the Kitten',hint:'This kitten only eats <b style="color:#ff6b5b">circles</b>!',
   good:['c1','c2','c3','c4','c5'],bad:['s1','s2','t1','t2','r1','r2'],render:k=>shp({c:'circle',s:'square',t:'triangle',r:'rectangle'}[k[0]],NUMC[+k[1]%5])},
  {id:'bridge',type:'bridge',name:'Bridge Builder',icon:'square',title:'Bridge Builder',hint:'Fewest sides first!',show:s=>P[s],
   rounds:()=>range(1,4).map(()=>({seq:['circle','triangle',pick(['square','rectangle'])]}))}],
 next:{href:'../length/',label:'Chapter 6: length'}};
