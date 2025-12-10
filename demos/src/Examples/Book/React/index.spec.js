context('/src/Examples/Book/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/Book/React/')
  })

  it('should have a working tiptap instance', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      // eslint-disable-next-line
      expect(editor).to.not.be.null
    })
  })
})
