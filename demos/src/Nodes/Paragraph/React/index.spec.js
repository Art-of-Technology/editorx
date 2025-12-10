context('/src/Nodes/Paragraph/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Nodes/Paragraph/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })
  })

  it('should parse paragraphs correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p>')
      expect(editor.getHTML()).to.eq('<p>Example Text</p>')

      editor.commands.setContent('<p><x-unknown>Example Text</x-unknown></p>')
      expect(editor.getHTML()).to.eq('<p>Example Text</p>')

      editor.commands.setContent('<p style="display: block;">Example Text</p>')
      expect(editor.getHTML()).to.eq('<p>Example Text</p>')
    })
  })

  it('text should be wrapped in a paragraph by default', () => {
    cy.get('.editorx').type('Example Text').find('p').should('contain', 'Example Text')
  })

  it('enter should make a new paragraph', () => {
    cy.get('.editorx').type('First Paragraph{enter}Second Paragraph').find('p').should('have.length', 2)

    cy.get('.editorx').find('p:first').should('contain', 'First Paragraph')

    cy.get('.editorx').find('p:nth-child(2)').should('contain', 'Second Paragraph')
  })

  it('backspace should remove the second paragraph', () => {
    cy.get('.editorx').type('{enter}').find('p').should('have.length', 2)

    cy.get('.editorx').type('{backspace}').find('p').should('have.length', 1)
  })
})
