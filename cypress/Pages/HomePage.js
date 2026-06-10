class HomePage {

  visit() {
    cy.visit('https://www.demoblaze.com')
  }

  selectProduct(productName) {
    cy.contains(productName).click()
  }

  addToCart() {
    cy.contains('Add to cart').click()
  }

  goHome() {
    cy.contains('Home').click()
  }

  goToCart() {
    cy.contains('Cart').click()
  }
}

export default new HomePage()