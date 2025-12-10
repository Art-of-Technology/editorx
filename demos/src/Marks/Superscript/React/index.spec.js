context('/src/Marks/Superscript/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Marks/Superscript/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p>Example Text</p>')
      cy.get('.editorx').type('{selectall}')
    })
  })

  it('should transform inline style to sup tags', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p><span style="vertical-align: super">Example Text</span></p>')
      expect(editor.getHTML()).to.eq('<p><sup>Example Text</sup></p>')
    })
  })

  it('sould omit inline style with a different vertical align', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.setContent('<p><span style="vertical-align: middle">Example Text</span></p>')
      expect(editor.getHTML()).to.eq('<p>Example Text</p>')
    })
  })

  it('the button should make the selected text bold', () => {
    cy.get('button:first').click()

    cy.get('.editorx').find('sup').should('contain', 'Example Text')
  })

  it('the button should toggle the selected text bold', () => {
    cy.get('button:first').click()
    cy.get('.editorx').type('{selectall}')
    cy.get('button:first').click()
    cy.get('.editorx sup').should('not.exist')
  })
})
