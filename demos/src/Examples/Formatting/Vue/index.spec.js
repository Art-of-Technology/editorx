context('/src/Examples/Formatting/Vue/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/Formatting/Vue/')
  })

  beforeEach(() => {
    cy.get('.editorx').type('{selectall}{backspace}')
  })

  const marks = [{ label: 'Highlight', mark: 'mark' }]

  marks.forEach(m => {
    it(`sets ${m.label}`, () => {
      cy.get('.editorx').type('Hello world.{selectall}')
      cy.get('button').contains(m.label).click()
      cy.get('.editorx mark').should('exist')
    })
  })

  const alignments = [
    { label: 'Left', alignment: 'left' },
    { label: 'Center', alignment: 'center' },
    { label: 'Right', alignment: 'right' },
    { label: 'Justify', alignment: 'justify' },
  ]

  alignments.forEach(a => {
    it(`sets ${a.label}`, () => {
      cy.get('.editorx').type('Hello world.{selectall}')
      cy.get('button').contains(a.label).click()
      if (a.alignment !== 'left') {
        cy.get('.editorx p').should('have.css', 'text-align', a.alignment)
      }
    })
  })
})
