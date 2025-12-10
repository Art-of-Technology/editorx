context('/src/Examples/CustomParagraph/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/CustomParagraph/React/')
  })

  it('should have a working tiptap instance', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      // eslint-disable-next-line
      expect(editor).to.not.be.null
    })
  })

  it('should have a paragraph and text length', () => {
    cy.get('.editorx p')
      .should('exist')
      .should('have.text', 'Each line shows the number of characters in the paragraph.')
    cy.get('.editorx .label').should('exist').should('have.text', '58')
  })

  it('should have new paragraph', () => {
    cy.get('.editorx').type('{selectall}{moveToEnd}{enter}')
    cy.get('.editorx p').eq(1).should('exist').should('have.text', '')
    cy.get('.editorx .label').eq(1).should('exist').should('have.text', '0')
  })
})
