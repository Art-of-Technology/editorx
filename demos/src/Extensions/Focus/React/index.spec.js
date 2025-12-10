context('/src/Extensions/Focus/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Extensions/Focus/React/')
  })

  it('should have class', () => {
    cy.get('.editorx p:first').should('have.class', 'has-focus')
  })
})
