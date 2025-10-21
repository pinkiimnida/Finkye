// Fill year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Smooth scroll + active nav
    const navlinks = document.querySelectorAll('.navlink');
    navlinks.forEach(l=>{
      l.addEventListener('click', (e)=>{
        e.preventDefault();
        document.querySelectorAll('.navlink').forEach(x=>x.classList.remove('active'));
        l.classList.add('active');
        const target = document.querySelector(l.getAttribute('href'));
        target.scrollIntoView({behavior:'smooth', block:'start'});
      });
    });

    // Intersection reveal
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('visible');
        }
      });
    },{threshold:0.12});
    document.querySelectorAll('.reveal').forEach(s=>observer.observe(s));

    // update active nav on scroll (basic)
    const sections = document.querySelectorAll('main section');
    window.addEventListener('scroll', ()=>{
      let current = '';
      sections.forEach(sec=>{
        const rect = sec.getBoundingClientRect();
        if(rect.top <= 120 && rect.bottom > 120) current = '#'+sec.id;
      });
      if(current){
        document.querySelectorAll('.navlink').forEach(a=>a.classList.toggle('active', a.getAttribute('href') === current));
      }
    });


    /*FOR CAROUSEL*/
    const slides = document.querySelector('.slides');
const slideItems = document.querySelectorAll('.slide');
let index = 0;

/* 🔁 Move to next slide */
function showSlide() {
  index++;
  if (index >= slideItems.length) index = 0;
  slides.style.transform = `translateX(-${index * 100}%)`;
}

/* Auto-slide every 4 seconds */
let autoSlide = setInterval(showSlide, 4000);

/* Manual navigation */
document.querySelector('.next').addEventListener('click', () => {
  showSlide();
  resetTimer();
});

document.querySelector('.prev').addEventListener('click', () => {
  index--;
  if (index < 0) index = slideItems.length - 1;
  slides.style.transform = `translateX(-${index * 100}%)`;
  resetTimer();
});

/* Reset timer after manual navigation */
function resetTimer() {
  clearInterval(autoSlide);
  autoSlide = setInterval(showSlide, 4000);
}


  document.querySelectorAll('.project-card').forEach(card => {
    const imgUrl = card.getAttribute('data-img');
    card.style.setProperty('--bg-url', `url(${imgUrl})`);
    card.style.backgroundImage = `url(${imgUrl})`;
    card.querySelector('::before')?.style?.setProperty('background-image', `url(${imgUrl})`);
  });

  /*FOR PROJECTS*/
    function showProject(id) {
    document.querySelectorAll('.project-details').forEach(el => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo({ top: document.getElementById(id).offsetTop - 50, behavior: 'smooth' });
  }

    /*FOR RESUME */
    function toggleResume() {
  const card = document.getElementById('resumeCard');
  card.style.display = (card.style.display === "none") ? "block" : "none";
}


    