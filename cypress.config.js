const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  viewportWidth: 1366,
  viewportHeight: 768,

  defaultCommandTimeout: 10000,
  requestTimeout: 8000,
  responseTimeout: 15000,

  screenshotOnRunFailure: true,

  retries: {
    runMode: 2,
    openMode: 0
  },

  e2e: {
    baseUrl: 'https://blogdoagi.com.br/',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',

    setupNodeEvents(on, config) {
      return config
    },
  }
});
