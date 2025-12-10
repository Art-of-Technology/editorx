context('/src/Nodes/OrderedList/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Nodes/OrderedList/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p>')
      cy.get('.editorx').type('{selectall}')
    })
  })

  it('should parse ordered lists correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<ol><li><p>Example Text</p></li></ol>')
      expect(editor.getHTML()).to.eq('<ol><li><p>Example Text</p></li></ol>')
    })
  })

  it('should parse ordered lists without paragraphs correctly', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<ol><li>Example Text</li></ol>')
      expect(editor.getHTML()).to.eq('<ol><li><p>Example Text</p></li></ol>')
    })
  })

  it('the button should make the selected line a ordered list item', () => {
    cy.get('.editorx ol').should('not.exist')

    cy.get('.editorx ol li').should('not.exist')

    cy.get('button:nth-child(1)').click()

    cy.get('.editorx').find('ol').should('contain', 'Example Text')

    cy.get('.editorx').find('ol li').should('contain', 'Example Text')
  })

  it('the button should toggle the ordered list', () => {
    cy.get('.editorx ol').should('not.exist')

    cy.get('button:nth-child(1)').click()

    cy.get('.editorx').find('ol').should('contain', 'Example Text')

    cy.get('button:nth-child(1)').click()

    cy.get('.editorx ol').should('not.exist')
  })

  it('should make the paragraph an ordered list keyboard shortcut is pressed', () => {
    cy.get('.editorx')
      .trigger('keydown', { modKey: true, shiftKey: true, key: '7' })
      .find('ol li')
      .should('contain', 'Example Text')
  })

  it('should leave the list with double enter', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })

    cy.get('.editorx').type('1. List Item 1{enter}{enter}Paragraph')

    cy.get('.editorx').find('li').its('length').should('eq', 1)

    cy.get('.editorx').find('p').should('contain', 'Paragraph')
  })

  it('should make a ordered list from a number', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })

    cy.get('.editorx').type('1. List Item 1{enter}List Item 2')

    cy.get('.editorx').find('li:nth-child(1)').should('contain', 'List Item 1')

    cy.get('.editorx').find('li:nth-child(2)').should('contain', 'List Item 2')
  })

  it('should make a ordered list from a number other than number one', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })

    cy.get('.editorx').type('2. List Item 1{enter}List Item 2')

    cy.get('.editorx').find('li:nth-child(1)').should('contain', 'List Item 1')
    cy.get('.editorx').find('li:nth-child(2)').should('contain', 'List Item 2')
  })

  it('should remove the ordered list after pressing backspace', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })

    cy.get('.editorx').type('1. {backspace}Example')

    cy.get('.editorx').find('p').should('contain', '1. Example')
  })
})
