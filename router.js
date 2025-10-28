import { Home, Projetos, Contato, Sobre } from './templates.js';
import { onContatoMounted, onProjetosMounted } from './screens.js';

const routes = {
  '/home': { view: Home, mount: null },
  '/projetos': { view: Projetos, mount: onProjetosMounted },
  '/contato': { view: Contato, mount: onContatoMounted },
  '/sobre': { view: Sobre, mount: null }
};

export function router(){
  const hash = location.hash.replace('#','') || '/home';
  const { view, mount } = routes[hash] || routes['/home'];
  const app = document.getElementById('app');
  app.innerHTML = view();
  if (typeof mount === 'function') mount(app);
}

export function initRouter(){
  window.addEventListener('hashchange', router);
  router();
}