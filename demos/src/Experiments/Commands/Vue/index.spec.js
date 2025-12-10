context('/src/Experiments/Commands/Vue/', () => {
  beforeEach(() => {
    cy.visit('/src/Experiments/Commands/Vue/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.commands.clearContent()
    })
  })

  it('should open a popup after typing a slash', () => {
    const items = [{ tag: 'h1' }, { tag: 'h2' }, { tag: 'strong' }, { tag: 'em' }]

    items.forEach((item, i) => {
      cy.get('.editorx').type('{selectall}{backspace}/')
      cy.get('.dropdown-menu').should('exist')
      cy.get('.dropdown-menu button').eq(i).click()
      cy.get('.editorx').type(`I am a ${item.tag}`)
      cy.get(`.editorx ${item.tag}`).should('exist').should('have.text', `I am a ${item.tag}`)
    })
  })

  it('should close the popup without any command via esc', () => {
    cy.get('.editorx').type('{selectall}{backspace}/')
    cy.get('.dropdown-menu').should('exist')
    cy.get('.editorx').type('{esc}')
    cy.get('.dropdown-menu').should('not.exist')
  })

  it('should open the popup when the cursor is after a slash', () => {
    cy.get('.editorx').type('{selectall}{backspace}/')
    cy.get('.dropdown-menu').should('exist')
    cy.get('.editorx').type('{leftArrow}')
    cy.get('.dropdown-menu').should('not.exist')
    cy.get('.editorx').type('{rightArrow}')
    cy.get('.dropdown-menu').should('exist')
  })
})
