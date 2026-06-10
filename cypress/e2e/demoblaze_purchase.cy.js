import HomePage from '../../Pages/HomePage'
import CartPage from '../../Pages/CartPage'
import PurchasePage from '../../Pages/PurchasePage'

describe('Demoblaze Purchase Flow', () => {

  beforeEach(() => {
    cy.fixture('purchaseData').as('data')
  })

  it('Should add two products and complete purchase', function () {

    HomePage.visit()

    HomePage.selectProduct('Samsung galaxy s6')
    HomePage.addToCart()

    cy.on('window:alert', (text) => {
      expect(text).to.contains('Product added')
    })

    HomePage.goHome()

    HomePage.selectProduct('Nokia lumia 1520')
    HomePage.addToCart()

    HomePage.goToCart()

    CartPage.validateProduct('Samsung galaxy s6')
    CartPage.validateProduct('Nokia lumia 1520')

    CartPage.placeOrder()

    PurchasePage.fillForm(this.data)

    PurchasePage.purchase()

    PurchasePage.validateSuccess()
  })

})