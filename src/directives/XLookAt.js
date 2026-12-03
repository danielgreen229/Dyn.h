import mouseMoveDirective from './mouseMoveDirective.js';

export default mouseMoveDirective((el, binding, event) => {
  const left = el.getBoundingClientRect().left;
  el.classList.toggle('img-rotated-scale', event.pageX > left);
}, () => document.body);
