context('/src/Examples/Savvy/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/Savvy/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })
  })

  const tests = [
    ['(c)', '©'],
    ['->', '→'],
    ['>>', '»'],
    ['1/2', '½'],
    ['!=', '≠'],
    ['--', '—'],
    ['1x1', '1×1'],
    [':-) ', '🙂'],
    ['<3 ', '❤️'],
    ['>:P ', '😜'],
  ]

  tests.forEach(test => {
    it(`should parse ${test[0]} correctly`, () => {
      cy.get('.editorx').type(`${test[0]} `).should('contain', test[1])
    })
  })

  it('should parse hex colors correctly', () => {
    cy.get('.editorx').type('#FD9170').find('.color')
  })
})
