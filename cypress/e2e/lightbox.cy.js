/// <reference types="cypress" />

context('Lightbox', () => {

    beforeEach(() => {
        cy.visit('../../pages/lightbox.html');
    });

    it('ouvre la lightbox au clic sur image', () => {

        // Vérifie que la lightbox est fermée au chargement
        cy.dataCy('lightbox').should('not.be.visible');

        // Ouvre la lightbox en cliquant sur l'image
        cy.dataCy('imageClick').first().click();

        // Vérifie que la lightbox est visible
        cy.dataCy('lightbox').should('be.visible');

    });

    it('ferme la lightbox au clic en dehors', () => {

        // Ouvre la lightbox
        cy.dataCy('imageClick').click();

        // Vérifie que la lightbox est visible
        cy.dataCy('lightbox').should('be.visible');

        // Clique sur le fond de la lightbox
        cy.dataCy('overlay').click('topLeft');

        // Vérifie que la lightbox est fermée
        cy.dataCy('lightbox').should('not.be.visible');

    });

    it('Mention j aime', () => {

        // Ouvre la lightbox
        cy.dataCy('imageClick').click();

        // Ajoute un j'aime
        cy.dataCy('isLiked').click();

        // Vérifie le compteur dans la lightbox
        cy.dataCy('countLikeLightbox').should('have.text', '1');

        // Ferme la lightbox
        cy.dataCy('overlay').click('topLeft');

        // Vérifie le compteur sur la miniature
        cy.dataCy('countLike').should('have.text', '1');

    });

    it('Mention not j aime', () => {

        // Ouvre la lightbox
        cy.dataCy('imageClick').click();

        // Ajoute un j'aime
        cy.dataCy('isLiked').click();

        // Retire le j'aime
        cy.dataCy('isNotLiked').click();

        // Vérifie le compteur dans la lightbox
        cy.dataCy('countLikeLightbox').should('have.text', '0');

        // Ferme la lightbox
        cy.dataCy('overlay').click('topLeft');

        // Vérifie le compteur sur la miniature
        cy.dataCy('countLike').should('have.text', '0');

    });

    it('Ajout commentaire', () => {

        // Ouvre la lightbox
        cy.dataCy('imageClick').click();

        // Saisit un commentaire
        cy.dataCy('CommentInput').type('Cypress is awesome');

        // Publie le commentaire
        cy.dataCy('SubmitComment').click();

        // Vérifie que le commentaire est affiché
        cy.dataCy('commentBody')
            .should('contain', 'Cypress is awesome');

    });

    it('Ajout commentaire puis suppression du texte = bouton désactivé', () => {

        // Ouvre la lightbox
        cy.dataCy('imageClick').click();

        // Saisit puis efface un commentaire
        cy.dataCy('CommentInput')
            .type('Bonjour')
            .clear();

        // Vérifie que le bouton de publication est désactivé
        cy.dataCy('SubmitComment')
            .should('be.disabled');

    });

    it('Option qui cache les commentaires', () => {

        // Ouvre la lightbox
        cy.dataCy('imageClick').click();

        // Ajoute un commentaire
        cy.dataCy('CommentInput').type('Cypress is awesome');

        // Publie le commentaire
        cy.dataCy('SubmitComment').click();

        // Vérifie que le commentaire est affiché
        cy.dataCy('commentBody')
            .should('contain', 'Cypress is awesome');

        // Masque les commentaires
        cy.dataCy('HideComment').click();

        // Vérifie que les commentaires ne sont plus visibles
        cy.dataCy('commentBody')
            .should('not.be.visible');

    });

    it('compte les commentaires', () => {

        // Ouvre la lightbox
        cy.dataCy('imageClick').click();

        // Ajoute un commentaire
        cy.dataCy('CommentInput').type('Cypress is awesome');

        // Publie le commentaire
        cy.dataCy('SubmitComment').click();

        // Vérifie que le commentaire est affiché
        cy.dataCy('commentBody')
            .should('contain', 'Cypress is awesome');

        // Vérifie que le compteur indique 1 commentaire
        cy.dataCy('HideComment')
            .should('contain', '1');

        // Ferme la lightbox
        cy.dataCy('overlay').click('topLeft');

        // Vérifie le compteur sur la miniature
        cy.dataCy('commentCount')
            .should('have.text', '1');

    });

    it('Orthographe du compteur de commentaires', () => {

        // Ouvre la lightbox
        cy.dataCy('imageClick').click();

        // Ajoute un premier commentaire
        cy.dataCy('CommentInput').type('Cypress is awesome');

        // Publie le commentaire
        cy.dataCy('SubmitComment').click();

        // Vérifie l'utilisation du singulier
        cy.dataCy('HideComment')
            .should('contain', 'comment');

        // Ajoute un second commentaire
        cy.dataCy('CommentInput').type('Cypress is awesome');

        // Publie le commentaire
        cy.dataCy('SubmitComment').click();

        // Vérifie l'utilisation du pluriel
        cy.dataCy('HideComment')
            .should('contain', 'comments');

    });

    it('Ajout commentaire 3 puis supprimer le deuxième', () => {

        // Ouvre la lightbox
        cy.dataCy('imageClick').click();

        // Ajoute le premier commentaire
        cy.dataCy('CommentInput').type('Cypress is awesome 1');
        cy.dataCy('SubmitComment').click();

        // Ajoute le deuxième commentaire
        cy.dataCy('CommentInput').type('Cypress is awesome 2');
        cy.dataCy('SubmitComment').click();

        // Ajoute le troisième commentaire
        cy.dataCy('CommentInput').type('Cypress is awesome 3');
        cy.dataCy('SubmitComment').click();

        // Vérifie que les trois commentaires sont présents
        cy.dataCy('commentBody').should('contain', 'Cypress is awesome 1');
        cy.dataCy('commentBody').should('contain', 'Cypress is awesome 2');
        cy.dataCy('commentBody').should('contain', 'Cypress is awesome 3');

        // Supprime le deuxième commentaire
        cy.dataCy('DeleteComment')
            .eq(1)
            .click();

        // Vérifie que le deuxième commentaire a disparu
        cy.dataCy('commentBody')
            .should('not.contain', 'Cypress is awesome 2');

        // Vérifie que les autres commentaires sont toujours présents
        cy.dataCy('commentBody')
            .should('contain', 'Cypress is awesome 1');

        cy.dataCy('commentBody')
            .should('contain', 'Cypress is awesome 3');

    });

});