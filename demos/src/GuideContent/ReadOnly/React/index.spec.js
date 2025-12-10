context('/src/GuideContent/ReadOnly/React/', () => {
  beforeEach(() => {
    cy.visit('/src/GuideContent/ReadOnly/React/')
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

      cy.get('.editorx').invoke('attr', 'tabindex').should('not.exist')
    })
  })

  it('should be editable', () => {
    cy.get('#editable').click()
    cy.get('.editorx').then(() => {
      cy.get('.editorx').type('Edited: ')

      cy.get('.editorx p:first').should('contain', 'Edited: ')

      cy.get('.editorx').invoke('attr', 'tabindex').should('eq', '0')
    })
  })
})
