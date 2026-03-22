import { openBuildingEditor } from '../../support/building-editor.helpers';

describe('Nickname validation: async rule (starts with a)', () => {
  it('disables save when nickname is invalid and enables after valid input', () => {
    openBuildingEditor();

    cy.get('[data-cy="input-nickname-0"]').clear().type('beta');
    cy.get('[data-cy="nickname-error-0"]').should('be.visible');
    cy.get('[data-cy="btn-save"]').should('be.disabled');

    cy.get('[data-cy="input-nickname-0"]').clear().type('atlas');
    cy.get('[data-cy="nickname-error-0"]').should('not.exist');
    cy.get('[data-cy="btn-save"]').should('be.enabled');
  });
});
