import mouseMoveDirective from './mouseMoveDirective.js';

export default mouseMoveDirective((el, binding, event) => {
  const x = (event.pageX - window.innerWidth / 2) / binding.value;
  const y = (window.innerHeight / 2 - event.pageY) / binding.value;
  el.style.transform = `perspective(10000px) rotateY(${x}deg) rotateX(${y}deg)`;
}, () => document.body);
