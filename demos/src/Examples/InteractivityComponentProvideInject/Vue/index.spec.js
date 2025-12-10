context('/src/Examples/InteractivityComponentProvideInject/Vue/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/InteractivityComponentProvideInject/Vue/')
  })

  it('should have a working tiptap instance', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      // eslint-disable-next-line
      expect(editor).to.not.be.null
    })
  })

  it('should render a custom node', () => {
    cy.get('.editorx .vue-component').should('have.length', 1)
  })

  it('should have global and all injected values', () => {
    const expectedTexts = ['globalValue', 'appValue', 'indexValue', 'editorValue']

    cy.get('.editorx .vue-component p').each((p, index) => {
      cy.wrap(p).should('have.text', expectedTexts[index])
    })
  })
})
