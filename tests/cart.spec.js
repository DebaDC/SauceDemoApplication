const {test,expect}=require('@playwright/test');
const {LoginPage}=require('../pages/LoginPage');
const users=require('../data/users');
const constants=require('../data/constants');
const { Inventory } = require('../pages/Inventory');
const { Cart }=require('../pages/Cart').default;

let loginPage;

let inventory;

let cart;

test.beforeEach(async({page})=>{
    loginPage=new LoginPage(page);
    inventory=new Inventory(page);
    cart=new Cart(page);
    await loginPage.open();
    await loginPage.login(users.standardUser.username,users.standardUser.password);
});

test('added products appear correctly in cart',async({page})=>{
    inventory.addProductToCart(constants.text.sauceLabsBackLightText);
    inventory.addProductToCart(constants.text.sauuceLabsBackPackText);

    await this.cart.goToCart();
    await expect(page).toHaveURL(constants.urls.cart);
    const itemsNames=await cart.getAllCartNames();
    expect(itemsNames).toEqual([constants.text.sauceLabsBackLightText,constants.text.sauuceLabsBackPackText]);
})

test('produt can be remove from the cart',async({page})=>{
    inventory.addProductToCart(constants.text.sauceLabsBackLightText);
    inventory.addProductToCart(constants.text.sauuceLabsBackPackText);
    await this.cart.goToCart();

    await cart.removeProduct(sauuceLabsBackPackText);
    const count=await cart.getCartItemCount();
    expect(count).toBe(1);
    
    const remainingNames=await cartPage.getAllCartNames();
    expect(remainingNames).toEqual(sauceLabsBackLightText);
})


test('Add a product to cart an  headed to checkout and user can proceed with right info',async ({page})=>{
    inventory.addProductToCart(constants.text.sauceLabsBackLightText);
    inventory.addProductToCart(constants.text.sauuceLabsBackPackText);
    await this.cart.goToCart();

    cart.clickOnCheckout();
    cart.fillInformation(constants.checkOutData.firstname,constants.checkOutData.lastname,constants.checkOutData.postalcode);
    cart.continueToOverview();



    await expect(page).toHaveURL(constants.urls.checkout2url);

    const subtotal=await cart.getSubtotal();
    const tax=await cart.getTax();
    const total=await cart.getTotal();
    
    expect(total).toBeCloseTo(subtotal+tax,2);

    cart.clickFinishButton();

})


