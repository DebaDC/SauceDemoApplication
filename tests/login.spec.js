const {test,expect}=require('@playwright/test');
const {LoginPage}=require('../pages/LoginPage.js');
const users=require('../data/users.js');

let loginPage;
test.beforeEach(async({page})=>{
  loginPage=new LoginPage(page);
  await loginPage.open();
})


test('user can login with valid credentials',async({page})=>{
  
  await loginPage.login(users.standardUser.username,users.standardUser.password)

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(page.locator('.title')).toHaveText('Products');
})