// Verificação de consistência de dados do formulário de contato
export function validateContato(form){
  const nome = form.nome.value.trim();
  const email = form.email.value.trim();
  const tel = form.telefone.value.trim();
  const assunto = form.assunto.value;
  const msg = form.mensagem.value.trim();

  const messages = [];

  // Regras básicas
  if (nome.length < 3) messages.push('Nome deve ter ao menos 3 caracteres.');

  const emailOk = email ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) : false;
  const telOk = tel ? /\([0-9]{2}\) [0-9]{5}-[0-9]{4}/.test(tel) : false;

  // Consistência: ao menos um contato válido
  if (!emailOk && !telOk) messages.push('Informe e-mail válido ou telefone no formato (DD) 90000-0000.');

  if (!assunto) messages.push('Selecione um assunto.');
  if (msg.length < 20) messages.push('Mensagem muito curta (mínimo 20 caracteres).');

  // Regras específicas por assunto (consistência contextual)
  if (assunto === 'Orçamento') {
    if (!telOk && !emailOk) messages.push('Para "Orçamento", é obrigatório informar ao menos um contato válido.');
    if (!/\d/.test(msg) && !/R\$/.test(msg)) messages.push('Para "Orçamento", detalhe valores, quantidades ou orçamento aproximado.');
  }

  // Palavras proibidas/placeholder
  if (/lorem|ipsum|teste generico/i.test(msg)) messages.push('Evite usar texto genérico como "lorem ipsum" na mensagem.');

  // Sinalização visual
  form.nome.setAttribute('aria-invalid', nome.length < 3);
  form.email.setAttribute('aria-invalid', email && !emailOk);
  form.telefone.setAttribute('aria-invalid', tel && !telOk);
  form.assunto.setAttribute('aria-invalid', !assunto);
  form.mensagem.setAttribute('aria-invalid', msg.length < 20);

  return { valid: messages.length === 0, messages };
}