context('/src/Examples/Minimal/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/Minimal/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })
  })

  it('text should be wrapped in a paragraph by default', () => {
    cy.get('.editorx').type('Example Text').find('p').should('contain', 'Example Text')
  })

  it('should parse paragraphs correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p>')
      expect(editor.getHTML()).to.eq('<p>Example Text</p>')

      editor.commands.setContent('<p style="color:DodgerBlue;">Example Text</p>')
      expect(editor.getHTML()).to.eq('<p>Example Text</p>')
    })
  })

  it('enter should make a new paragraph', () => {
    cy.get('.editorx').type('First Paragraph{enter}Second Paragraph').find('p').should('have.length', 2)
  })

  it('backspace should remove the last paragraph', () => {
    cy.get('.editorx').type('{enter}').find('p').should('have.length', 2)

    cy.get('.editorx').type('{backspace}').find('p').should('have.length', 1)
  })
})
