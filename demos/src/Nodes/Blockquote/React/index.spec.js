context('/src/Nodes/Blockquote/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Nodes/Blockquote/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p>')
      cy.get('.editorx').type('{selectall}')
    })
  })

  it('should parse blockquote tags correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<blockquote><p>Example Text</p></blockquote>')
      expect(editor.getHTML()).to.eq('<blockquote><p>Example Text</p></blockquote>')
    })
  })

  it('should parse blockquote tags without paragraphs correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<blockquote>Example Text</blockquote>')
      expect(editor.getHTML()).to.eq('<blockquote><p>Example Text</p></blockquote>')
    })
  })

  it('the button should make the selected line a blockquote', () => {
    cy.get('.editorx blockquote').should('not.exist')

    cy.get('button:first').click()

    cy.get('.editorx').find('blockquote').should('contain', 'Example Text')
  })

  it('the button should wrap all nodes in one blockquote', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p><p>Example Text</p>')
      cy.get('.editorx').type('{selectall}')
    })

    cy.get('button:first').click()

    cy.get('.editorx').find('blockquote').should('have.length', 1)
  })

  it('the button should toggle the blockquote', () => {
    cy.get('.editorx blockquote').should('not.exist')

    cy.get('button:first').click()

    cy.get('.editorx').find('blockquote').should('contain', 'Example Text')

    cy.get('.editorx').type('{selectall}')

    cy.get('button:first').click()

    cy.get('.editorx blockquote').should('not.exist')
  })

  it('should make the selected line a blockquote when the keyboard shortcut is pressed', () => {
    cy.get('.editorx')
      .trigger('keydown', { shiftKey: true, modKey: true, key: 'b' })
      .find('blockquote')
      .should('contain', 'Example Text')
  })

  it('should toggle the blockquote when the keyboard shortcut is pressed', () => {
    cy.get('.editorx blockquote').should('not.exist')

    cy.get('.editorx')
      .trigger('keydown', { shiftKey: true, modKey: true, key: 'b' })
      .find('blockquote')
      .should('contain', 'Example Text')

    cy.get('.editorx').type('{selectall}').trigger('keydown', { shiftKey: true, modKey: true, key: 'b' })

    cy.get('.editorx blockquote').should('not.exist')
  })

  it('should make a blockquote from markdown shortcuts', () => {
    cy.get('.editorx').type('> Quote').find('blockquote').should('contain', 'Quote')
  })
})
