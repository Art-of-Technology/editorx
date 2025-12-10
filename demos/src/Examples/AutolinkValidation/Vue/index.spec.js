context('/src/Examples/AutolinkValidation/Vue/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/AutolinkValidation/Vue/')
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
})
