describe('Home Page', () => {
    beforeEach(() => {
      cy.visit('/');
    });
  
    it('displays the platform title', () => {
      cy.get('h1').should('contain', 'Re-di');
    });
  
    it('has a working get started button', () => {
      cy.get('button').contains('Get Started').should('be.visible');
    });
  });
  