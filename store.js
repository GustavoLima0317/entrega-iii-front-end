const KEY = 'entregaIII:state';

const defaultState = {
  projetos: [
    { id: 1, titulo: 'Projeto A', desc: 'Card dinâmico via template.', tags: ['HTML','CSS']},
    { id: 2, titulo: 'Projeto B', desc: 'Dados persistidos no localStorage.', tags: ['Grid','Flexbox']},
    { id: 3, titulo: 'Projeto C', desc: 'Manipulação de DOM e SPA.', tags: ['A11y','JS']}
  ]
};

function read(){
  try{
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : defaultState;
  }catch(e){ return defaultState; }
}

function write(state){
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function getState(){ return read(); }
export function setState(mutator){
  const current = read();
  const next = typeof mutator === 'function' ? mutator(current) : mutator;
  write(next);
  return next;
}

export function addProjeto(item){
  return setState(s => {
    const id = Math.max(0, ...s.projetos.map(p=>p.id)) + 1;
    s.projetos.push({id, ...item});
    return s;
  });
}