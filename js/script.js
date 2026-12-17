(function(){
  // Certificates (edit titles here; images are text only)
  var certs=[
    ['Google Skillshop','Google Ads Search Certification'],
    ['Google Skillshop','Google Analytics Certification'],
    ['Google Skillshop','Google Ads Display Certification'],
    ['Google Skillshop','Google Ads Creative Certification'],
    ['HubSpot','Digital Marketing Certification'],
    ['HubSpot','SEO Certification'],
    ['HubSpot','Social Media Certification'],
    ['HubSpot','Content Marketing Certification'],
    ['HubSpot','Email Marketing Certification']
  ];
  var grid=document.getElementById('certGrid');
  certs.forEach(function(c){
    var col=document.createElement('div');
    col.className='col-sm-6 col-lg-4';
    col.innerHTML='<div class="cert"><i class="bi bi-patch-check"></i><div><small>'+c[0]+'</small><h5>'+c[1]+'</h5></div></div>';
    grid.appendChild(col);
  });

  // Project enlarge
  var pm=new bootstrap.Modal(document.getElementById('projModal'));
  document.querySelectorAll('.project .more').forEach(function(b){b.addEventListener('click',function(){
    var i=document.getElementById('projImg');i.src=b.dataset.src;i.alt=b.dataset.title;
    document.getElementById('projTitle').textContent=b.dataset.title;pm.show()})});

  // Reveal on scroll
  var items=document.querySelectorAll('.section .title,.card-x,.project,.cert,.tl-item,.about-img');
  items.forEach(function(el){el.classList.add('reveal')});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  items.forEach(function(el){io.observe(el)});

  // Counter
  document.querySelectorAll('[data-count]').forEach(function(el){
    var t=+el.dataset.count,v=0,step=setInterval(function(){v++;el.textContent=v;if(v>=t)clearInterval(step)},110);
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-link').forEach(function(a){a.addEventListener('click',function(){
    var m=document.getElementById('menu');if(m.classList.contains('show'))bootstrap.Collapse.getInstance(m).hide()})});

  // Contact form opens the visitor's email app (no backend needed)
  document.getElementById('contactForm').addEventListener('submit',function(e){
    e.preventDefault();
    var n=document.getElementById('cName').value,m=document.getElementById('cMail').value,t=document.getElementById('cMsg').value;
    location.href='mailto:nijaskk2007@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+n)+
      '&body='+encodeURIComponent(t+'\n\nFrom: '+n+' ('+m+')');
  });
  document.getElementById('year').textContent=new Date().getFullYear();
})();
