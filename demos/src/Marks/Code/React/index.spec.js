context('/src/Marks/Code/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Marks/Code/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p>')
      cy.get('.editorx').type('{selectall}')
    })
  })

  it('should parse code tags correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p><code>Example Text</code></p>')
      expect(editor.getHTML()).to.eq('<p><code>Example Text</code></p>')

      editor.commands.setContent('<code>Example Text</code>')
      expect(editor.getHTML()).to.eq('<p><code>Example Text</code></p>')
    })
  })

  it('should mark the selected text as inline code', () => {
    cy.get('button:first').click()

    cy.get('.editorx').find('code').should('contain', 'Example Text')
  })

  it('should toggle the selected text as inline code', () => {
    cy.get('button:first').click()

    cy.get('.editorx').type('{selectall}')

    cy.get('button:first').click()

    cy.get('.editorx code').should('not.exist')
  })

  it('should make the selected text bold when the keyboard shortcut is pressed', () => {
    cy.get('.editorx').trigger('keydown', { modKey: true, key: 'e' }).find('code').should('contain', 'Example Text')
  })

  it('should toggle the selected text bold when the keyboard shortcut is pressed', () => {
    cy.get('.editorx').trigger('keydown', { modKey: true, key: 'e' }).find('code').should('contain', 'Example Text')

    cy.get('.editorx').trigger('keydown', { modKey: true, key: 'e' })

    cy.get('.editorx code').should('not.exist')
  })

  it('should make inline code from the markdown shortcut', () => {
    cy.get('.editorx').type('`Example`').find('code').should('contain', 'Example')
  })

  it('should not create inline code when using space', () => {
    cy.get('.editorx').type('``{leftArrow}$foobar{rightArrow} ').find('code').should('not.exist')
  })

  it('should create code when closing with backtick', () => {
    cy.get('.editorx')
      .type('``{leftArrow}$foobar{rightArrow} {backSpace}{backSpace}`')
      .find('code')
      .should('contain', '$foobar')
  })
})
