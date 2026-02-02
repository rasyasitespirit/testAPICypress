describe('Categories HTTP Request', () => {
    // GET All Data Categories Request
    it('GET Request', () => {
        cy.request('GET', 'http://127.0.0.1:8000/api/categories')
        .its('status')
        .should('equal', 200)
    });
    
    // GET Category By ID Request
    it('GET By ID Request', () => {
        cy.request('GET', 'http://127.0.0.1:8000/api/categories/1')
        .its('status')
        .should('equal', 200)
    });
    
    // POST Category Request
    it('POST Request', () => {
        cy.request({
            method: 'POST',
            url: 'http://127.0.0.1:8000/api/categories',
            body: {
                category_name: 'Electronics'
            }
        })
        .its('status')
        .should('equal', 201)
    });
    
    // PATCH Category Request
    it('PATCH Request', () => {
        cy.request({
            method: 'PATCH',
            url: 'http://127.0.0.1:8000/api/categories/1',
            body: {
                category_name: 'Updated Category'
            }
        })
        .its('status')
        .should('equal', 200)
    });
    
    // DELETE Category Request
    it('DELETE Request', () => {
        cy.request('DELETE', 'http://127.0.0.1:8000/api/categories/1')
        .its('status')
        .should('equal', 200)
    });
});