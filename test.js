// Run: node test.js   (extracts the CAL region of index.html and tests it)
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const file=path.join(__dirname,'index.html');
const html=fs.readFileSync(file);
const src=html.toString('utf8');
const a=src.indexOf('/* CAL-START */'),b=src.indexOf('/* CAL-END */');
assert(a>0&&b>a,'CAL region found');
const ctx={};vm.createContext(ctx);
vm.runInContext(src.slice(a,b)+';this.DATA=DATA;this.CAL=CAL;',ctx);
const DATA=ctx.DATA,CAL=ctx.CAL;
let n=0;function t(name,fn){fn();n++;console.log('ok',n,name);}
const D=(y,m,d,h=0,mi=0)=>new Date(y,m-1,d,h,mi,0,0);
const wc=s=>s.trim().split(/\s+/).length;
t('DATA shape',()=>{
  assert.strictEqual(DATA.length,7);
  const f=['day','key','title','titleEn','latin','english','hymnLatin','hymnEn','hymnSource','image','roots','reflection','prayer'];
  DATA.forEach((e,i)=>{assert.strictEqual(e.day,17+i);f.forEach(k=>assert(k in e,k+' in '+e.day));
    assert.strictEqual(e.hymnLatin===null,e.day===17||e.day===22);assert(e.hymnSource==='Coffin, 1916'?(e.day===17||e.day===22):true);
    assert(e.roots.length>=3);});
});
t('ERO CRAS',()=>{assert.strictEqual(CAL.eroCras(DATA),'EROCRAS');assert.strictEqual(CAL.eroCrasDisplay(),'ERO CRAS');});
t('phase',()=>{
  assert.strictEqual(CAL.phase(D(2026,12,16,23,59)),'before');
  assert.strictEqual(CAL.phase(D(2026,12,17,0,0)),'season');
  assert.strictEqual(CAL.phase(D(2026,12,23,23,59)),'season');
  assert.strictEqual(CAL.phase(D(2026,12,24)),'after');
  assert.strictEqual(CAL.phase(D(2027,1,6)),'after');
  assert.strictEqual(CAL.phase(D(2027,1,7)),'off');
  assert.strictEqual(CAL.phase(D(2027,7,4)),'off');
  assert.strictEqual(CAL.phase(D(2026,11,30)),'off');
  assert.strictEqual(CAL.phase(D(2026,12,1)),'before');
});
t('seasonYear',()=>{assert.strictEqual(CAL.seasonYear(D(2027,1,3)),2026);assert.strictEqual(CAL.seasonYear(D(2026,12,20)),2026);});
t('todayIndex',()=>{assert.strictEqual(CAL.todayIndex(D(2026,12,19)),2);assert.strictEqual(CAL.todayIndex(D(2026,12,24)),-1);});
t('isUnlocked',()=>{
  const d=D(2026,12,19);
  [0,1,2].forEach(i=>assert.strictEqual(CAL.isUnlocked(i,d,false),true));
  [3,4,5,6].forEach(i=>assert.strictEqual(CAL.isUnlocked(i,d,false),false));
  for(let i=0;i<7;i++){assert.strictEqual(CAL.isUnlocked(i,d,true),true);assert.strictEqual(CAL.isUnlocked(i,D(2026,12,10),false),false);assert.strictEqual(CAL.isUnlocked(i,D(2027,3,1),false),true);}
});
t('countdown',()=>{
  const c=CAL.countdown(D(2026,12,9,12,0));assert.deepStrictEqual({days:c.days,hours:c.hours},{days:7,hours:12});
  assert.strictEqual(CAL.countdown(D(2026,12,18)),null);
});
t('canReveal',()=>{
  const p={};for(let k=17;k<=22;k++)p[k]={ts:1};
  assert.strictEqual(CAL.canReveal(p,D(2026,12,22)),false);
  p[23]={ts:1};assert.strictEqual(CAL.canReveal(p,D(2026,12,23)),true);
  assert.strictEqual(CAL.canReveal({},D(2026,12,23)),true);
  assert.strictEqual(CAL.canReveal({},D(2026,12,26)),true);
  assert.strictEqual(CAL.canReveal({},D(2026,12,10)),false);
});
t('streak',()=>{
  const p={17:{},18:{},19:{}};
  assert.strictEqual(CAL.streak(p,D(2026,12,19)),3);
  assert.strictEqual(CAL.streak(p,D(2026,12,20)),3);
  assert.strictEqual(CAL.streak({17:{},19:{}},D(2026,12,19)),1);
  assert.strictEqual(CAL.streak(p,D(2026,12,10)),0);
  assert.strictEqual(CAL.streak({17:{},18:{},20:{},21:{},22:{}},D(2026,12,26)),3);
});
t('roots and links',()=>{
  DATA.forEach(e=>e.roots.forEach(r=>{assert(/^[1-3]?[A-Z][a-z]+ \d+:\d+(-\d+)?$/.test(r.dra),r.dra);
    assert.strictEqual(CAL.rootUrl(r),'https://www.biblegateway.com/passage/?search='+encodeURIComponent(r.dra)+'&version=DRA');}));
});
t('ASCII only',()=>{for(const byte of html){assert(byte<=0x7E,'non-ascii byte '+byte);}});
t('reflection and prayer lengths',()=>{DATA.forEach(e=>{const r=wc(e.reflection),p=wc(e.prayer);
  assert(r>=60&&r<=90,e.day+' reflection '+r);assert(p>=25&&p<=45,e.day+' prayer '+p);assert(/Come, Lord Jesus\.$/.test(e.prayer));});});
console.log('All '+n+' tests passed');
