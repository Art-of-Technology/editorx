context('/src/Extensions/TypographyWithOverrides/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Extensions/TypographyWithOverrides/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })
  })

  it('should use correct override for rightArrow', () => {
    cy.get('.editorx').type('-> Hello!').should('contain', '=====> Hello!')
  })
})
