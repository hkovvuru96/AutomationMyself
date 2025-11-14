const basepage = require('../pages/basePage');
const loginpage = require('../pages/loginPage');

describe('mmt login test', () => {
  let testdata;
  before(()=> {
    cy.fixture('data').then((fdata)=> {
      testdata=fdata;
    });
  });
  it('launch the application', () => {
    basepage.openUrl();
  })
  it('enter the mobile number',()=>{
    basepage.openUrl();
    loginpage.enterMobile(testdata.mobile)
  })
})