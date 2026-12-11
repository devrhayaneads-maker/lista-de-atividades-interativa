/* ==========================================================
   Lista de Atividades — comportamento da página

   Fluxo principal:
   1. DADOS: o clique no botão captura os valores do formulário
   2. PROCESSAMENTO: os campos são validados e a atividade
      é guardada no array "atividades"
   3. ATUALIZAÇÃO DO HTML: a lista é redesenhada com um for
   ========================================================== */

// ---------- Elementos do HTML usados pelo JavaScript ----------
const formulario = document.getElementById('form-atividade');
const campoTitulo = document.getElementById('titulo');
const campoCategoria = document.getElementById('categoria');
const campoData = document.getElementById('data');
const campoPrioridade = document.getElementById('prioridade');
const botaoAdicionar = document.getElementById('botao-adicionar');
const mensagemFormulario = document.getElementById('mensagem-formulario');

const tituloLista = document.getElementById('titulo-lista');
const listaAtividades = document.getElementById('lista-atividades');
const listaVazia = document.getElementById('lista-vazia');
const contador = document.getElementById('contador');

// ---------- Dados (variáveis globais) ----------
// Estas variáveis ficam fora das funções (escopo global),
// por isso todas as funções conseguem ler e alterar os seus valores.
let atividades = [];   // array com todas as atividades cadastradas
let proximoId = 1;     // número que identifica cada atividade

const nomesDosMeses = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
];

const mesesAbreviados = [
  'jan', 'fev', 'mar', 'abr', 'mai', 'jun',
  'jul', 'ago', 'set', 'out', 'nov', 'dez'
];

const diasDaSemana = [
  'domingo', 'segunda-feira', 'terça-feira', 'quarta-feira',
  'quinta-feira', 'sexta-feira', 'sábado'
];

// ---------- Cabeçalho: folhinha com a data de hoje ----------
function mostrarDataDeHoje() {
  // "hoje" é uma variável local: só existe dentro desta função
  const hoje = new Date();

  document.getElementById('hoje-mes').textContent = nomesDosMeses[hoje.getMonth()];
  document.getElementById('hoje-dia').textContent = hoje.getDate();
  document.getElementById('hoje-semana').textContent = diasDaSemana[hoje.getDay()];
  document.getElementById('folhinha-hoje').hidden = false;
}

// ---------- Validação do formulário ----------

// Mostra um aviso abaixo do botão. O tipo pode ser "erro" ou "sucesso".
function mostrarMensagem(texto, tipo) {
  mensagemFormulario.textContent = texto;
  mensagemFormulario.className = 'mensagem mensagem--' + tipo;
}

// Confere um campo: se estiver vazio, destaca o campo e devolve false.
function campoEstaPreenchido(campo) {
  if (campo.value.trim() === '') {
    campo.classList.add('campo-invalido');
    return false;
  } else {
    campo.classList.remove('campo-invalido');
    return true;
  }
}

// Confere os quatro campos obrigatórios e avisa quais estão faltando.
function validarFormulario() {
  const camposFaltando = [];

  if (campoEstaPreenchido(campoTitulo) === false) {
    camposFaltando.push('título');
  }

  if (campoEstaPreenchido(campoCategoria) === false) {
    camposFaltando.push('categoria');
  }

  if (campoEstaPreenchido(campoData) === false) {
    camposFaltando.push('data');
  }

  if (campoEstaPreenchido(campoPrioridade) === false) {
    camposFaltando.push('prioridade');
  }

  if (camposFaltando.length > 0) {
    // join junta os nomes do array em um texto só, separados por vírgula
    mostrarMensagem('Preencha os campos em destaque: ' + camposFaltando.join(', ') + '.', 'erro');
    return false;
  } else {
    return true;
  }
}

// ---------- Cadastro ----------
function adicionarAtividade(evento) {
  // Impede o envio padrão do formulário, que recarregaria a página
  evento.preventDefault();

  if (validarFormulario() === false) {
    return;
  }

  // 1. DADOS: captura os valores digitados no HTML
  const novaAtividade = {
    id: proximoId,
    titulo: campoTitulo.value.trim(),
    categoria: campoCategoria.value,
    data: campoData.value,
    prioridade: campoPrioridade.value,
    concluida: false
  };

  // 2. PROCESSAMENTO: guarda a atividade no array
  atividades.push(novaAtividade);
  proximoId = proximoId + 1;

  // 3. ATUALIZAÇÃO DO HTML: redesenha a lista com a nova atividade
  mostrarAtividades(novaAtividade.id);
  mostrarMensagem('Atividade adicionada: ' + novaAtividade.titulo, 'sucesso');

  // Deixa o formulário pronto para o próximo cadastro
  formulario.reset();
  campoTitulo.focus();
}

// ---------- Exibição da lista ----------

// Cria um elemento HTML já com classe e texto
function criarElemento(tag, classe, texto) {
  const elemento = document.createElement(tag);
  elemento.className = classe;
  elemento.textContent = texto;
  return elemento;
}

function nomeDaPrioridade(prioridade) {
  if (prioridade === 'alta') {
    return 'Prioridade alta';
  } else if (prioridade === 'media') {
    return 'Prioridade média';
  } else {
    return 'Prioridade baixa';
  }
}

