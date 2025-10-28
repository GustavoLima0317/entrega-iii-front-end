import { showToast } from './utils.js';
import { getState, addProjeto } from './store.js';

export const Home = () => /*html*/`
  <section class="hero">
    <div>
      <h1>Interface dinâmica com <strong>SPA</strong> e <strong>JavaScript modular</strong></h1>
      <p class="lead">Navegue sem recarregar a página, com templates renderizados no DOM e dados no localStorage.</p>
      <div style="margin-top:16px; display:flex; gap:12px; flex-wrap:wrap">
        <a class="btn btn--primary" href="#/projetos">Ver projetos</a>
        <a class="btn btn--ghost" href="#/contato">Fale conosco</a>
      </div>
    </div>
    <aside aria-hidden="true"><img src="img/hero.svg" alt=""/></aside>
  </section>
`;

export const Projetos = () => {
  const { projetos } = getState();
  const cards = projetos.map(p => /*html*/`
    <article class="card">
      <div class="card__media"></div>
      <div class="card__body">
        <h3>${p.titulo}</h3>
        <p class="text-muted" style="margin-top:8px">${p.desc}</p>
        <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
          ${p.tags.map(t=>`<span class="badge">${t}</span>`).join('')}
        </div>
      </div>
      <div class="card__footer">
        <span class="text-muted">ID #${p.id}</span>
        <button class="btn btn--ghost" data-add-like="${p.id}">Curtir</button>
      </div>
    </article>
  `).join('');

  return /*html*/`
    <section>
      <h2 style="font-size:var(--fs-700);">Projetos (templates + DOM)</h2>
      <p class="text-muted" style="margin:8px 0 16px">Renderização de cartões a partir do estado persistido.</p>
      <div class="grid grid-12">
        <div class="col-12" style="display:grid; grid-template-columns:repeat(12, minmax(0,1fr)); gap:var(--sp-4);">
          <div class="col-12 col-6 col-4">${cards}</div>
        </div>
      </div>

      <hr style="margin:24px 0;border:0;border-top:1px solid var(--line)" />

      <h3 style="font-size:var(--fs-600);">Adicionar novo projeto</h3>
      <form id="form-projeto" style="margin-top:12px; display:grid; gap:12px; max-width:480px;">
        <div class="field">
          <label for="titulo">Título</label>
          <input class="input" id="titulo" name="titulo" required minlength="3" placeholder="Ex.: Novo Dashboard">
        </div>
        <div class="field">
          <label for="desc">Descrição</label>
          <textarea class="textarea" id="desc" name="desc" rows="3" required minlength="10" placeholder="Breve descrição..."></textarea>
        </div>
        <div class="field">
          <label for="tags">Tags (separadas por vírgula)</label>
          <input class="input" id="tags" name="tags" placeholder="HTML, CSS, JS">
        </div>
        <div><button class="btn btn--primary" type="submit">Adicionar</button></div>
      </form>
    </section>
  `;
};

export const Contato = () => /*html*/`
  <section>
    <h2 style="font-size:var(--fs-700);">Contato</h2>
    <p class="text-muted" style="margin:8px 0 16px">Formulário com verificação de consistência e feedback visual.</p>
    <div id="form-errors" class="form-errors" role="alert"></div>
    <form id="contato-form" novalidate style="display:grid; gap:16px; max-width:760px;">
      <div class="grid grid-12">
        <div class="col-6 field">
          <label for="nome">Nome</label>
          <input class="input" id="nome" name="nome" type="text" required minlength="3" placeholder="Seu nome">
        </div>
        <div class="col-6 field">
          <label for="email">E-mail</label>
          <input class="input" id="email" name="email" type="email" placeholder="nome@exemplo.com">
        </div>
        <div class="col-6 field">
          <label for="telefone">Telefone</label>
          <input class="input" id="telefone" name="telefone" type="tel" placeholder="(11) 90000-0000" pattern="\([0-9]{2}\) [0-9]{5}-[0-9]{4}">
          <small class="text-muted">Formato: (DD) 90000-0000</small>
        </div>
        <div class="col-6 field">
          <label for="assunto">Assunto</label>
          <select class="select" id="assunto" name="assunto" required>
            <option value="" disabled selected>Selecione...</option>
            <option>Suporte</option>
            <option>Orçamento</option>
            <option>Outro</option>
          </select>
        </div>
        <div class="col-12 field">
          <label for="mensagem">Mensagem</label>
          <textarea class="textarea" id="mensagem" name="mensagem" rows="5" required minlength="20" placeholder="Descreva sua necessidade"></textarea>
        </div>
      </div>
      <div>
        <button type="submit" class="btn btn--primary">Enviar</button>
        <button type="reset" class="btn btn--ghost">Limpar</button>
      </div>
    </form>
  </section>
`;

export const Sobre = () => /*html*/`
  <section>
    <h2 style="font-size:var(--fs-700);">Sobre</h2>
    <p class="text-muted" style="margin-top:8px">SPA básica para a Entrega III – Interatividade e Funcionalidades.</p>
    <ul style="margin-top:16px; display:grid; gap:8px;">
      <li>✔ Templates JS (funções que retornam HTML)</li>
      <li>✔ Roteador simples via hash (<code>#/rota</code>)</li>
      <li>✔ DOM + eventos + localStorage</li>
      <li>✔ Verificação de consistência de formulários</li>
    </ul>
  </section>
`;