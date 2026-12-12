const {test,expect}=require('@playwright/test');
const {LoginPage}=require('../pages/LoginPage');
const users=require('../data/users');
const constants=require('../data/constants');
const { Inventory } = require('../pages/Inventory');

let loginPage;

let inventory;

test.beforeEach(async({page})=>{
    loginPage=new LoginPage(page);
    inventory=new Inventory(page);
    await loginPage.open();
});

test('cart badge updates when adding products',async({page})=>{
    inventory.addProductToCart(constants.text.sauuceLabsBackPackText);
    inventory.addProductToCart(constants.text.sauceLabsBackLightText);
    const cartCount=await inventory.getCartCount();
    expect(cartCount).toBe(2);
})

test('Products can be sorted by price low to  high',async({page})=>{
    inventory.sortBy(constants.sortOptions.priceLowToHigh);
    const prices=await inventory.getAllProductPrices();
    const sortedPrices=[...prices].sort((a,b)=>a-b);
    expect(prices).toEqual(sortedPrices);
})


