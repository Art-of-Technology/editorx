context('/src/Examples/Book/Vue/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/Book/Vue/')
  })

  it('should have a working tiptap instance', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      // eslint-disable-next-line
      expect(editor).to.not.be.null
    })
  })
})
