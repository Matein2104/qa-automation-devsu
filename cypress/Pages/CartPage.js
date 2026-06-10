class CartPage {

  validateProduct(product) {
    cy.contains(product).should('exist')
  }

  placeOrder() {
    cy.contains('Place Order').click()
  }
}

export default new CartPage()