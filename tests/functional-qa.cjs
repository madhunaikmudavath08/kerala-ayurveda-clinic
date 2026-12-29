'use strict';
// DOM-contract unit tests only. All navigation, clipboard and messaging are mocked.
// Run: node tests/functional-qa.cjs
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),js=fs.readFileSync(path.join(root,'app.js'),'utf8');
const canonical='https://example.github.io/kerala-ayurveda/',email='Keralaayurvedicclinic18@gmail.com';
const sections=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(sections).size,sections.length,'Duplicate HTML IDs');
for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert(sections.includes(id),'Broken anchor #'+id);
for(const [,id] of html.matchAll(/<label[^>]+for="([^"]+)"/g))assert(sections.includes(id),'Broken label '+id);
for(const [,asset] of html.matchAll(/(?:href|src)="([^":#]+\.(?:css|js|png|webp))"/g))assert(fs.existsSync(path.join(root,asset)),'Missing '+asset);
for(const [,asset] of fs.readFileSync(path.join(root,'styles.css'),'utf8').matchAll(/url\(['"]?(assets\/[^'")]+)/g))assert(fs.existsSync(path.join(root,asset)),'Missing '+asset);
const phoneLinks=[...html.matchAll(/href="tel:([^"]+)"/g)].map(m=>m[1]);assert(phoneLinks.length>=5&&phoneLinks.every(s=>s==='+918688263773'));
assert(html.includes('href="mailto:'+email+'">'+email+'</a>'));
assert(html.includes('Krishna+Lanka+High+School+Road+Vijayawada+520013'));
assert(html.includes('When publicly hosted, anyone with this link can view the website.'));
assert(html.includes('id="home"')&&html.includes('<div class="topbar" id="home">'));
assert(html.includes('aria-labelledby="therapy-dialog-heading"'));
assert(html.includes('id="whatsapp-book" class="btn btn-primary" disabled'));
assert(html.includes('id="email-book" class="btn btn-outline" disabled'));
assert(!/<input\b[^>]*\bname=/.test(html),'Unintended native form transmission');
console.log('PASS: internal anchors, form labels, assets, contact URI values, public share notice, no-JS safeguards.');
let checks=0;
function check(name,f){f();checks++;console.log('PASS: '+name)}
function init({clock='2026-12-29T18:40:00Z',savedLang='en',storageBlocked=false,clipboardMode='ok',copyFallback=true,openMode='blocked',baseURI=canonical+'index.html?preview=1#appointment'}={}){
 const events={},nav=[],store={},opened=[],focus=[],clipboard={value:''},dom={};
 let manualSelected=false,copyAttempt=false,selectionFocused=false;
 class FakeDate extends Date{constructor(...args){super(...(args.length?args:[clock]))}static now(){return Date.parse(clock)}}
 class El {
   constructor(id){this.id=id;this.value='';this.dataset={};this.attrs={};this.handlers={};this.innerHTML='';this.textContent='';this.style={};this.hidden=false;this.checked=false;this.disabled=false;this.err='';this.classes=new Set();this.classList={contains:k=>this.classes.has(k),toggle:(k,on)=>{if(on===undefined)on=!this.classes.has(k);on?this.classes.add(k):this.classes.delete(k);return on}}}
   addEventListener(k,fn){(this.handlers[k]??=[]).push(fn)}
   fire(k,e={}){return Promise.all((this.handlers[k]||[]).map(fn=>fn({...e,target:e.target||this,preventDefault:e.preventDefault||(()=>{})})))}
   setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]}removeAttribute(k){delete this.attrs[k];delete this[k]}
   setCustomValidity(msg){this.err=msg}reportValidity(){this.reported=true;return !this.err}
   focus(){focus.push(this.id);if(this.id==='clipboard-field')selectionFocused=true}
   contains(n){return this===n}querySelector(s){return {focus(){focus.push(s)}}}
   scrollIntoView(){this.scrolled=true}showModal(){this.open=true}close(){this.open=false}
   select(){this.selected=true}setSelectionRange(...args){this.range=args}remove(){this.removed=true}
 }
 for(const id of sections)dom[id]=new El(id);

 const bilingual=new El('translated');bilingual.dataset={en:'Treatments',te:'చికిత్సలు'};
 const aria=new El('aria');aria.dataset={ariaEn:'English label',ariaTe:'తెలుగు లేబుల్'};
 const placeholder=new El('placeholder');placeholder.dataset={placeholderEn:'Your full name',placeholderTe:'మీ పూర్తి పేరు'};
 const document={baseURI,documentElement:{lang:'en'},querySelector(s){assert(s.startsWith('#')&&dom[s.slice(1)],'Unknown selector '+s);return dom[s.slice(1)]},querySelectorAll(s){return ({'[data-en][data-te]':[bilingual],'[data-placeholder-en]':[placeholder],'[data-aria-en]':[aria]})[s]||[]},addEventListener(k,fn){events[k]=fn},body:{appendChild(el){this.temp=el}},createElement(){return new El('clipboard-field')},execCommand(){copyAttempt=true;return copyFallback&&selectionFocused},createRange(){return {selectNodeContents(){manualSelected=true}}}};
 const location={set href(x){nav.push(x)},get href(){return nav.at(-1)||''}};
 const localStorage={getItem(){if(storageBlocked)throw Error('storage blocked');return store['clinic-language']||savedLang},setItem(k,v){if(storageBlocked)throw Error('storage blocked');store[k]=v}};
 const window={matchMedia(){return{addEventListener(k,f){events.breakpoint=f}}},open(...args){opened.push(args);if(openMode==='throw')throw Error('blocked');return null},getSelection(){return{removeAllRanges(){},addRange(){}}}};
 const navigator={clipboard:clipboardMode==='missing'?undefined:{async writeText(value){if(clipboardMode==='reject')throw Error('denied');clipboard.value=value}}};
 const context=vm.createContext({document,window,location,localStorage,navigator,Date:FakeDate,Intl,URL});
 vm.runInContext(js,context);
 const count=(id,token)=>(dom[id].innerHTML.match(new RegExp(token,'g'))||[]).length;
 const valid=()=>{dom['patient-name'].value='Fictional & తెలుగు';dom.date.value='2026-12-30';dom.time.value='00:30';dom.consent.checked=true;dom['booking-form'].reportValidity=()=>true};
 const synthetic=(attr,value)=>({dataset:{[attr]:value},closest(){return this}});
 return {dom,document,events,window,store,opened,nav,focus,clipboard,bilingual,aria,placeholder,count,valid,synthetic,manualSelected:()=>manualSelected,copyAttempt:()=>copyAttempt};
}
(async()=>{
 const q=init();const d=q.dom;
 check('English initialization, 8 therapies, three specialty cards, India midnight date minimum',()=>{assert.equal(q.document.documentElement.lang,'en');assert.equal(q.count('treatment-grid','class="therapy-card"'),8);assert.equal(q.count('special-grid','class="special-card"'),3);assert.equal(d.date.min,'2026-12-30');assert.equal(d.date.value,d.date.min);assert(!d['whatsapp-book'].disabled&&!d['email-book'].disabled)});
 await d['more-therapies'].fire('click');
 check('Expand all 16 therapies',()=>assert.equal(q.count('treatment-grid','class="therapy-card"'),16));
 await d['more-therapies'].fire('click');
 check('Collapse list and scroll to treatments',()=>{assert.equal(q.count('treatment-grid','class="therapy-card"'),8);assert(d.treatments.scrolled)});
 for(const [cat,n] of [['pain',5],['wellness',6],['special',5],['all',8]]){
   await d.filters.fire('click',{target:q.synthetic('cat',cat)});
   check('Filter '+cat+' and retain keyboard focus',()=>{assert.equal(q.count('treatment-grid','class="therapy-card"'),n);assert.equal(q.focus.at(-1),'[data-cat="'+cat+'"]')})
 }
 for(let i=0;i<16;i++){await d['treatment-grid'].fire('click',{target:q.synthetic('therapy',String(i))});assert(d['therapy-dialog'].open&&d['dialog-content'].innerHTML.includes('therapy-dialog-heading'));await d['close-dialog'].fire('click');assert(!d['therapy-dialog'].open)}
 check('All 16 therapy detail dialogs open and close',()=>{});
 for(let i=0;i<3;i++){await d['special-grid'].fire('click',{target:q.synthetic('special',String(i))});assert(d['therapy-dialog'].open);await d['dialog-book'].fire('click');assert(!d['therapy-dialog'].open)}
 check('All 3 specialty dialogs and consultation links',()=>{});
 for(let i=0;i<3;i++){await d['care-tabs'].fire('click',{target:q.synthetic('guide',String(i))});assert.equal(q.count('care-content','class="guide-panel '),2);assert.equal(q.focus.at(-1),'[data-guide="'+i+'"]')}
 check('All patient-guide tabs and keyboard focus',()=>{});
 await d.menu.fire('click');check('Mobile menu opens and exposes state',()=>assert.equal(d.menu.attrs['aria-expanded'],'true'));
 q.events.keydown({key:'Escape'});check('Escape closes mobile menu and returns focus',()=>{assert.equal(d.menu.attrs['aria-expanded'],'false');assert.equal(q.focus.at(-1),'menu')});
 await d.menu.fire('click');q.events.click({target:d.contact});check('Outside click closes navigation',()=>assert.equal(d.menu.attrs['aria-expanded'],'false'));
 await d.menu.fire('click');q.events.breakpoint();check('Breakpoint change closes mobile menu',()=>assert.equal(d.menu.attrs['aria-expanded'],'false'));
 await d.menu.fire('click');await d.nav.fire('click',{target:{closest:()=>true}});check('Navigation link collapses mobile menu',()=>assert.equal(d.menu.attrs['aria-expanded'],'false'));
 q.valid();await d['email-book'].fire('click');
 check('Valid English email draft, correct recipient, real CRLF, URL encoding, no actual navigation',()=>{const u=new URL(q.nav.at(-1));assert.equal(u.pathname,email);assert.equal(u.protocol,'mailto:');assert(u.searchParams.get('subject').includes('Appointment request'));assert(u.searchParams.get('body').includes('Fictional & తెలుగు'));assert(u.searchParams.get('body').includes('\r\n'));assert(u.searchParams.get('body').includes('12:30 AM IST'));assert.equal(d['booking-draft-link'].href,q.nav.at(-1));assert(!d['booking-draft-link'].hidden);assert(d['booking-status'].textContent.includes('Nothing has been sent'))});
 await d['booking-form'].fire('submit');
 check('Valid WhatsApp flow: exact clinic number, same fictional data, blocked popup retry fallback',()=>{const u=new URL(q.opened.at(-1)[0]);assert.equal(u.origin,'https://wa.me');assert.equal(u.pathname,'/918688263773');assert(u.searchParams.get('text').includes('Fictional & తెలుగు'));assert.equal(d['booking-draft-link'].href,q.opened.at(-1)[0]);assert.equal(d['booking-draft-link'].target,'_blank')});
 await d.time.fire('input');check('Editing appointment invalidates stale draft',()=>{assert(d['booking-draft-link'].hidden);assert(!d['booking-draft-link'].href)});
 const cases=[['blank name',()=>{d['patient-name'].value='   '},'patient-name'],['overlength name',()=>{d['patient-name'].value='X'.repeat(81)},'patient-name'],['missing date',()=>{d.date.value=''},'date'],['past date',()=>{d.date.value='2026-12-29'},'date'],['invalid calendar day',()=>{d.date.value='2027-02-30'},'date'],['unsupported extended year',()=>{d.date.value='10000-01-01'},'date'],['missing time',()=>{d.time.value=''},'time'],['invalid time',()=>{d.time.value='25:00'},'time'],['past time today (IST)',()=>{d.time.value='00:05'},'time'],['time equal to now',()=>{d.time.value='00:10'},'time'],['unchecked consent',()=>{d.consent.checked=false},'consent']];
 for(const [name,edit,id] of cases){q.valid();edit();const prev=q.nav.length+q.opened.length;await d['email-book'].fire('click');await d['booking-form'].fire('submit');check('Both flows reject '+name,()=>{assert.equal(q.nav.length+q.opened.length,prev);assert(d[id].err);assert(d['booking-draft-link'].hidden)})}
 q.valid();d['booking-form'].reportValidity=()=>false;const prev=q.nav.length+q.opened.length;await d['email-book'].fire('click');check('Native invalid form does not create draft',()=>assert.equal(q.nav.length+q.opened.length,prev));
 q.valid();await d.lang.fire('click');
 check('Telugu translation, input state retained, accessibility label & stored language',()=>{assert.equal(q.document.documentElement.lang,'te');assert.equal(q.bilingual.textContent,'చికిత్సలు');assert.equal(q.aria.attrs['aria-label'],'తెలుగు లేబుల్');assert.equal(q.placeholder.placeholder,'మీ పూర్తి పేరు');assert.equal(q.store['clinic-language'],'te');assert.equal(d['patient-name'].value,'Fictional & తెలుగు');assert(d['booking-draft-link'].hidden)});
 await d['email-book'].fire('click');check('Telugu email draft retains exact recipient and Telugu message',()=>{const u=new URL(q.nav.at(-1));assert.equal(u.pathname,email);assert(u.searchParams.get('body').includes('రోగి పేరు'));assert(u.searchParams.get('subject').includes('అపాయింట్‌మెంట్'))});
 await d['booking-form'].fire('submit');check('Telugu WhatsApp message and recipient',()=>{const u=new URL(q.opened.at(-1)[0]);assert.equal(u.pathname,'/918688263773');assert(u.searchParams.get('text').includes('అనుకూల తేదీ'))});
 await d.lang.fire('click');check('Switch back to English restores translation and clears draft',()=>{assert.equal(q.document.documentElement.lang,'en');assert(d['booking-draft-link'].hidden)});
 check('Stored preference loads on subsequent visit; blocked storage fails safely',()=>{assert.equal(init({savedLang:'te'}).document.documentElement.lang,'te');assert.equal(init({storageBlocked:true}).document.documentElement.lang,'en')});
 const throws=init({openMode:'throw'});throws.valid();await throws.dom['booking-form'].fire('submit');check('Thrown launch error still exposes fallback',()=>assert(!throws.dom['booking-draft-link'].hidden));
 await d['copy-website-link'].fire('click');check('Clipboard copies exact public URL without hash and feedback',()=>{assert.equal(q.clipboard.value,canonical);assert(d['copy-link-status'].textContent.includes('Link copied'))});
 await d.lang.fire('click');await d['copy-website-link'].fire('click');check('Clipboard feedback in Telugu',()=>assert(d['copy-link-status'].textContent.includes('లింక్ కాపీ అయింది')));
 const denied=init({clipboardMode:'reject'});await denied.dom['copy-website-link'].fire('click');check('Clipboard permission denied uses focused textarea fallback',()=>{assert(denied.copyAttempt());assert(denied.dom['copy-link-status'].textContent.includes('Link copied'))});
 const manual=init({clipboardMode:'missing',copyFallback:false});await manual.dom['copy-website-link'].fire('click');check('Unavailable clipboard shows manual selection and no false success',()=>{assert(manual.manualSelected());assert(manual.dom['copy-link-status'].textContent.includes('Copy is unavailable'))});
 for(const [pageUrl,expected] of [
  ['https://example.github.io/kerala-ayurveda/','https://example.github.io/kerala-ayurveda/'],
  ['https://example.github.io/kerala-ayurveda/index.html?from=sample#care','https://example.github.io/kerala-ayurveda/'],
  ['https://example.github.io/','https://example.github.io/'],
  ['https://example.github.io/index.html#contact','https://example.github.io/'],
  ['https://clinic.example/nested/project/?a=1#website-link','https://clinic.example/nested/project/']
 ]){
   const site=init({baseURI:pageUrl});await site.dom['copy-website-link'].fire('click');
   check('Self-share URL from '+pageUrl,()=>{
     assert.equal(site.dom['clinic-website-url'].getAttribute('href'),expected);
     assert.equal(site.dom['clinic-website-url'].textContent,expected);
     assert.equal(site.clipboard.value,expected);assert(!site.dom['copy-website-link'].disabled);
   });
 }
 const offline=init({baseURI:'file:///sample-export/index.html'});
 await offline.dom['copy-website-link'].fire('click');
 check('File-only preview cannot copy or expose a local file URL',()=>{
   assert(offline.dom['copy-website-link'].disabled);
   assert(!offline.dom['clinic-website-url'].getAttribute('href'));
   assert(!offline.clipboard.value);
 });
 await offline.dom.lang.fire('click');
 check('Offline no-link message is translated in Telugu',()=>{
   assert(offline.dom['clinic-website-url'].textContent.includes('హోస్ట్'));
   assert(offline.dom['copy-website-link'].disabled);
 });
 console.log('Completed '+checks+' interaction checks, plus static assertions. All external launches were mocks; no real messages sent.');
})().catch(e=>{console.error(e);process.exitCode=1});