// Monta o <li> de uma atividade
function criarItem(atividade) {
  const item = criarElemento('li', 'atividade atividade--' + atividade.prioridade, '');

  if (atividade.concluida === true) {
    item.classList.add('atividade--concluida');
  }

  // O campo de data entrega o texto "2026-12-11".
  // split separa esse texto em um array: ["2026", "12", "11"]
  const partesDaData = atividade.data.split('-');
  const ano = partesDaData[0];
  const mes = mesesAbreviados[Number(partesDaData[1]) - 1];
  const dia = Number(partesDaData[2]);

  // Folhinha com mês, dia e ano
  const folhinha = criarElemento('time', 'folhinha', '');
  folhinha.setAttribute('datetime', atividade.data);
  folhinha.appendChild(criarElemento('span', 'folhinha-mes', mes));
  folhinha.appendChild(criarElemento('span', 'folhinha-dia', dia));
  folhinha.appendChild(criarElemento('span', 'folhinha-rodape', ano));

  // Título, categoria e prioridade
  const detalhes = criarElemento('p', 'atividade-detalhes', '');
  detalhes.appendChild(criarElemento('span', 'etiqueta etiqueta-categoria', atividade.categoria));
  detalhes.appendChild(criarElemento('span', 'etiqueta etiqueta-prioridade', nomeDaPrioridade(atividade.prioridade)));

  const info = criarElemento('div', 'atividade-info', '');
  info.appendChild(criarElemento('h3', 'atividade-titulo', atividade.titulo));
  info.appendChild(detalhes);

  // Botão de concluir (ou reabrir, se já estiver concluída)
  let textoDoBotao = 'Concluir';

  if (atividade.concluida === true) {
    textoDoBotao = 'Reabrir';
  }

  const botaoConcluir = criarElemento('button', 'botao botao-secundario', textoDoBotao);
  botaoConcluir.type = 'button';
  botaoConcluir.id = 'concluir-' + atividade.id;
  botaoConcluir.addEventListener('click', function () {
    alternarConclusao(atividade.id);
  });

  // Botão de remover
  const botaoRemover = criarElemento('button', 'botao botao-remover', 'Remover');
  botaoRemover.type = 'button';
  botaoRemover.setAttribute('aria-label', 'Remover atividade: ' + atividade.titulo);
  botaoRemover.addEventListener('click', function () {
    removerAtividade(atividade.id);
  });

  const acoes = criarElemento('div', 'atividade-acoes', '');
  acoes.appendChild(botaoConcluir);
  acoes.appendChild(botaoRemover);

  item.appendChild(folhinha);
  item.appendChild(info);
  item.appendChild(acoes);

  return item;
}

// Atualiza o texto "3 atividades, 1 concluída"
function atualizarContador() {
  const total = atividades.length;
  let concluidas = 0;

  for (let i = 0; i < total; i++) {
    if (atividades[i].concluida === true) {
      concluidas = concluidas + 1;
    }
  }

  let texto = '';

  if (total === 0) {
    texto = 'Nenhuma atividade cadastrada';
  } else if (total === 1) {
    texto = '1 atividade';
  } else {
    texto = total + ' atividades';
  }

  if (concluidas === 1) {
    texto = texto + ', 1 concluída';
  } else if (concluidas > 1) {
    texto = texto + ', ' + concluidas + ' concluídas';
  }

  contador.textContent = texto;
}

// Redesenha a lista inteira a partir do array.
// O parâmetro idNova é opcional: a atividade com esse id recebe um destaque.
function mostrarAtividades(idNova) {
  // Limpa a lista antes de desenhar de novo
  listaAtividades.innerHTML = '';

  // Percorre o array e cria um <li> para cada atividade
  for (let i = 0; i < atividades.length; i++) {
    const item = criarItem(atividades[i]);

    if (atividades[i].id === idNova) {
      item.classList.add('atividade--nova');
    }

    listaAtividades.appendChild(item);
  }

  // O aviso de lista vazia só aparece quando não há atividades
  if (atividades.length === 0) {
    listaVazia.hidden = false;
  } else {
    listaVazia.hidden = true;
  }

  atualizarContador();
}

// ---------- Ações de cada atividade ----------

// Marca a atividade como concluída ou reabre, se já estava concluída
function alternarConclusao(id) {
  for (let i = 0; i < atividades.length; i++) {
    if (atividades[i].id === id) {
      atividades[i].concluida = !atividades[i].concluida;
    }
  }

  mostrarAtividades();

  // A lista foi redesenhada, então o foco volta para o botão da mesma atividade
  document.getElementById('concluir-' + id).focus();
}

// Tira a atividade do array: monta um novo array só com as outras
function removerAtividade(id) {
  const atividadesRestantes = [];

  for (let i = 0; i < atividades.length; i++) {
    if (atividades[i].id !== id) {
      atividadesRestantes.push(atividades[i]);
    }
  }

  atividades = atividadesRestantes;

  mostrarAtividades();
  tituloLista.focus();
}

// ---------- Eventos ----------
// O clique no botão "Adicionar atividade" inicia o cadastro.
// (Apertar Enter em um campo também aciona o clique deste botão.)
botaoAdicionar.addEventListener('click', adicionarAtividade);

// ---------- Início ----------
mostrarDataDeHoje();
mostrarAtividades();
