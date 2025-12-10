context('/src/Examples/MarkdownShortcuts/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/MarkdownShortcuts/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })
  })

  it('should make a h1', () => {
    cy.get('.editorx').type('# Headline').find('h1').should('contain', 'Headline')
  })

  it('should make a h2', () => {
    cy.get('.editorx').type('## Headline').find('h2').should('contain', 'Headline')
  })

  it('should make a h3', () => {
    cy.get('.editorx').type('### Headline').find('h3').should('contain', 'Headline')
  })

  it('should make a h4', () => {
    cy.get('.editorx').type('#### Headline').find('h4').should('contain', 'Headline')
  })

  it('should make a h5', () => {
    cy.get('.editorx').type('##### Headline').find('h5').should('contain', 'Headline')
  })

  it('should make a h6', () => {
    cy.get('.editorx').type('###### Headline').find('h6').should('contain', 'Headline')
  })

  it('should create inline code', () => {
    cy.get('.editorx').type('`$foobar`').find('code').should('contain', '$foobar')
  })

  it('should create a code block without language', () => {
    cy.get('.editorx').type('``` {enter}const foo = bar{enter}```').find('pre').should('contain', 'const foo = bar')
  })

  it('should create a bullet list from asteriks', () => {
    cy.get('.editorx').type('* foobar').find('ul').should('contain', 'foobar')
  })

  it('should create a bullet list from dashes', () => {
    cy.get('.editorx').type('- foobar').find('ul').should('contain', 'foobar')
  })

  it('should create a bullet list from pluses', () => {
    cy.get('.editorx').type('+ foobar').find('ul').should('contain', 'foobar')
  })

  it('should create a ordered list', () => {
    cy.get('.editorx').type('1. foobar').find('ol').should('contain', 'foobar')
  })

  it('should create a blockquote', () => {
    cy.get('.editorx').type('> foobar').find('blockquote').should('contain', 'foobar')
  })
})
