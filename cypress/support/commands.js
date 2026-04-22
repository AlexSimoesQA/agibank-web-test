import { SEARCH_MESSAGES } from './constants'

Cypress.Commands.add('openSearch', () => {
  cy.get('a[aria-label="Search icon link"]')
    .should('be.visible')
    .first()
    .click()
})

Cypress.Commands.add('typeInSearch', (text) => {
  cy.get('input.search-field')
    .should('be.visible')
    .clear()
    .type(text)
})

Cypress.Commands.add('submitSearch', () => {
  cy.get('#search_submit')
    .should('be.visible')
    .click()
})

Cypress.Commands.add('validateSearchResult', (termo) => {
  cy.get('h1.page-title')
    .should('be.visible')
    .and('contain.text', SEARCH_MESSAGES.RESULTS_TITLE)

  cy.get('h1.page-title span')
    .should('have.text', termo)
})

Cypress.Commands.add('validateNoResultsMessage', () => {
  cy.get('.page-content p')
    .should('be.visible')
    .and('contain.text', SEARCH_MESSAGES.NO_RESULTS)
})