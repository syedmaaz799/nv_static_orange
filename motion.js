(() => {
 const one = s=>document.querySelector(s);
 const all = s=>Array.from(document.querySelectorAll(s));
 const gs=window.gsap, reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const motion=()=>!!gs && !reduce.matches;
 const mod=one('.try'), name=one('.try b'), faces=all('.frame'), wait=one('#waiting');
 const live=one('#demostatus');
 const icons=one('#step-icons').content;
 const order={career:['telegram','n8n','googlesheets'],lead:['gmail','n8n','googlecalendar'],book:['googledrive','openai','googlesheets']};
 let running, diagram, idle;
 function ready(){
   running?.kill();running=null;
   one('.lamp').style.opacity='1';wait.style.opacity='1';faces.forEach(f=>f.style.opacity='0');
   mod.removeAttribute('aria-pressed');name.textContent='Run scheduling demo';live.textContent='';
 }
 function animateDemo(){
  if(running?.isActive()){ready();return}
  if(!motion()){
   const ix=faces.findIndex(f=>f.style.opacity==='1');
   if(ix===2){ready();return}
   wait.style.opacity='0';faces.forEach((f,i)=>f.style.opacity=i===ix+1?'1':'0');
   live.textContent=faces[ix+1].textContent;
   name.textContent=ix===1?'Reset demo':'Next step';return
  }
  mod.setAttribute('aria-pressed','true');name.textContent='Stop demo';
  gs.set(faces,{opacity:0});
  running=gs.timeline({onComplete:ready});
  running.to(wait,{duration:.16,opacity:0});
  faces.forEach((face,i)=>{
    running.call(()=>live.textContent=Array.from(face.querySelectorAll('text')).map(t=>t.textContent).join('. '))
    .fromTo(face,{y:16,opacity:0},{y:0,opacity:1,duration:.25,ease:'power2.out'})
    .fromTo('.lamp',{opacity:0},{duration:.12,opacity:1,repeat:2,yoyo:true},'<')
    .to(face,{opacity:0,duration:.17,delay:i===2?1.85:1.28});
  });
  running.to(wait,{opacity:1,duration:.22})
 }
 mod.addEventListener('click',animateDemo);
 one('.machine').addEventListener('click',animateDemo);
 reduce.addEventListener('change',ready);
 function pulse(){
   diagram?.kill();if(!motion())return;
   gs.set('.wire i',{opacity:0});gs.set('.node',{y:0});
   diagram=gs.timeline();
   all('.node').forEach((n,i)=>{
    diagram.to(n,{y:-5,duration:.115,yoyo:true,repeat:1,ease:'power1.out'});
    if(i!==2)diagram.fromTo(all('.wire i')[i],{opacity:1,left:0},{left:'96%',duration:.28,ease:'power1.inOut',immediateRender:false},'-=.12')
      .set(all('.wire i')[i],{opacity:0});
   });
 }
 document.addEventListener('switchproject',e=>{
   all('.node').forEach((node,i)=>node.replaceChildren(icons.querySelector('.'+order[e.detail][i]).cloneNode(true)));
   if(motion())gs.fromTo('#labbody>*',{opacity:.1,y:8},{opacity:1,y:0,duration:.32,stagger:.05,overwrite:true,clearProps:'transform,opacity'});
   pulse();
 });
 document.addEventListener('simulate',()=>{
   pulse();
   if(motion())gs.from('.result>*',{opacity:0,y:8,stagger:.055,duration:.26,clearProps:'all'});
 });
 document.addEventListener('filterprojects',()=>{
   if(motion())gs.fromTo('.catalogue li:not([hidden]),.guidance p:not([hidden])',{opacity:.2,y:8},{opacity:1,y:0,duration:.29,stagger:.035,overwrite:true,clearProps:'transform,opacity'});
 });
 document.addEventListener('openfile',()=>{
   if(motion())gs.fromTo('.insert article:not([hidden])',{y:10,opacity:.27},{y:0,opacity:1,duration:.32,ease:'power2.out',overwrite:true,clearProps:'transform,opacity'});
 });
 if(!gs)return;
 if(window.ScrollTrigger)gs.registerPlugin(ScrollTrigger);
 const mm=gs.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const intro=gs.timeline({defaults:{ease:'power3.out'}});
   intro.from('.row>span',{yPercent:96,duration:.72,stagger:.085})
    .from('.machine',{y:26,opacity:.3,duration:.7},0)
    .from('.draft i',{scale:0,stagger:.05,duration:.32},.18)
    .from('.robot',{opacity:0,scaleY:.045,svgOrigin:'390 230',duration:.39,ease:'back.out(1.65)'},.38)
    .from('.twinkle',{opacity:0,duration:.3},.51)
    .from('.row i',{scale:0,rotate:-40,duration:.38,ease:'back.out(2)'},.61);
   idle=gs.timeline({delay:1.12});
   idle.to('#eyes',{scaleY:.09,transformOrigin:'50% 50%',duration:.085,yoyo:true,repeat:1})
       .to('.robot',{y:-12,duration:.66,yoyo:true,repeat:1,ease:'sine.inOut'},.25)
       .to('.twinkle',{opacity:.32,duration:.45,yoyo:true,repeat:3},.14);
   const move=e=>{
    if(e.pointerType!=='mouse'||running)return;
    const r=one('.machine').getBoundingClientRect();
    gs.to('#eyes',{x:gs.utils.clamp(-20,20,(e.clientX-r.left-r.width*.43)*.085),y:gs.utils.clamp(-9,9,(e.clientY-r.top-r.height*.45)*.05),duration:.26,overwrite:'auto'});
   };
   const blink=()=>gs.to('#eyes',{scaleY:.12,transformOrigin:'50% 50%',repeat:1,yoyo:true,duration:.085});
   one('.hero').addEventListener('pointermove',move);
   mod.addEventListener('pointerenter',blink);
   if(window.ScrollTrigger){
    gs.fromTo('.draft',{yPercent:0},{yPercent:-4,ease:'none',scrollTrigger:{trigger:'.art',start:'top 20%',end:'bottom top',scrub:.5}});
    gs.from('.toolstrip li',{y:12,opacity:.4,duration:.42,stagger:.064,ease:'power3.out',scrollTrigger:{trigger:'.toolstrip',start:'top 96%',once:true}});
    gs.fromTo('.paper',{y:-130},{y:0,duration:.75,ease:'power2.out',scrollTrigger:{trigger:'.printer',start:'top 95%',once:true}});
    gs.from('.folder',{rotation:3,y:24,duration:.75,ease:'power2.out',scrollTrigger:{trigger:'.portfolio',start:'top 80%',once:true},clearProps:'transform'});
    gs.from('.meter i',{scaleX:0,stagger:.3,duration:.48,ease:'power2.out',scrollTrigger:{trigger:'.bill',start:'top 86%',once:true}});
    ScrollTrigger.create({trigger:'.route',start:'center 90%',onEnter:pulse,once:true});
   }
   return ()=>{one('.hero').removeEventListener('pointermove',move);mod.removeEventListener('pointerenter',blink);diagram?.kill();gs.set('.wire i,.node',{clearProps:'all'})};
 });
 all('details').forEach(d=>d.addEventListener('toggle',()=>{
   if(d.open && motion())gs.fromTo(d.children[1],{y:-8,opacity:.35},{y:0,opacity:1,duration:.25,overwrite:true,clearProps:'transform,opacity'});
   window.ScrollTrigger?.refresh();
 }));
})();
