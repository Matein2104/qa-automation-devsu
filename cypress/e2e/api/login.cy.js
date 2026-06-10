describe('Login API', () => {

  it('Should login successfully with valid credentials', () => {

    const username = `login_${Date.now()}`
    const password = 'Password123'

    // Crear usuario
    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/signup',
      body: {
        username,
        password
      },
      failOnStatusCode: false
    })

    // Login correcto
    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/login',
      body: {
        username,
        password
      }
    }).then((response) => {

      expect(response.status).to.eq(200)
      expect(response.body).to.not.be.empty

    })

  })

  it('Should not login with invalid credentials', () => {

    const username = `invalid_${Date.now()}`
    const password = 'Password123'

    // Para crear un usuario válido
    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/signup',
      body: {
        username,
        password
      },
      failOnStatusCode: false
    })

    // Login con contraseña incorrecta
    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/login',
      failOnStatusCode: false,
      body: {
        username,
        password: 'WrongPassword'
      }
    }).then((response) => {

      expect(response.status).to.eq(200)

      expect(response.body.errorMessage)
        .to.eq('Wrong password.')

    })

  })

})