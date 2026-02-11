(function(){
  const nav = document.getElementById('pillNav');
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll(){
    const y = window.scrollY;
    if(!ticking){
      window.requestAnimationFrame(()=>{
        if(y > lastY && y > 50){
          nav.classList.add('nav-hidden');
        } else {
          nav.classList.remove('nav-hidden');
        }
        lastY = y;
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});

  // Smooth scroll for internal anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href && href.startsWith('#') && href.length>1){
        const target = document.querySelector(href);
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth', block:'start'});
        }
      }
    });
  });

  // Mobile overlay
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('mobileOverlay');
  const overlayClose = document.getElementById('overlayClose');

  function openOverlay(){
    overlay.setAttribute('aria-hidden','false');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
  }
  function closeOverlay(){
    overlay.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }

  if(hamburger) hamburger.addEventListener('click', openOverlay);
  if(overlayClose) overlayClose.addEventListener('click', closeOverlay);
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) closeOverlay(); });

  // set year
  const yEl = document.getElementById('year');
  if(yEl) yEl.textContent = new Date().getFullYear();

  // Appointment modal
  const openers = document.querySelectorAll('.open-appointment');
  const modal = document.getElementById('appointmentModal');
  const modalCloseBtns = modal ? modal.querySelectorAll('[data-close], .modal-close') : [];
  const form = document.getElementById('appointmentForm');
  const formMessage = document.getElementById('formMessage');

  function openModal(){
    if(!modal) return;
    modal.setAttribute('aria-hidden','false');
    document.documentElement.style.overflow='hidden';
    // focus first input
    const first = modal.querySelector('input, textarea, button');
    if(first) first.focus();
  }
  function closeModal(){
    if(!modal) return;
    modal.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow='';
    formMessage.textContent='';
    form && form.reset();
  }

  openers.forEach(btn=> btn.addEventListener('click', (e)=>{ e.preventDefault(); openModal(); }));
  modalCloseBtns.forEach(b=> b.addEventListener('click', (e)=>{ e.preventDefault(); closeModal(); }));
  // close when clicking backdrop
  if(modal){ modal.addEventListener('click', (e)=>{ if(e.target.classList.contains('modal-backdrop') || e.target.dataset.close==='true') closeModal(); }); }
  // close on ESC
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeModal(); });

  // simple validation
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      let ok = true;
      const name = form.elements['name'];
      const email = form.elements['email'];
      const phone = form.elements['phone'];
      const reason = form.elements['reason'];
      const consent = form.elements['consent'];

      // clear previous errors
      form.querySelectorAll('.error').forEach(el=>el.textContent='');

      if(!name.value.trim()){ ok=false; name.nextElementSibling && (name.nextElementSibling.textContent='Please enter your name'); }
      if(!email.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)){ ok=false; email.nextElementSibling && (email.nextElementSibling.textContent='Please provide a valid email'); }
      if(!phone.value.trim() || !/\d{7,}/.test(phone.value.replace(/[^0-9]/g,''))){ ok=false; phone.nextElementSibling && (phone.nextElementSibling.textContent='Please provide a valid phone number'); }
      if(!reason.value.trim()){ ok=false; reason.nextElementSibling && (reason.nextElementSibling.textContent='Please state a brief reason'); }
      if(!consent.checked){ ok=false; /* show a form-level message */ }

      if(!consent.checked){
        formMessage.textContent='Please confirm consent to be contacted.';
        formMessage.style.color='#b00020';
      } else {
        formMessage.textContent='';
      }

      if(!ok) return;

      // pretend to submit (no backend). show success message
      formMessage.style.color='var(--sage)';
      formMessage.textContent='Request submitted — we will contact you within 48 hours.';
      setTimeout(()=>{ closeModal(); }, 1600);
    });
  }

})();
