const $=s=>document.querySelector(s);
const nav=$('nav'),burger=$('.hamb');
function menu(state){nav.classList.toggle('open',state);burger.setAttribute('aria-expanded',String(state))}
burger.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!burger.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});
const links=[...nav.querySelectorAll('a')];
let lock=false;
function highlight(){
 const active=links.filter(l=>$(l.hash).getBoundingClientRect().top<window.innerHeight*.29).pop()||links[0];
 links.forEach(l=>l===active?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'));lock=false;
}
window.addEventListener('scroll',()=>{if(!lock){lock=true;requestAnimationFrame(highlight)}},{passive:true});
highlight();
const samples={
career:{
 desc:'Your Telegram bot searches for roles, saves them to a sheet and tracks your applications. Try a search, then mark a role as applied.',
 label:'Message to your bot',tasks:['Analyst jobs in Hyderabad','Remote automation jobs','AI internships in Bengaluru'],
 action:'Find sample jobs',rows:[['Data Analyst · Madhapur','Reporting Analyst · Gachibowli','BI Analyst · Hitech City'],['n8n Workflow Builder · Remote','Automation Specialist · Remote'],['AI Product Intern · Bengaluru','Applied AI Intern · Bengaluru']],
 show(i){let rows=this.rows[i];return '<strong>'+rows.length+' roles saved to your sample sheet</strong><p>Tick a role to mark it as applied.</p>'+rows.map((s,j)=>'<label><input type="checkbox" value="'+i+'-'+j+'" '+(applied.has(i+'-'+j)?'checked':'')+'>'+s+'</label>').join('')+'<p id="tracker"></p>'}
},
lead:{
 desc:'An n8n workflow reads a request, logs it and checks whether there’s enough information to book a meeting.',
 label:'Incoming enquiry',tasks:['Demo for 20, Tue 11 am','Please send pricing','Team training, no date'],
 action:'Run sample workflow',
 show(i){return '<strong>'+['Ready to schedule','Send information','Ask for availability'][i]+'</strong><ol><li>Enquiry recorded in the sample sales sheet.</li><li>'+['Calendar checked. Tuesday at 11 am IST is free.','No meeting requested. Skip the calendar.','No date supplied. Keep the calendar clear.'][i]+'</li></ol><p><b>Draft email</b></p><p>'+['Your team demo is set for Tuesday at 11 am IST. Please share this invitation with the other 19 attendees.','Thanks for your interest. How many learners should we include in the quote?','Which days and times suit your team? I’ll check the calendar for a match.'][i]+'</p>'}
},
book:{
 desc:'A retrieval agent checks a sample BrightBrew handbook before replying. Try the parking question to see how it handles missing information.',
 label:'Ask the handbook',tasks:['Where do I upload expenses?','Who approves shift swaps?','Is parking reimbursed?'],
 action:'Check sample handbook',
 show(i){return '<strong>'+['Upload receipts to the Finance folder in Drive.','Ask your shift supervisor for approval first.','I couldn’t find a parking policy. Please check with Finance.'][i]+'</strong><p>'+['Source · Expenses, §2','Source · Scheduling, §4','No supporting passage found.'][i]+'</p>'+ (i===2?'':'<p>“'+['Save each receipt to the shared Finance folder in Google Drive.','A shift supervisor must approve all swaps before the rota changes.'][i]+'”</p>')}
}};
const applied=new Set();
const buttons=[...document.querySelectorAll('[data-id]')];
function tracker(){
 const boxes=[...document.querySelectorAll('.result input')];
 if(boxes.length)$('#tracker').textContent='Applied · '+boxes.filter(b=>b.checked).length+' of '+boxes.length+' saved roles';
}
function render(id){
 const data=samples[id], item=buttons.find(b=>b.dataset.id===id);
 $('#labname').textContent=item.textContent;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===item)));
 $('#labbody').innerHTML='<p>'+data.desc+'</p><form><label for="task">'+data.label+'</label><select id="task">'+data.tasks.map(t=>'<option>'+t+'</option>').join('')+'</select><button class="btn run" type="submit">'+data.action+'</button></form><div class="result" aria-live="polite"></div>';
 const res=$('.result');
 $('#task').onchange=()=>res.replaceChildren();
 $('#labbody form').onsubmit=e=>{e.preventDefault();res.innerHTML=data.show($('#task').selectedIndex);tracker();document.dispatchEvent(new Event("simulate"));if(res.getBoundingClientRect().bottom>innerHeight-90)res.scrollIntoView({block:'center'})};
 res.onchange=e=>{let b=e.target;b.checked?applied.add(b.value):applied.delete(b.value);tracker()};
}
buttons.forEach(b=>b.onclick=()=>{render(b.dataset.id);document.dispatchEvent(new CustomEvent("switchproject",{detail:b.dataset.id}));if(innerWidth<=760)$('#lab').scrollIntoView({block:'center'})});
render('career');
const bookBar=$('.mobilebar');
function adjustBar(){
 bookBar.hidden=$('.actions').getBoundingClientRect().bottom>$('header').getBoundingClientRect().bottom;
}
window.addEventListener('resize',adjustBar);
window.addEventListener('scroll',adjustBar,{passive:true});
adjustBar();

// Each view recommends builds from the same four weeks.
const filters=[...document.querySelectorAll('[data-audience]')];
const exercises=[...document.querySelectorAll('[data-match]')];
const notes=[...document.querySelectorAll('[data-for]')];
const updateLayout=()=>window.ScrollTrigger?.refresh();
filters.forEach(button=>button.addEventListener('click',()=>{
 const key=button.dataset.audience;
 if(button.getAttribute('aria-pressed')==='true')return;
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 notes.forEach(n=>n.hidden=n.dataset.for!==key);
 exercises.forEach(li=>li.hidden=key!=='all'&&!li.dataset.match.split(' ').includes(key));
 updateLayout();
 document.dispatchEvent(new Event('filterprojects'));
}));
const fileTabs=[...document.querySelectorAll('.tabs button')];
fileTabs.forEach((button,i)=>button.addEventListener('click',()=>{
 if(button.getAttribute('aria-pressed')==='true')return;
 fileTabs.forEach(b=>{
   b.setAttribute('aria-pressed',String(button===b));
   document.getElementById(b.getAttribute('aria-controls')).hidden=b!==button;
 });
 $('.filecount').textContent=(i+1)+' / '+fileTabs.length;
 document.dispatchEvent(new Event('openfile'));
}));
const faqList=$('#faq .accordion');
const faqItems=[...faqList.querySelectorAll('details')].slice(6);
if(faqItems.length){
 const more=document.createElement('button');
 more.className='showfaq';
 function setMore(open){
  faqItems.forEach(d=>d.hidden=!open);
  more.textContent=open?'Show fewer questions':'Show '+faqItems.length+' more questions';
  more.setAttribute('aria-expanded',String(open));
 }
 setMore(false);
 faqList.append(more);
 more.onclick=()=>{
  const open=more.getAttribute('aria-expanded')==='false';
  setMore(open);
  const focus=open?faqItems[0].querySelector('summary'):more;
  focus.focus({preventScroll:true});
  focus.scrollIntoView({block:'nearest'});
  updateLayout();
 };
}
