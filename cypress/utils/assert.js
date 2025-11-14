export function assertUrlIncludes(expectedUrl) {
    cy.url().should('include', expectedUrl);
}

export function assertUrlEquals(expectedUrl) {
    cy.url().should('eq', expectedUrl);
}
