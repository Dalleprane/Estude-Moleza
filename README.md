# Painel Diário de Execução

Painel web estático (HTML, CSS e JavaScript) para acompanhamento diário de chamados, agenda semanal de estudos com reposição, trilhas técnicas e leitura com comparativo semanal, com persistência automática via `localStorage`.

## Funcionalidades Principais

- **Plano de Execução & Combo Linux + Docker:** alternância funcional entre **Fase 1 (Base Linux)** e **Fase 2 (Combo Linux + Docker)** com indicador automático de prontidão com base nos Módulos 1 e 2 de Linux.
- **Agenda Interativa por Dia da Semana + Reposição:** ao clicar em qualquer dia (`Segunda` a `Domingo` ou `Todos`), exibe os estudos planejados daquele dia com checkboxes, edição, cronômetro individual e bloco de **Pendentes na semana para repor**.
- **Fila Pessoal de Chamados + Ambientes GLPI/Remmina:** barra de painéis (`CNPq`, `HUCAM` e novos ambientes) com pré-visualização ao passar o mouse (*hover*) e painel expansível ao clicar para abrir o link do GLPI, copiar host e seguir o passo a passo do Remmina.
- **Leitura Diária, Semanal e Tamanho Customizável:** registro dos livros atuais e página/capítulo, comparativo semanal (`Seg → Dom`) em gráfico de barras, comparação com a semana anterior e ajuste do espaço do bloco (`Compacto`, `Padrão`, `Largura Total` ou `Recolher`).
- **Trilhas Técnicas:** *Trainee • GLPI (Mód. 3)*, *Linux Fundamentals*, *Docker Fundamentals* e *Bootcamp Microsoft DP-900* com links diretos e cronômetro por item.

## Estrutura do Projeto

- `index.html` — Estrutura da página, links diretos e painéis interativos.
- `styles.css` — Tema escuro responsivo, tooltips de ambiente, gráfico semanal de leitura e modo de impressão (`@media print`).
- `app.js` — Estado da aplicação, migração segura em `localStorage`, agenda semanal com reposição, painéis GLPI/Remmina, leitura semanal, backup em JSON e cronômetro individual.
- `plano-de-estudos-completo.pdf` — Documento consolidado em PDF com o plano completo de estudos.

## Como Usar

1. Abra o arquivo `index.html` diretamente no navegador (ou sirva a pasta com qualquer servidor estático).
2. Todo o progresso fica salvo automaticamente no navegador (`painel_rotina_estudos_v2`).
3. Use **Exportar Backup** para salvar uma cópia `.json` ou **Imprimir / Salvar PDF** para gerar uma cópia em PDF do painel atualizado.
