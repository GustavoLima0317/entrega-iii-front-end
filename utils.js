export const $ = (sel, root=document) => root.querySelector(sel);
export const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];
export const el = (tag, props={}) => Object.assign(document.createElement(tag), props);

export function showToast(msg, ms=2500){
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'), ms);
}