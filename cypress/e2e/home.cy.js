describe('Home page', () => {
  it('loads successfully', () => {
    cy.visit('/')
    cy.contains('ShowCase')
  })

  it('navigates to products page', () => {
    cy.visit('/')
    cy.contains('Productos').click()
    cy.url().should('include', '/products')
  })
})
