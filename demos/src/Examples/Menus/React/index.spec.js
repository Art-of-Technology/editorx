context('/src/Examples/Menus/React/', () => {
  beforeEach(() => {
    cy.visit('/src/Examples/Menus/React/')
  })

  beforeEach(() => {
    cy.get('.editorx').then(([{ editor }]) => {
      editor.chain().focus().clearContent().run()
    })
  })

  it('should show menu when the editor is empty', () => {
    cy.get('body').find('.floating-menu')
  })

  it('should show menu when text is selected', () => {
    cy.get('.editorx').type('Test').type('{selectall}')

    cy.get('body').find('.bubble-menu')
  })

  const marks = [
    {
      button: 'Bold',
      tag: 'strong',
    },
    {
      button: 'Italic',
      tag: 'em',
    },
    {
      button: 'Strike',
      tag: 's',
    },
  ]

  marks.forEach(mark => {
    it(`should apply ${mark.button} correctly`, () => {
      cy.get('.editorx').type('Test').type('{selectall}')

      cy.get('body').find('.bubble-menu').contains(mark.button).click()

      cy.get('.editorx').find(`p ${mark.tag}`)
    })
  })
})
