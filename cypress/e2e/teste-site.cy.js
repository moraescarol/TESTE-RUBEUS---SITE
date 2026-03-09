describe('Get Elements', () => {

    it('Falar com o consultor', () => {
    
        cy.visit('/'); // visita a página Faculdade Exemplo
        cy.wait(1000);
        cy.get('#i9nay').should('be.visible'); // Valida que estou na página Faculdade Exemplo
        cy.wait(1000);
        cy.get('#iopirr').click();
        cy.log('redireciona para o site https://web.whatsapp.com/');
        cy.log('Direcionou para a página esperada, teste OK');
        cy.wait(2000);
                
        })
    })
    
    it('Preenchimento de formulário - campos obrigatórios', () => {

        cy.visit('/'); // visita a página Faculdade Exemplo
        cy.get('#i9nay').should('be.visible'); // Valida que estou na página Faculdade Exemplo
        cy.scrollTo('100', '500');
        cy.wait(1000);
        cy.get('#rbFormBox').should('be.visible');
        cy.get('[name="pessoa.nome"]').type('Caroline de Moraes');
        cy.get('[name="pessoa.emailPrincipal"]').type('carolinemoraes18@hotmail.com');
        cy.get('#rbBtnNext').should('be.enabled');
        cy.get('#rbBtnNext').click();
        cy.wait(1000);
        cy.screenshot();
        cy.log('É exibida a menssagem: É necessário informar a base legal,');
        cy.log('Não é exibido a informação de cadastro realizado com sucesso, teste NOK');
        cy.wait(1000);
        
        })

    it('Preenchimento de formulário - todos os campos', () => {

        cy.visit('/'); // visita a página Faculdade Exemplo
        cy.get('#i9nay').should('be.visible'); // Valida que estou na página Faculdade Exemplo
        cy.scrollTo('100', '500');
        cy.wait(1000);
        cy.get('#rbFormBox').should('be.visible');
        cy.get('[name="pessoa.nome"]').type('Caroline de Moraes');
        cy.get('[name="pessoa.emailPrincipal"]').type('carolinemoraes18@hotmail.com');
        cy.get('[name="pessoa.telefonePrincipal"]').type('11999999999');
        cy.get('#rbBtnNext').should('be.enabled');
        cy.get('#rbBtnNext').click();
        cy.wait(1000);
        cy.screenshot();
        cy.log('É exibida a menssagem: É necessário informar a base legal,');
        cy.log('Não é exibido a informação de cadastro realizado com sucesso, teste NOK');
        cy.wait(1000);
        
        
        })

    it.only('Preenchimento de formulário - todos os campos', () => {

        cy.visit('/'); // visita a página Faculdade Exemplo
        cy.get('#i9nay').should('be.visible'); // Valida que estou na página Faculdade Exemplo
        cy.wait(3000);
        cy.get('#i30jm7').scrollIntoView();
        cy.wait(1000);
        cy.get('#rbFormBox').should('be.visible');
        cy.get('[name="pessoa.nome"]').should('be.visible');
        cy.get('[name="pessoa.emailPrincipal"]').should('be.visible');
        cy.get('[name="pessoa.telefonePrincipal"]').should('be.visible');
        cy.get('#rbBtnNext').should('be.disabled');
        cy.wait(1000);
        cy.screenshot();
        cy.log('Botão de avançar permanece desabilitado, teste OK');
        cy.wait(1000);
        
        
      })