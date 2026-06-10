class PurchasePage {

  fillForm(data) {
    cy.get('#name').type(data.name)
    cy.get('#country').type(data.country)
    cy.get('#city').type(data.city)
    cy.get('#card').type(data.card)
    cy.get('#month').type(data.month)
    cy.get('#year').type(data.year)
  }

  purchase() {
    cy.contains('Purchase').click()
  }

  validateSuccess() {
    cy.contains('Thank you for your purchase!')
      .should('be.visible')
  }
}

export default new PurchasePage()