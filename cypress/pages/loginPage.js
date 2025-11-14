class LoginPage {
enterMobile(mobile){
    return cy.xpath("//input[@placeholder='Enter Mobile Number']").type(mobile)
    }
}
module.exports=new LoginPage();
