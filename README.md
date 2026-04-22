# 🧪 Agibank Web Test - Cypress

Automação de testes end-to-end para a funcionalidade de busca do blog do Agibank.

🔗 URL testada: https://blogdoagi.com.br/

---

## 📌 Objetivo

Validar o comportamento da busca de artigos do blog, garantindo que:

- O usuário consiga buscar por termos válidos
- O sistema trate corretamente buscas sem resultados

---

### 🔹 Executar os testes

#### ▶️ Modo interativo (interface gráfica)

```bash
npx cypress open
```

- Clique em `E2E Testing`
- Escolha o navegador desejado
- Selecione o teste `search.cy.js`

---

#### ⚡ Modo headless (terminal)

```bash
npx cypress run
```

---

#### 🌐 Executar em navegador específico

```bash
npx cypress run --browser chrome
```

---

## 📸 Evidências

Após a execução dos testes, o Cypress gera automaticamente:

- Screenshots (em caso de falha)
- Logs detalhados no terminal

Os arquivos podem ser encontrados na pasta:

cypress/screenshots

---

## 🚀 Tecnologias utilizadas

- [Cypress](https://www.cypress.io/)
- JavaScript (Node.js)
- GitHub Actions (CI)

---

## 📂 Estrutura do projeto

```text
cypress/
  e2e/
    search.cy.js        # Cenários de teste
  support/
    commands.js         # Comandos customizados
    constants.js        # Constantes de validação
    e2e.js              # Configuração global
cypress.config.js       # Configuração do Cypress
```

## ⚠️ Observações importantes

Durante a análise exploratória, foi observado comportamento intermitente no carregamento da interface do blog, especialmente na exibição do ícone de busca no canto superior direito.

Em alguns momentos, a página apresentou inconsistências visuais, o que pode estar relacionado a aspectos de responsividade, carregamento parcial de recursos estáticos ou instabilidade de front-end.