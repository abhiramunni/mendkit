const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/mendkit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const setVal=(el,v,ev)=>{el.value=v;el.dispatchEvent(new w.Event(ev||'input',{bubbles:true}))};
setTimeout(()=>{
 try{
  ok($('#introTitle').textContent==='MendKit','intro title');
  ok($$('#problemChips .chip').length===7,'7 problems');
  ok($$('#fabricChips .chip').length===5,'5 fabrics');
  ok($$('#stitchChips .chip').length===6,'6 stitch chips');
  ok($$('#stitchGrid .stitch-card').length===6,'6 stitch cards');
  ok($$('#labelGrid .label-card').length===8,'8 labels');
  ok($$('#kitList .check-item').length===8,'8 kit items');
  ok($$('#guideList .guide').length===6,'6 guides');
  ok($$('#measureList .measure-row').length===6,'6 measures');
  // triage defaults shirt/button/cotton: 10min easy DIY
  ok($('#verdictStamp').textContent==='Do it yourself','verdict DIY');
  ok($('#verdictTime').textContent==='About 10 min','button 10min: '+$('#verdictTime').textContent);
  ok($('#verdictDiff').textContent==='Easy','button easy');
  ok($('#verdictStitch').textContent==='Button cross','button stitch');
  ok($$('#verdictSteps li').length===4,'4 steps');
  // hem + denim: 25*1.5=37.5 -> round5 = 40; diff 2+1=3 Tricky
  click($$('#problemChips .chip')[1]); click($$('#fabricChips .chip')[2]);
  ok($('#verdictTime').textContent==='About 40 min','hem denim 40: '+$('#verdictTime').textContent);
  ok($('#verdictDiff').textContent==='Tricky','hem denim tricky');
  ok($('#needleSize').textContent==='No. 5 (jeans)','denim needle');
  // zip + denim => tailor
  click($$('#problemChips .chip')[4]);
  ok($('#verdictStamp').textContent==='Take it to a tailor','zip denim tailor');
  // tear + silk => tailor; 20*1.6=32 -> 30
  click($$('#problemChips .chip')[2]); click($$('#fabricChips .chip')[4]);
  ok($('#verdictStamp').textContent==='Take it to a tailor','tear silk tailor');
  ok($('#verdictTime').textContent==='About 30 min','tear silk 30: '+$('#verdictTime').textContent);
  // back to defaults
  click($$('#problemChips .chip')[0]); click($$('#fabricChips .chip')[0]);
  ok($('#verdictStamp').textContent==='Do it yourself','back to DIY');
  // thread defaults: 20cm backstitch x3+15=75, 20/0.4=50
  ok($('#threadLen').textContent==='75 cm','thread 75: '+$('#threadLen').textContent);
  ok($('#stitchCount').textContent==='50','stitches 50');
  ok($('#needleSize').textContent==='No. 7','cotton needle');
  // running: 20*2+15=55, 20/0.5=40
  click($$('#stitchChips .chip')[0]);
  ok($('#threadLen').textContent==='55 cm','running thread 55: '+$('#threadLen').textContent);
  ok($('#stitchCount').textContent==='40','running stitches 40');
  // blanket via stitch card: 20*4+15=95, 20/0.6=33
  click($$('#stitchGrid .stitch-card')[2]);
  ok($('#threadLen').textContent==='95 cm','blanket thread 95: '+$('#threadLen').textContent);
  ok($('#stitchCount').textContent==='33','blanket stitches 33');
  ok($$('#stitchGrid .stitch-card')[2].classList.contains('on'),'blanket card on');
  // seam 40cm blanket: 40*4+15=175
  setVal($('#seamLen'),'40');
  ok($('#seamOut').textContent==='40 cm','seam out');
  ok($('#threadLen').textContent==='175 cm','thread 175: '+$('#threadLen').textContent);
  setVal($('#seamLen'),'20'); click($$('#stitchChips .chip')[1]);
  ok($('#threadLen').textContent==='75 cm','thread restored');
  // patch defaults 4x3 margin2 => 8x7 area56
  ok($('#patchSize').textContent==='8 × 7 cm','patch 8x7: '+$('#patchSize').textContent);
  ok($('#patchArea').textContent==='56 cm²','patch area 56');
  setVal($('#holeW'),'6'); setVal($('#margin'),'3','change');
  ok($('#patchSize').textContent==='12 × 9 cm','patch 12x9: '+$('#patchSize').textContent);
  ok($('#patchArea').textContent==='108 cm²','patch area 108');
  setVal($('#holeW'),'4'); setVal($('#margin'),'2','change');
  // basket seeds: waiting1 done2 saved230 minutes35
  ok($('#statWaiting').textContent==='1','waiting 1');
  ok($('#statDone').textContent==='2','done 2');
  ok($('#statSaved').textContent==='₹230','saved 230: '+$('#statSaved').textContent);
  ok($('#statMinutes').textContent==='35','minutes 35');
  ok($$('#basketList .basket-item').length===3,'3 basket items');
  // mark waiting done => saved 350, done3, waiting0, minutes55
  const waitingRow=$$('#basketList .basket-item').filter(r=>!r.classList.contains('done'))[0];
  click(waitingRow.querySelector('[data-act="toggle"]'));
  ok($('#statSaved').textContent==='₹350','saved 350: '+$('#statSaved').textContent);
  ok($('#statDone').textContent==='3','done 3');
  ok($('#statWaiting').textContent==='0','waiting 0');
  ok($('#statMinutes').textContent==='55','minutes 55');
  // add item
  setVal($('#newName'),'Black trousers — hem'); setVal($('#newFee'),'200'); setVal($('#newMins'),'30');
  $('#addForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  ok($$('#basketList .basket-item').length===4,'4 after add');
  ok($('#statWaiting').textContent==='1','waiting 1 after add');
  ok($('#newName').value==='','name cleared');
  // empty add rejected
  $('#addForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  ok($$('#basketList .basket-item').length===4,'empty add rejected');
  // delete added (first row)
  click($$('#basketList .basket-item')[0].querySelector('[data-act="del"]'));
  ok($$('#basketList .basket-item').length===3,'3 after delete');
  // remove samples => empty state
  click($('#removeSamples'));
  ok($$('#basketList .basket-item').length===0,'samples removed');
  ok($('#basketList').textContent.indexOf('empty')>-1,'empty state');
  ok($('#statSaved').textContent==='₹0','saved 0');
  // measures: chest38=96.5 waist32=81.3 sleeve24=61.0 inseam30=76.2 neck15.5=39.4
  ok($('#cm-chest').textContent==='96.5 cm','chest cm: '+$('#cm-chest').textContent);
  ok($('#cm-waist').textContent==='81.3 cm','waist cm');
  ok($('#cm-sleeve').textContent==='61.0 cm','sleeve cm');
  ok($('#cm-inseam').textContent==='76.2 cm','inseam cm');
  ok($('#cm-neck').textContent==='39.4 cm','neck cm: '+$('#cm-neck').textContent);
  ok($('#measureMeaning').textContent.indexOf('size M')>-1,'size M meaning');
  setVal($('[data-measure="chest"]'),'44');
  ok($('#cm-chest').textContent==='111.8 cm','chest 44cm: '+$('#cm-chest').textContent);
  ok($('#measureMeaning').textContent.indexOf('size XL')>-1,'size XL meaning');
  setVal($('[data-measure="chest"]'),'38');
  // labels
  ok($('#labelMeaning').textContent.indexOf('Wash 30')>-1,'label default');
  click($$('#labelGrid .label-card')[6]);
  ok($('#labelMeaning').textContent.indexOf('Dry clean only')>-1,'label dry clean');
  ok($$('#labelGrid .label-card')[6].classList.contains('on'),'label on');
  // kit seeds 3 ticked
  ok($('#kitText').textContent.indexOf('3 of 8')>-1,'kit 3 of 8: '+$('#kitText').textContent);
  click($$('#kitList .check-item')[2]);
  ok($('#kitText').textContent.indexOf('4 of 8')>-1,'kit 4 of 8');
  ok($('#kitBar').style.width==='50%','kit bar 50');
  // guides accordion
  click($$('#guideList [data-guide]')[0]);
  ok($$('#guideList .guide')[0].classList.contains('open'),'guide opens');
  click($$('#guideList [data-guide]')[1]);
  ok(!$$('#guideList .guide')[0].classList.contains('open')&&$$('#guideList .guide')[1].classList.contains('open'),'guide switches');
  // garment change updates meaning
  setVal($('#garment'),'Kurta','change');
  ok($('#triageMeaning').textContent.indexOf('kurta')>-1,'garment meaning');
  // localStorage persisted
  const saved=JSON.parse(w.localStorage.getItem('mendkit_v1'));
  ok(saved&&Array.isArray(saved.basket),'state persisted');
  ok(errors.length===0,'zero uncaught errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.message+' '+(e.stack||'').split('\n')[1])}
 console.log(pass+'/'+(pass+fail)+' passed');
 if(fails.length){console.log('FAILS:\n'+fails.join('\n'));process.exit(1)}
},600);
