describe("Agenda de Contatos - EBAC", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  it("Deve incluir um contato", () => {
    cy.get('input[placeholder="Nome"]').type("Maria Silva");
    cy.get('input[placeholder="Email"]').type("maria@email.com");
    cy.get('input[placeholder="Telefone"]').type("11988887777");

    cy.contains("Adicionar").click();

    cy.contains("Maria Silva").should("exist");
    cy.contains("maria@email.com").should("exist");
    cy.contains("11988887777").should("exist");
  });

  it("Deve alterar um contato", () => {
    cy.contains("Maria Silva")
      .parent()
      .find("button")
      .contains("Editar")
      .click();

    cy.get('input[placeholder="Nome"]')
      .clear()
      .type("Maria Silva Editada");

    cy.contains("Salvar").click();

    cy.contains("Maria Silva Editada").should("exist");
  });

  it("Deve remover um contato", () => {
    cy.contains("Maria Silva Editada")
      .parent()
      .find("button")
      .contains("Excluir")
      .click();

    cy.contains("Maria Silva Editada").should("not.exist");
  });

});
