import { openBuildingEditor, ST_MARY_AXE_BUILDING_ID } from '../../support/building-editor.helpers';

describe('Navigation: buildings list → building editor', () => {
  it('navigates from list to editor and renders address, description, and nickname section', () => {
    openBuildingEditor(ST_MARY_AXE_BUILDING_ID);

    cy.get('[data-cy="building-edit-title"]').should('contain.text', ST_MARY_AXE_BUILDING_ID);
    cy.get('[data-cy="input-address"]').should('be.visible').and('not.have.value', '');
    cy.get('[data-cy="input-description"]').should('be.visible').and('not.have.value', '');
    cy.get('[data-cy="nickname-section"]').should('be.visible');
    cy.get('[data-cy="btn-save"]').should('be.enabled');
  });
});
