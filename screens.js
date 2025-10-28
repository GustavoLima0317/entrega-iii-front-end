import { $, $$, showToast } from './utils.js';
import { addProjeto } from './store.js';
import { validateContato } from './validation.js';

export function onContatoMounted(root){
  const form = $('#contato-form', root);
  const errorsBox = $('#form-errors', root);

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const { valid, messages } = validateContato(form);
    if(!valid){
      errorsBox.style.display = 'block';
      errorsBox.innerHTML = `<strong>Por favor, corrija:</strong><ul style="margin-left:16px;margin-top:6px;">${messages.map(m=>`<li>${m}</li>`).join('')}</ul>`;
      return;
    }
    errorsBox.style.display = 'none';
    form.reset();
    showToast('Formulário válido e enviado (simulação).');
  });
}

export function onProjetosMounted(root){
  // like button demo
  root.addEventListener('click', (e)=>{
    const btn = e.target.closest('[data-add-like]');
    if(btn){
      showToast(`Você curtiu o projeto #${btn.dataset.addLike}`);
    }
  });

  const form = $('#form-projeto', root);
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.titulo || data.titulo.length < 3) return alert('Título muito curto.');
    if (!data.desc || data.desc.length < 10) return alert('Descrição muito curta.');
    const tags = (data.tags || '').split(',').map(t=>t.trim()).filter(Boolean);
    addProjeto({ titulo: data.titulo, desc: data.desc, tags });
    location.reload(); // simples: recarrega rota para renderizar novo cartão
  });
}