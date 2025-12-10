context('/src/Nodes/ListItem/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Nodes/ListItem/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<ul><li>Example Text</li></ul>')
    })
  })

  it('should add a new list item on Enter', () => {
    cy.get('.editorx').type('{enter}2nd Item')

    cy.get('.editorx').find('li:nth-child(1)').should('contain', 'Example Text')

    cy.get('.editorx').find('li:nth-child(2)').should('contain', '2nd Item')
  })

  it('should sink the list item on Tab', () => {
    cy.get('.editorx').type('{enter}').trigger('keydown', { key: 'Tab' })

    cy.get('.editorx').type('2nd Level')

    cy.get('.editorx').find('li:nth-child(1) li').should('contain', '2nd Level')
  })

  it('should lift the list item on Shift+Tab', () => {
    cy.get('.editorx')
      .type('{enter}')
      .trigger('keydown', { key: 'Tab' })
      .trigger('keydown', { shiftKey: true, key: 'Tab' })

    cy.get('.editorx').type('1st Level')

    cy.get('.editorx').find('li:nth-child(2)').should('contain', '1st Level')
  })
})
