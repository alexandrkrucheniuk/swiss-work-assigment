export const ST_MARY_AXE_BUILDING_ID = '30-st-mary-axe';

export function openBuildingEditor(buildingId: string = ST_MARY_AXE_BUILDING_ID): void {
  cy.visit('/buildings');
  cy.get('[data-cy="buildings-page"]').should('be.visible');
  cy.get(`[data-cy="edit-building-${buildingId}"]`).click();
  cy.url().should('include', `/buildings/${buildingId}`);
  cy.get('[data-cy="building-edit-page"]').should('be.visible');
}
