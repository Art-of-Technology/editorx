context('/src/Extensions/Mathematics/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Extensions/Mathematics/React/')
  })

  it('should include katex-rendered inline and block nodes', () => {
    cy.get('.editorx').then(() => {
      cy.get('.editorx span[data-type="inline-math"]').should('have.length', 21)
      cy.get('.editorx div[data-type="block-math"]').should('have.length', 1)

      cy.get('.editorx span[data-type="inline-math"] .katex').should('have.length', 21)
      cy.get('.editorx div[data-type="block-math"] .katex').should('have.length', 1)
    })
  })
})
