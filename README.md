# FinanceFlow

Aplicação web de gerenciamento financeiro pessoal desenvolvida para organizar receitas, despesas e acompanhar o saldo em tempo real.

> **Status do projeto:** Em desenvolvimento contínuo. Novas funcionalidades e ajustes de interface estão sendo adicionados gradualmente.

## Sobre o projeto

O FinanceFlow nasceu como um projeto prático para consolidar conceitos de desenvolvimento front-end, manipulação do DOM e visualização de dados. A interface foi construída em tema escuro com layout em grade (Bento Grid), buscando facilitar a leitura rápida dos indicadores financeiros no dia a dia.

## Funcionalidades atuais

- **Resumo financeiro:** Cálculo automático de saldo atual, receitas e despesas a cada nova movimentação.
- **Gestão de transações:** Cadastro e exclusão de registros com descrição, valor, tipo (receita ou despesa) e categoria.
- **Persistência local:** Os dados ficam salvos no navegador através do `localStorage`, evitando perda das informações ao recarregar a página.
- **Gráfico por categoria:** Visualização dinâmica da distribuição de despesas utilizando a biblioteca Chart.js.
- **Filtros no histórico:** Alternância rápida entre todas as movimentações, apenas receitas ou apenas despesas.
- **Responsividade:** Adaptação de layout para diferentes tamanhos de tela.

## Tecnologias utilizadas

- HTML5
- CSS3 (CSS Grid, Flexbox e variáveis CSS)
- JavaScript (ES6+)
- Chart.js
- Phosphor Icons

## Próximos passos

Algumas melhorias planejadas para as próximas atualizações:

- Edição de movimentações já registradas
- Filtro por categoria e campo de busca
- Separação e filtro por mês/período
- Gráfico de evolução do saldo ao longo do tempo
- Exportação de relatório em CSV

## Como executar localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/aryy007/financeFlow.git](https://github.com/aryy007/financeFlow.git)