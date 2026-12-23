const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {read,dates,report,subjects}=require('./model.js')();
test('each edition has exactly one open brief with a relevant owner',()=>{
  for(const day of [0,1]){
    assert.equal([0,1].filter(i=>read(day,i).ready).length,1);
    assert.equal(read(day,1-day).ready,true);
    assert.ok(read(day,1-day).owns);
    assert.equal(read(day,1-day).window,'open');
    assert.equal(read(day,day).line,undefined);
  }
});
test('the two holds have different reasons despite unchanged amounts',()=>{
  assert.equal(read(0,0).window,'unknown');assert.equal(read(1,1).window,'closed');
  assert.equal(read(1,1).owns,true);
  for(const i of [0,1])assert.equal(read(0,i).amount,read(1,i).amount);
});
test('only use names and deadlines supported by the selected brief',()=>{
  for(const i of [0,1]){
    const x=read(1-i,i);
    assert.ok(x.line.includes(x.first) && x.excerpt.includes(x.person));
    assert.ok((x.line+x.body).includes(i?'12 June':'18 June'));
    assert.ok(x.answer);assert.ok(x.generic.includes(x.amount));
  }
});
test('each weekly cohort has a separate, nested, non-decreasing funnel',()=>{
  for(const i of [0,1]){
    const a=report(0).rows[i],b=report(1).rows[i];
    assert.equal(a.subject,subjects[i]);assert.equal(a.vals[0],1000);
    b.vals.forEach((n,k)=>{
      assert.ok(Number.isInteger(n)&&a.vals[k]<=n&&n>0);
      assert.ok(!k||n<=b.vals[k-1]&&a.vals[k]<=a.vals[k-1]);
      assert.equal(b.rates[k],n/10);
    });
  }
});
test('higher visits and higher activation are different decisions',()=>{
  assert.equal(report(0).extra,-3);assert.equal(report(1).extra,12);
  assert.equal(report(1).gap,1.2);assert.equal(report(1).visits,48);
});
test('unsupported inputs fail safely',()=>{
  assert.throws(()=>report(20),RangeError);assert.throws(()=>read(2,0),RangeError);assert.throws(()=>read(0,3),RangeError);
});
const html=fs.readFileSync('index.html','utf8');
const script=html.split('<script>')[1].split('</script>')[0];
test('single file, embedded fonts and licenses, no tracking or submit surfaces',()=>{
  assert.ok(!/\b(fetch|sendBeacon|WebSocket|XMLHttpRequest|localStorage|sessionStorage|eval)\b/.test(script));
  assert.ok(!/<(form|input|iframe|link rel="stylesheet")\b|<script src|\/\*CSS\*\/|__DM__|__NEWS__/.test(html));
  assert.equal((html.match(/data:font\/woff2;base64,/g)||[]).length,2);
  assert.ok(html.includes('The Newsreader Project Authors')&&html.includes('The DM Sans Project Authors'));
  assert.ok(html.includes("default-src 'none'"));
  assert.equal((html.match(/<a href="https:/g)||[]).length,4);
});
function browserless(){
 const elems={};let handler;
 function el(id){
   return elems[id]||= {innerHTML:'',dataset:{},setAttribute(){},removeAttribute(){},focus(){},scrollIntoView(){},querySelector:el};
 }
 vm.runInNewContext(script,{document:{getElementById:el,querySelectorAll:()=>[],querySelector:el,addEventListener:(name,f)=>{if(name==='click')handler=f}},window:{scrollTo(){}}});
 return {click:dataset=>handler({target:{closest:()=>({dataset})}}),get:id=>el(id).innerHTML,el};
}
test('choose each team, swap, compare openings, reveal a reply, use mock search and reset',()=>{
 for(const w of [0,1]){
  const {get,click}=browserless();
  click({week:String(w)});click({pick:String(w)});
  assert.match(get('analysis'),/What to watch/);
  click({action:'other'});assert.match(get('analysis'),/Which opening/);
  click({line:'generic'});assert.match(get('outcome'),/either team/);
  click({line:'specific'});assert.ok(get('outcome').includes(read(w,1-w).body));
  click({action:'reply'});click({action:'cta'});
  assert.ok(get('outcome').includes(read(w,1-w).answer));assert.match(get('outcome'),/Mock directory result/);
  click({action:'switch'});assert.equal(get('analysis'),'');assert.ok(get('pairs').includes(read(1-w,0).excerpt));
  click({action:'reset'});assert.ok(get('pairs').includes(read(0,1).excerpt));
 }
});
test('campaign previews and weekly results switch without account actions',()=>{
 const {get,click,el}=browserless();
 click({view:'kit'});assert.equal(el('test').hidden,true);assert.ok(get('piece').includes(subjects[0]));
 click({subject:'1'});assert.ok(get('piece').includes(subjects[1]));
 click({piece:'post'});assert.match(get('brief'),/partner_digest/);
 click({piece:'event'});assert.match(get('piece'),/14:00–14:15 UTC/);
 click({view:'report'});assert.match(get('results'),/1.2 percentage points/);
 click({action:'compare'});assert.match(get('results'),/Too early/);
 click({day:'1'});assert.match(get('results'),/48 more visitors/);
 click({view:'test'});assert.equal(el('report').hidden,true);assert.equal(el('test').hidden,false);
});
