class BasePage {
    openUrl() {
        cy.visit("https://www.makemytrip.com");
    }
}
module.exports= new BasePage();