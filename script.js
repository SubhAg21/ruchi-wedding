const intro=document.getElementById('intro');
const openButton=document.getElementById('open-invite');
const site=document.getElementById('website');
const bg=document.getElementById('background-audio');
const eventAudio=document.getElementById('event-audio');
const modal=document.getElementById('event-modal');
const closeButton=document.querySelector('.modal-close');
let activeEvent=null, bgWasPlaying=false;

const events={
 'shubh-lagan':{title:'Shubh Lagan',date:'9 December 2026 · 10:00 AM',venue:'Family Residence, Agra',song:'audio/shubh-lagan.mp3'},
 'sangeet':{title:'Sangeet & Dinner',date:'9 December 2026 · 6:00 PM',venue:'Family Residence, Agra',song:'audio/sangeet-dinner.mp3'},
 'haldi':{title:'Haldi Ceremony',date:'11 December 2026 · 1:00 PM',venue:'Shri Goverdhan Garden, Mathura',song:'audio/haldi.mp3'},
 'baraat':{title:'Baraat Reception',date:'11 December 2026 · 8:00 PM',venue:'Shri Goverdhan Garden, Mathura',song:'audio/baraat.mp3'},
 'pheras':{title:'Wedding Pheras',date:'12 December 2026 · 4:00 AM',venue:'Shri Goverdhan Garden, Mathura',song:'audio/pheras.mp3'},
 'vidaai':{title:'Vidaai',date:'12 December 2026 · Early Morning',venue:'Shri Goverdhan Garden, Mathura',song:'audio/vidaai.mp3'}
};
openButton.addEventListener('click',async()=>{
 intro.classList.add('opened');
 setTimeout(()=>{intro.style.display='none';site.classList.remove('hidden');initScrollReveals();},1900);
 bg.volume=.42; try{await bg.play()}catch(e){console.info('Add audio/background.mp3 to enable background music.')}
});
function showModal(key){
 const item=events[key]; if(!item)return;
 activeEvent=key; bgWasPlaying=!bg.paused;
 if(bgWasPlaying)bg.pause();
 eventAudio.pause();eventAudio.currentTime=0;eventAudio.src=item.song;
 document.getElementById('modal-title').textContent=item.title;
 document.getElementById('modal-date').textContent=item.date;
 document.getElementById('modal-venue').textContent=item.venue;
 modal.classList.add('show');modal.setAttribute('aria-hidden','false');
 eventAudio.volume=.8;eventAudio.play().catch(()=>console.info('Add the event MP3 file to the audio folder.'));
}
function hideModal(){
 if(!modal.classList.contains('show'))return;
 modal.classList.remove('show');modal.setAttribute('aria-hidden','true');
 eventAudio.pause();eventAudio.currentTime=0;eventAudio.removeAttribute('src');eventAudio.load();
 activeEvent=null;
 if(bgWasPlaying)bg.play().catch(()=>{});bgWasPlaying=false;
}
document.querySelectorAll('.event-card').forEach(card=>card.addEventListener('click',()=>showModal(card.dataset.event)));
closeButton.addEventListener('click',hideModal);
modal.querySelector('.modal-backdrop').addEventListener('click',hideModal);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideModal()});
document.getElementById('share-button').addEventListener('click',async()=>{
 const shareData={title:'Ruchi & Amit – Wedding Invitation',text:'Join us to celebrate the wedding of Ruchi & Amit on 11 December 2026!',url:location.href};
 if(navigator.share){try{await navigator.share(shareData)}catch(e){}}else{try{await navigator.clipboard.writeText(shareData.text+' '+shareData.url);alert('Invitation text copied!')}catch(e){alert(shareData.text)}}
});
function initScrollReveals(){
  const selectors=[
    '.section > .eyebrow','.section > .section-title','.section > .section-subtitle',
    '.section > .ornament','.section > .invite-copy','.section > .signature',
    '.couple-grid','.person-card','.photo-note','.event-grid','.event-card',
    '.gallery-grid','.gallery-grid img','.family-grid','.family-grid > div',
    '.map-links','.map-links a','.venue-address','.map-note',
    '.blessings > p','.blessings > button'
  ];
  document.querySelectorAll(selectors.join(',')).forEach(el=>el.classList.add('reveal'));
  const items=[...document.querySelectorAll('#website .reveal')];
  if(!('IntersectionObserver' in window)){items.forEach(el=>el.classList.add('visible'));return;}
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    });
  },{threshold:.14,rootMargin:'0px 0px -45px 0px'});
  items.forEach((el,index)=>{
    const parent=el.parentElement;
    const siblings=[...parent.querySelectorAll(':scope > .reveal')];
    const stagger=siblings.indexOf(el);
    el.style.transitionDelay=(Math.max(0,stagger)*95)+'ms';
    observer.observe(el);
  });
}
const petalLayer=document.getElementById('petal-layer');
function makePetal(){const p=document.createElement('span');p.className='petal';p.textContent=['✿','❀','✧','❁'][Math.floor(Math.random()*4)];p.style.left=Math.random()*100+'vw';p.style.fontSize=(12+Math.random()*16)+'px';p.style.animationDuration=(9+Math.random()*9)+'s';petalLayer.appendChild(p);setTimeout(()=>p.remove(),19000)}
setInterval(makePetal,850);
