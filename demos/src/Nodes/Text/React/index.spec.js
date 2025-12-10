context('/src/Nodes/Text/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Nodes/Text/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })
  })

  it('text should be wrapped in a paragraph by default', () => {
    cy.get('.editorx').type('Example Text').find('p').should('contain', 'Example Text')
  })
})
