// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
  anchor.addEventListener("click",function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({behavior:"smooth"});
  });
});

// Theme Toggle
const toggleBtn=document.getElementById("theme-toggle");
const body=document.body;
if(localStorage.getItem("theme")==="dark"){
  body.classList.add("dark");toggleBtn.textContent="☀";
}
toggleBtn.addEventListener("click",()=>{
  body.classList.toggle("dark");
  if(body.classList.contains("dark")){
    toggleBtn.textContent="☀";localStorage.setItem("theme","dark");
  } else {
    toggleBtn.textContent="🌙";localStorage.setItem("theme","light");
  }
});

// Hamburger
const hamburger=document.getElementById("hamburger");
const navMenu=document.getElementById("nav-menu");
hamburger.addEventListener("click",()=>{navMenu.classList.toggle("active");});
document.querySelectorAll("nav a").forEach(link=>{
  link.addEventListener("click",()=>{navMenu.classList.remove("active");});
});

// Typing Animation
const typedText=document.getElementById("typed-text");
const phrases=["Dot Net Developer","ASP.NET Specialist","SQL Server Expert","React JS Learner"];
let i=0,j=0,currentPhrase=[],isDeleting=false;
function loop(){
  typedText.innerHTML=currentPhrase.join("");
  if(!isDeleting && j<=phrases[i].length){currentPhrase.push(phrases[i][j]);j++;}
  if(isDeleting && j<=phrases[i].length){currentPhrase.pop();j--;}
  if(j===phrases[i].length){isDeleting=true;setTimeout(loop,1200);return;}
  if(isDeleting && j===0){isDeleting=false;i=(i+1)%phrases.length;}
  setTimeout(loop,isDeleting?50:120);
}
loop();

// Fade-in scroll
const faders=document.querySelectorAll('.fade-in');
const appearOptions={threshold:0.2};
const appearOnScroll=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    entry.target.classList.add("show");
    observer.unobserve(entry.target);
  });
},appearOptions);
faders.forEach(fader=>appearOnScroll.observe(fader));

// Contact Section Scroll Animation
const contactSection = document.querySelector('.contact-section');

window.addEventListener('scroll', () => {
  let sectionPos = contactSection.getBoundingClientRect().top;
  let screenPos = window.innerHeight / 1.3;
  if (sectionPos < screenPos) {
    contactSection.classList.add('active');
  }
});