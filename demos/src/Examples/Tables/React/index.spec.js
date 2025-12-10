context('/src/Examples/Tables/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/Tables/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
      cy.get('button').contains('Insert table').click()
    })
  })

  it('adds a table with three columns and three rows', () => {
    cy.get('.editorx table').should('exist')

    cy.get('.editorx table tr').should('exist').should('have.length', 3)

    cy.get('.editorx table th').should('exist').should('have.length', 3)

    cy.get('.editorx table td').should('exist').should('have.length', 6)
  })

  it('adds & delete columns', () => {
    cy.get('button').contains('Add column before').click()
    cy.get('.editorx table th').should('have.length', 4)

    cy.get('button').contains('Add column after').click()
    cy.get('.editorx table th').should('have.length', 5)

    cy.get('button').contains('Delete column').click().click()
    cy.get('.editorx table th').should('have.length', 3)
  })

  it('adds & delete rows', () => {
    cy.get('button').contains('Add row before').click()
    cy.get('.editorx table tr').should('have.length', 4)

    cy.get('button').contains('Add row after').click()
    cy.get('.editorx table tr').should('have.length', 5)

    cy.get('button').contains('Delete row').click().click()
    cy.get('.editorx table tr').should('have.length', 3)
  })

  it('should delete table', () => {
    cy.get('button').contains('Delete table').click()
    cy.get('.editorx table').should('not.exist')
  })

  it('should merge cells', () => {
    cy.get('.editorx').type('{shift}{rightArrow}')
    cy.get('button').contains('Merge cells').click()
    cy.get('.editorx table th').should('have.length', 2)
  })

  it('should split cells', () => {
    cy.get('.editorx').type('{shift}{rightArrow}')
    cy.get('button').contains('Merge cells').click()
    cy.get('.editorx table th').should('have.length', 2)
    cy.get('button').contains('Split cell').click()
    cy.get('.editorx table th').should('have.length', 3)
  })

  it('should toggle header columns', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.toggleHeaderColumn()
      cy.get('.editorx table th').should('have.length', 5)
    })
  })

  it('should toggle header row', () => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.toggleHeaderRow()
      cy.get('.editorx table th').should('have.length', 0)
    })
  })

  it('should merge split', () => {
    cy.get('.editorx').type('{shift}{rightArrow}')
    cy.get('button').contains('Merge cells').click()
    cy.get('.editorx th[colspan="2"]').should('exist')
    cy.get('button').contains('Merge or split').click()
    cy.get('.editorx th[colspan="2"]').should('not.exist')
  })

  it('should set cell attribute', () => {
    cy.get('.editorx').type('{downArrow}')
    cy.get('button').contains('Set cell attribute').click()
    cy.get('.editorx table td[style]').should('have.attr', 'style', 'background-color: #FAF594')
  })

  it('should move focus to next or prev cell', () => {
    cy.get('.editorx').type('Column 1')
    cy.get('button').contains('Go to next cell').click()
    cy.get('.editorx').type('Column 2')
    cy.get('button').contains('Go to previous cell').click()

    cy.get('.editorx th').then(elements => {
      expect(elements[0].innerText).to.equal('Column 1')
      expect(elements[1].innerText).to.equal('Column 2')
    })
  })
})
