let tl = gsap.timeline();

tl.from('.reld', {
  y: -80,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

tl.from('#nav h2', {
  y: -50,
  opacity: 0,
  stagger: 0.2,
  duration: 0.6,
  ease: "power2.out"
}, "-=0.5");

tl.from('#over1 h1', {
  y: 100,
  opacity: 0,
  duration: 1,
  ease: "power4.out"
});

tl.from('#over1 h2', {
  scale: 0,
  opacity: 0,
  duration: 0.5
});

tl.from('#over2', {
  opacity: 0,
  y: 30,
  duration: 0.7
});