import { openBuildingEditor } from '../../support/building-editor.helpers';

describe('Nickname editor: add/remove rows and empty list', () => {
  it('adds a row without immediate error, then validates after first input', () => {
    openBuildingEditor();

    cy.get('[data-cy="btn-add-nickname"]').click();
    cy.get('[data-cy="input-nickname-2"]').should('be.visible');
    cy.get('[data-cy="nickname-error-2"]').should('not.exist');

    cy.get('[data-cy="input-nickname-2"]').type('brick');
    cy.get('[data-cy="nickname-error-2"]').should('be.visible');
    cy.get('[data-cy="btn-save"]').should('be.disabled');

    cy.get('[data-cy="input-nickname-2"]').clear().type('apex');
    cy.get('[data-cy="nickname-error-2"]').should('not.exist');
    cy.get('[data-cy="btn-save"]').should('be.enabled');
  });

  it('removes all nickname rows and keeps save enabled (optional empty list)', () => {
    openBuildingEditor();

    cy.get('[data-cy^="btn-remove-nickname-"]').then((buttons) => {
      const count = buttons.length;
      for (let i = 0; i < count; i += 1) {
        cy.get('[data-cy="btn-remove-nickname-0"]').click();
      }
    });

    cy.get('[data-cy^="nickname-row-"]').should('have.length', 0);
    cy.get('[data-cy="btn-save"]').should('be.enabled');
  });
});
