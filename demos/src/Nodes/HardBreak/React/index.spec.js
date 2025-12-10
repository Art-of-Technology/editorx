context('/src/Nodes/HardBreak/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Nodes/HardBreak/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p>')
    })
  })

  it('should parse hard breaks correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example<br>Text</p>')
      expect(editor.getHTML()).to.eq('<p>Example<br>Text</p>')
    })
  })

  it('should parse hard breaks with self-closing tag correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example<br />Text</p>')
      expect(editor.getHTML()).to.eq('<p>Example<br>Text</p>')
    })
  })

  it('the button should add a line break', () => {
    cy.get('.editorx br').should('not.exist')

    cy.get('button:first').click()

    cy.get('.editorx br').should('exist')
  })

  it('the default keyboard shortcut should add a line break', () => {
    cy.get('.editorx br').should('not.exist')

    cy.get('.editorx').trigger('keydown', { shiftKey: true, key: 'Enter' })

    cy.get('.editorx br').should('exist')
  })

  it('the alternative keyboard shortcut should add a line break', () => {
    cy.get('.editorx br').should('not.exist')

    cy.get('.editorx').trigger('keydown', { modKey: true, key: 'Enter' })

    cy.get('.editorx br').should('exist')
  })
})
