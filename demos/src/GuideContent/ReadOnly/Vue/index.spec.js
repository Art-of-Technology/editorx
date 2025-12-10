context('/src/GuideContent/ReadOnly/Vue/', () => {
  beforeEach(() => {
    cy.visit('/src/GuideContent/ReadOnly/Vue/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })
  })

  it('should be read-only', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.setEditable(false)
      cy.get('.editorx').type('Edited: ')

      cy.get('.editorx p:first').should('not.contain', 'Edited: ')
    })
  })

  it('should be editable', () => {
    cy.get('#editable').click()
    cy.get('.editorx').then(() => {
      cy.get('.editorx').type('Edited: ')

      cy.get('.editorx p:first').should('contain', 'Edited: ')
    })
  })
})
