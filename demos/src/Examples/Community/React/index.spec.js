context('/src/Examples/Community/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/Community/React/')
  })

  it('should count the characters correctly', () => {
    // check if count text is "44 / 280 characters"
    cy.get('.character-count').should('contain', '44 / 280 characters')

    // type in .editorx
    cy.get('.editorx').type(' Hello World')
    cy.get('.character-count').should('contain', '56 / 280 characters')

    // remove content from .editorx and enter text
    cy.get('.editorx').type('{selectall}{backspace}Hello World')
    cy.get('.character-count').should('contain', '11 / 280 characters')
  })

  it('should mention a user', () => {
    cy.get('.editorx').type('{selectall}{backspace}@')

    // check if the mention autocomplete is visible
    cy.get('.dropdown-menu').should('be.visible')

    // select the first user
    cy.get('.dropdown-menu button')
      .first()
      .then($el => {
        const name = $el.text()

        $el.click()

        // check if the user is mentioned
        cy.get('.editorx').should('have.text', `@${name} `)
        cy.get('.character-count').should('contain', '2 / 280 characters')
      })
  })
})
