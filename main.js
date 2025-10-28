import { initRouter } from './router.js';
import { showToast } from './utils.js';

initRouter();

// Exemplo de evento global (apenas demonstração)
window.addEventListener('load', ()=>{
  showToast('SPA carregada com sucesso.');
});