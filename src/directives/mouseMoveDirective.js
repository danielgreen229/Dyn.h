export default function mouseMoveDirective(onMove, getTarget = () => document) {
  const subscriptions = new WeakMap();

  return {
    mounted(el, binding) {
      const target = getTarget();
      const listener = (event) => onMove(el, binding, event);
      target.addEventListener('mousemove', listener);
      subscriptions.set(el, { target, listener });
    },
    unmounted(el) {
      const { target, listener } = subscriptions.get(el);
      target.removeEventListener('mousemove', listener);
      subscriptions.delete(el);
    },
  };
}
