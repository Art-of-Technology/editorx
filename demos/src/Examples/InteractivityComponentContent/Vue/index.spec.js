context('/src/Examples/InteractivityComponentContent/Vue/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/InteractivityComponentContent/Vue/')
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

  it('should allow text editing inside component', () => {
    cy.get('.editorx .vue-component .content')
      .invoke('attr', 'contentEditable', true)
      .invoke('text', '')
      .type('Hello World!')
      .should('have.text', 'Hello World!')
  })

  it('should allow text editing inside component with markdown text', () => {
    cy.get('.editorx .vue-component .content')
      .invoke('attr', 'contentEditable', true)
      .invoke('text', '')
      .type('Hello World! This is **bold**.')
      .should('have.text', 'Hello World! This is bold.')

    cy.get('.editorx .vue-component .content strong').should('exist')
  })

  it('should remove node via selectall', () => {
    cy.get('.editorx .vue-component').should('have.length', 1)

    cy.get('.editorx').type('{selectall}{backspace}')

    cy.get('.editorx .vue-component').should('have.length', 0)
  })
})
