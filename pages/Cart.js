

class Cart{
    construtor(page){
        this.cartLink=  page.locator('[data-test="shopping-cart-badge"]')
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
        this.cartItem = page.locator('[data-test="inventory-item-name"]');
        this.firstNameInput = page.locator('data-test="firstName"')
        this.lastNameInput = page.locator('data-test="lastName"');
        this.postalCodeInput = page.locator('data-test="postalCode"');
        this.continueToOverviewBtn=page.locatoe('data-test="continue"');
        this.subtotal=page.locator('data-test="subtotla-label"');
        this.tax=page.locator('data-test="tax-label"');
        this.totalPrice=page.locator('data-test="total-label"');
        this.finishButton=page.locator('data-test="finish"');
    }

    async goToCart(){
        await this.cartLink.click();
    }

    async getAllItemNames(){
        return await this.itemNames.allTextContents();
    }

    async removeProduct(productName){
        const item=this.getCartItems(productName);
        await item.getByRole('button',{name:'Remove'}).click();
    }

    getCartItems(productName){
        return this.cartItem.filter({hasText:productName})
    }

    async getCartItemsCount(){
        return this.cartItem.count();
    }

    async clickOnCheckout(){
        await this.checkoutButton.click();
    }

    async fillInformation(firstName, lastName, postalCode){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode)
    }

    async continueToOverview(){
        this.continueToOverviewBtn.click();
    }

    async getSubtotal(){
        const subtotal=await this.subtotal();
        return parseFloat(text.replace('Item total:$',''))
    }

    async getTax(){
        const total=await this.tax();
        return parseFloat(text.replace('Tax: $',''))
    }

    async getTotal(){
        const total=await this.totalPrice();
        return parseFloat(text.replace('Total: $',''))
    }


    async clickFinishButton(){
        await this.finishButton.click();
    }

}

export default{Cart};