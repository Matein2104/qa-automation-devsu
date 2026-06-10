describe('Signup API', () => {

  it('Should create a new user successfully', () => {

    const username = `user_${Date.now()}`

    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/signup',
      body: {
        username: username,
        password: 'Password123'
      }
    }).then((response) => {

      expect(response.status).to.eq(200)
      expect(response.body).to.be.empty

    })

  })

  it('Should not allow creation of an existing user', () => {

    const username = `existing_${Date.now()}`

    // Crear usuario por primera vez
    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/signup',
      body: {
        username: username,
        password: 'Password123'
      }
    })

    // Para intentar crear nuevamente
    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/signup',
      failOnStatusCode: false,
      body: {
        username: username,
        password: 'Password123'
      }
    }).then((response) => {

      expect(response.status).to.eq(200)
      expect(response.body.errorMessage)
        .to.eq('This user already exist.')

    })

  })

})