import mouseMoveDirective from './mouseMoveDirective.js';

export default mouseMoveDirective((el, binding, event) => {
  el.style.transform = `translate(${event.x / binding.value}px, ${event.y / binding.value}px)`;
});
