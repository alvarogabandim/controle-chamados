# Controle de Chamados

[![Testes](https://github.com/alvarogabandim/controle-chamados/actions/workflows/testes.yml/badge.svg)](https://github.com/alvarogabandim/controle-chamados/actions/workflows/testes.yml)
[![Abrir online](https://img.shields.io/badge/abrir-online-4c8a5f)](https://alvarogabandim.github.io/controle-chamados/)
![Sem dependências](https://img.shields.io/badge/depend%C3%AAncias-zero-555)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)](LICENSE)

Ferramenta que eu criei e uso no meu trabalho de suporte N2 para acompanhar os chamados de TI que estão comigo: quem pediu, onde é, prazo (SLA), quantas vezes já tentei contato e o que falta fazer.


**▶ Usar agora:** https://alvarogabandim.github.io/controle-chamados/

![Tela do Controle de Chamados com chamados de exemplo](docs/print.png)
*(os dados da imagem são fictícios)*

## O problema que resolve
No começo do trabalho eu recebia chamados e me perdia no que priorizar. Esta ferramenta é onde organizo a fila e decido a ordem de atendimento.

O sistema oficial de chamados mostra a fila, mas não ajuda no dia a dia de quem atende em campo: lembrar de ligar de novo, saber o que vence hoje e mandar a mesma mensagem padrão várias vezes. Esta ferramenta cuida disso em uma tela só.

## O que faz
- Cadastro rápido: só nº do chamado, nome, setor, telefone e descrição ficam visíveis; prioridade e prazo ficam recolhidos.
- Resumo no topo: chamados ativos, prazo vencido, vencem hoje e sem contato.
- Linhas coloridas por prazo (vencido em vermelho, vence hoje em amarelo).
- Busca por nome, setor ou nº e ordenação por prazo ou prioridade.
- Botões de ação: editar, registrar tentativa de contato, **copiar mensagem pronta** de início e de finalização para WhatsApp (com saudação conforme o horário), concluir com opção de desfazer.
- Backup: exporta e importa os dados em arquivo .json.
- Funciona no celular (a tabela vira cartões).

## Como usar
1. Abra o link acima, ou baixe o `index.html` e abra no navegador. Não precisa instalar nada.
2. Preencha o formulário e clique em **Registrar Atendimento**.
3. Os dados ficam salvos só no seu navegador (localStorage). Nada é enviado para servidor.

## Como foi construído (desenvolvimento com IA)
O código foi gerado com IA (Claude). Meu papel: levantar o problema no meu dia a dia, definir as funções e o layout (menos cliques, só o essencial visível), testar no uso real e pedir as correções.

## Decisões técnicas
- **Arquivo único, sem dependências:** abre em qualquer PC do trabalho, sem instalar nada e sem precisar de servidor.
- **Dados só no navegador (localStorage):** nenhum dado de solicitante sai da máquina, o que evita problema com a LGPD. O backup em .json cobre a troca de PC.
- **Proteção contra XSS:** todo texto digitado é escapado antes de ir para a tela. O teste [`testes/teste-seguranca.js`](testes/teste-seguranca.js) confere isso a cada envio ao GitHub.
- **Responsivo:** em tela pequena a tabela vira cartões.

## Tecnologias
HTML, CSS e JavaScript puro, sem frameworks e sem dependências.

## Próximos passos
- Publicar como app com base de conhecimento de TI integrada.
- Regras automáticas de prioridade por tipo de problema.
