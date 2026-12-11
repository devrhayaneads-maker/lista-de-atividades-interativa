# Lista de Atividades Interativa

Página web para cadastrar atividades e acompanhá-las em uma lista, feita com HTML, CSS e JavaScript puros.

## Objetivo

Praticar a integração entre as três tecnologias básicas da web: o HTML estrutura a página, o CSS cuida da aparência e o JavaScript controla a interação. O usuário preenche um formulário, os dados são validados, guardados em um array e exibidos na página sem recarregá-la.

## Funcionalidades

- Cadastro de atividades com título, categoria, data e prioridade.
- Validação dos campos obrigatórios: se algum estiver vazio, o campo é destacado e uma mensagem informa o que falta.
- Exibição dinâmica da lista, atualizada a cada novo cadastro.
- Data de cada atividade em formato de folhinha de calendário, com a cor indicando a prioridade (vermelho para alta, amarelo para média, verde para baixa).
- Botão para marcar a atividade como concluída ou reabri-la.
- Botão para remover a atividade da lista.
- Contador com o total de atividades e de concluídas.
- Layout que se adapta a telas de computador e de celular.

Os dados ficam apenas na memória da página. Ao atualizar ou fechar a aba, a lista recomeça vazia.

## Tecnologias utilizadas

- **HTML5**: estrutura semântica (`header`, `main`, `section`, `footer`), formulário e lista.
- **CSS3**: arquivo externo, com variáveis de cor, box model, bordas, `border-radius` e Flexbox.
- **JavaScript**: variáveis, funções, eventos de clique, `if/else`, arrays e `for`, sem bibliotecas ou frameworks.
- **Google Fonts**: fontes Bricolage Grotesque e Instrument Sans.

## Como executar

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` no navegador (duplo clique no arquivo).

Não é preciso instalar nada. No VS Code, também é possível abrir a página com a extensão Live Server.

## Organização dos arquivos

```
├── index.html   Estrutura da página
├── style.css    Estilos
├── script.js    Interação e regras da lista
└── README.md    Este documento
```

## Como o JavaScript funciona

O código segue o fluxo **dados → processamento → atualização do HTML**:

1. **Dados**: o clique em "Adicionar atividade" chama a função `adicionarAtividade`, que captura os valores dos campos do formulário.
2. **Processamento**: a função `validarFormulario` confere cada campo com `if/else`. Se estiver tudo preenchido, a atividade é guardada como um objeto no array `atividades`.
3. **Atualização do HTML**: a função `mostrarAtividades` limpa a lista e percorre o array com um `for`, criando um `<li>` para cada atividade com `document.createElement`.

Os botões "Concluir" e "Remover" seguem o mesmo caminho: alteram o array e chamam `mostrarAtividades` de novo para redesenhar a lista.

## Autoria

Projeto desenvolvido por Rhayane Freitas.
