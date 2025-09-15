describe('Fundamentals Tests', () => {
  beforeEach(()=>{
    cy.visit('/fundamentals')
  })
  it('Contains correct header text', () => {
    
    cy.getDataTest('fundamentals-header').should('contain.text','Fundam')
    
  })
  it('Accordion works correctly', () => {
    
    cy.get('[data-test="typography-item-1"]').should('not.visible')
    cy.get('[data-test="typography-item-2"]').should('not.visible')
    cy.get('[data-test="typography-item-3"]').should('not.visible')
    cy.get('[data-test="typography-item-4"]').should('not.visible')
    cy.get('[data-test="typography-item-5"]').should('not.visible')
    cy.get('[data-test="typography-item-6"]').should('not.visible')
    cy.get('[data-test="typography-item-7"]').should('not.visible')
    cy.getDataTest('accordion-item-1').click()
    cy.get('[data-test="typography-item-1"]').should('be.visible')
    cy.get('[data-test="accordion-item-1"] div[role="button"').click()
    cy.get('[data-test="typography-item-1"]').should('not.be.visible')
    

  })
})