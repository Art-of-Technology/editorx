context('/src/Nodes/HorizontalRule/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Nodes/HorizontalRule/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p>')
    })
  })

  it('should parse horizontal rules correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p><hr>')
      expect(editor.getHTML()).to.eq('<p>Example Text</p><hr>')
    })
  })

  it('should parse horizontal rules with self-closing tag correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p><hr />')
      expect(editor.getHTML()).to.eq('<p>Example Text</p><hr>')
    })
  })

  it('the button should add a horizontal rule', () => {
    cy.get('.editorx hr').should('not.exist')

    cy.get('button:first').click()

    cy.get('.editorx hr').should('exist')
  })

  it('the default markdown shortcut should add a horizontal rule', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()

      cy.get('.editorx hr').should('not.exist')

      cy.get('.editorx').type('---')

      cy.get('.editorx hr').should('exist')
    })
  })

  it('the alternative markdown shortcut should add a horizontal rule', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()

      cy.get('.editorx hr').should('not.exist')

      cy.get('.editorx').type('___ ')

      cy.get('.editorx hr').should('exist')
    })
  })

  it('should replace selection correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p><p>Example Text</p>')

      // From the start of the document to the start of the second textblock.
      editor.commands.setTextSelection({ from: 0, to: 15 })
      editor.commands.setHorizontalRule()

      expect(editor.getHTML()).to.eq('<hr><p>Example Text</p>')

      editor.commands.setContent('<p>Example Text</p><p>Example Text</p>')

      // From the end of the first textblock to the start of the second textblock.
      editor.commands.setTextSelection({ from: 13, to: 15 })
      editor.commands.setHorizontalRule()

      expect(editor.getHTML()).to.eq('<p>Example Text</p><hr><p>Example Text</p>')
    })
  })
})
