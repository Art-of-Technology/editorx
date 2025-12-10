context('/src/Examples/AutolinkValidation/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/AutolinkValidation/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').type('{selectall}{backspace}')
  })

  const validLinks = [
    // [rawTextInput, textThatShouldBeLinked]
    ['https://editorx.dev ', 'https://editorx.dev'],
    ['http://tiptap.dev ', 'http://tiptap.dev'],
    ['https://editorx.dev/ ', 'https://editorx.dev/'],
    ['http://www.tiptap.dev/ ', 'http://www.tiptap.dev/'],
    ['[http://www.example.com/] ', 'http://www.example.com/'],
    ['(http://www.example.com/) ', 'http://www.example.com/'],
  ]

  const invalidLinks = [
    'tiptap.dev',
    'www.tiptap.dev',
    // If you don't type a space, don't autolink
    'https://editorx.dev',
  ]

  validLinks.forEach(([rawTextInput, textThatShouldBeLinked]) => {
    it(`should autolink ${rawTextInput}`, () => {
      cy.get('.editorx').type(rawTextInput)
      cy.get('.editorx a').contains(textThatShouldBeLinked)
    })
  })

  invalidLinks.forEach(rawTextInput => {
    it(`should not autolink ${rawTextInput}`, () => {
      cy.get('.editorx').type(`{selectall}{backspace}${rawTextInput}`)
      cy.get('.editorx a').should('not.exist')
    })
  })

  it('should not relink unset links after entering second link', () => {
    cy.get('.editorx').type('https://editorx.dev {home}')
    cy.get('.editorx').should('have.text', 'https://editorx.dev ')
    cy.get('[data-testid=unsetLink]').click()
    cy.get('.editorx').find('a').should('have.length', 0)
    cy.get('.editorx').type('{end}http://www.example.com/ ')
    cy.get('.editorx').find('a').should('have.length', 1).should('have.attr', 'href', 'http://www.example.com/')
  })

  it('should not relink unset links after hitting next paragraph', () => {
    cy.get('.editorx').type('https://editorx.dev {home}')
    cy.get('.editorx').should('have.text', 'https://editorx.dev ')
    cy.get('[data-testid=unsetLink]').click()
    cy.get('.editorx').find('a').should('have.length', 0)
    cy.get('.editorx').type('{end}typing other text should prevent the link from relinking when hitting enter{enter}')
    cy.get('.editorx').find('a').should('have.length', 0)
  })

  it('should not relink unset links after modifying', () => {
    cy.get('.editorx').type('https://editorx.dev {home}')
    cy.get('.editorx').should('have.text', 'https://editorx.dev ')
    cy.get('[data-testid=unsetLink]').click()
    cy.get('.editorx').find('a').should('have.length', 0)
    cy.get('.editorx').type('{home}').type('{rightArrow}'.repeat('https://'.length)).type('blah')
    cy.get('.editorx').should('have.text', 'https://blahtiptap.dev ')
    cy.get('.editorx').find('a').should('have.length', 0)
  })

  it('should autolink after hitting enter (new paragraph)', () => {
    cy.get('.editorx').type('https://editorx.dev{enter}')
    cy.get('.editorx').should('have.text', 'https://editorx.dev')
    cy.get('.editorx').find('a').should('have.length', 1).should('have.attr', 'href', 'https://editorx.dev')
  })

  it('should autolink after hitting shift-enter (hardbreak)', () => {
    cy.get('.editorx').type('https://editorx.dev{shift+enter}')
    cy.get('.editorx').should('have.text', 'https://editorx.dev')
    cy.get('.editorx').find('a').should('have.length', 1).should('have.attr', 'href', 'https://editorx.dev')
  })
})
