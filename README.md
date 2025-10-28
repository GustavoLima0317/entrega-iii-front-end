# Entrega III – Interatividade e Funcionalidades

SPA básica em JavaScript **modular**, com **manipulação do DOM**, **templates JS**, **roteamento por hash**, **armazenamento local (localStorage)** e **verificação de consistência de formulários**.

## Estrutura
```
entrega-iii-front-end/
├── index.html
├── css/
│   ├── reset.css
│   ├── variables.css
│   └── style.css
├── img/
│   └── hero.svg
└── js/
    ├── main.js
    ├── router.js
    ├── templates.js
    ├── screens.js
    ├── validation.js
    └── utils.js
```

## Rodar localmente
Abra `index.html` no navegador. Navegação pelos links `#/home`, `#/projetos`, `#/contato`, `#/sobre`.

## Entrega (GitHub Pages)
1. Crie um repositório **público** e envie todos os arquivos.
2. Em **Settings → Pages**, selecione **Branch: main** e **Folder: /(root)**.
3. O link ficará: `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## Funcionalidades
- SPA com roteador simples por `hash` (sem recarregar página).
- Templates JavaScript para *Home*, *Projetos*, *Contato* e *Sobre*.
- Lista de projetos renderizada a partir do estado guardado em `localStorage`, com formulário para adicionar projetos.
- Formulário de contato com **verificação de consistência**: nome mínimo, e-mail ou telefone válidos, assunto, mensagem mínima; regra especial para **"Orçamento"** exige contato válido e menção a valor/quantidade; bloqueio a texto genérico.
- Feedback visual de erro via `aria-invalid` e caixa de mensagens; *toast* de sucesso.

## Observação
Todo o código está separado por módulos para facilitar a leitura e a avaliação.