describe('Search', () => {

    beforeEach(() => {
        cy.visit('/')
    })

    it('deve exibir resultados ao buscar por um termo válido', () => {
        cy.openSearch()
        cy.typeInSearch('abc')
        cy.submitSearch()
        cy.validateSearchResult('abc')
    })

    it('deve exibir mensagem de nenhum resultado ao buscar termo inexistente', () => {
        cy.openSearch()
        cy.typeInSearch('asdkasdkasdk123123')
        cy.submitSearch()
        cy.validateNoResultsMessage()
    })
})