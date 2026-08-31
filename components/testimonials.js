let currentSlide=0, totalSlides=3, autoTimer;

function goSlide(n){
  currentSlide=((n%totalSlides)+totalSlides)%totalSlides;
  const track=document.getElementById('testiTrack');
  if (track) {
    gsap.to(track,{x:`calc(-${currentSlide*100}% - ${currentSlide*14}px)`,duration:.6,ease:'power3.inOut'});
  }
  document.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('active',i===currentSlide));
  resetAuto();
}

function nextSlide(){goSlide(currentSlide+1);}

function resetAuto(){clearInterval(autoTimer);autoTimer=setInterval(nextSlide,4200);}

function initTestimonials() {
  resetAuto();
  const track=document.getElementById('testiTrack');
  if (!track) return;
  let startX=0;
  track.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;},{passive:true});
  track.addEventListener('touchend',e=>{
    const diff=startX-e.changedTouches[0].clientX;
    if(Math.abs(diff)>40)diff>0?nextSlide():goSlide(currentSlide-1);
  },{passive:true});
}

document.addEventListener('DOMContentLoaded', initTestimonials);
