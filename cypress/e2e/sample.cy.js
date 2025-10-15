describe('BrowserStack Demo + Percy', () => {

  it('should add a product to the cart and take a snapshot', () => {
    // Visit demo site
    cy.visit('https://bstackdemo.com');

    // Wait for products to load
    cy.get('.shelf-item', { timeout: 10000 }).should('have.length.greaterThan', 0);

    // Get the first product and store its name dynamically
    cy.get('.shelf-item').first().within(() => {
      cy.get('.shelf-item__title').invoke('text').as('productName');
      cy.get('.shelf-item__buy-btn').click();
    });

    // Verify product added and take visual snapshot
    cy.get('@productName').then((name) => {
      cy.get('.float-cart__content', { timeout: 10000 }).should('contain', name.trim());
      cy.percySnapshot('Cart after adding product');
    });

  });

});
