context('/src/Nodes/BulletList/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Nodes/BulletList/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p>')
      cy.get('.editorx').type('{selectall}')
    })
  })

  it('should parse unordered lists correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<ul><li><p>Example Text</p></li></ul>')
      expect(editor.getHTML()).to.eq('<ul><li><p>Example Text</p></li></ul>')
    })
  })

  it('should parse unordered lists without paragraphs correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<ul><li>Example Text</li></ul>')
      expect(editor.getHTML()).to.eq('<ul><li><p>Example Text</p></li></ul>')
    })
  })

  it('the button should make the selected line a bullet list item', () => {
    cy.get('.editorx ul').should('not.exist')

    cy.get('.editorx ul li').should('not.exist')

    cy.get('button:nth-child(1)').click()

    cy.get('.editorx').find('ul').should('contain', 'Example Text')

    cy.get('.editorx').find('ul li').should('contain', 'Example Text')
  })

  it('the button should toggle the bullet list', () => {
    cy.get('.editorx ul').should('not.exist')

    cy.get('button:nth-child(1)').click()

    cy.get('.editorx').find('ul').should('contain', 'Example Text')

    cy.get('button:nth-child(1)').click()

    cy.get('.editorx ul').should('not.exist')
  })

  it('should leave the list with double enter', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })

    cy.get('.editorx').type('- List Item 1{enter}{enter}Paragraph')

    cy.get('.editorx').find('li').its('length').should('eq', 1)

    cy.get('.editorx').find('p').should('contain', 'Paragraph')
  })

  it('should make the paragraph a bullet list keyboard shortcut is pressed', () => {
    cy.get('.editorx')
      .trigger('keydown', { modKey: true, shiftKey: true, key: '8' })
      .find('ul li')
      .should('contain', 'Example Text')
  })

  it('should make a bullet list from an asterisk', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })

    cy.get('.editorx').type('* List Item 1{enter}List Item 2')

    cy.get('.editorx').find('li:nth-child(1)').should('contain', 'List Item 1')

    cy.get('.editorx').find('li:nth-child(2)').should('contain', 'List Item 2')
  })

  it('should make a bullet list from a dash', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })

    cy.get('.editorx').type('- List Item 1{enter}List Item 2')

    cy.get('.editorx').find('li:nth-child(1)').should('contain', 'List Item 1')

    cy.get('.editorx').find('li:nth-child(2)').should('contain', 'List Item 2')
  })

  it('should make a bullet list from a plus', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })

    cy.get('.editorx').type('+ List Item 1{enter}List Item 2')

    cy.get('.editorx').find('li:nth-child(1)').should('contain', 'List Item 1')

    cy.get('.editorx').find('li:nth-child(2)').should('contain', 'List Item 2')
  })

  it('should remove the bullet list after pressing backspace', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })

    cy.get('.editorx').type('* {backspace}Example')

    cy.get('.editorx').find('p').should('contain', '* Example')
  })
})
