// Page Object Model is a design pattern used in Test Automation to 
// write clean script and separate test scripts from WebElements(locator) and user actions

// -Advantages
// - better code maintainability
// - reduces redudency of code

// e-commerce 
//     - Register - RegisterPage - page-specific element and user action
//     - login - LoginPage
//     -search - SeacrchPage
//     -addTocart
//     -viewCart
//     - Logout



 import { expect } from '@playwright/test';

// import { LoginPage } from '../pages/LoginPage'
// import { AddToCart } from '../pages/AddToCart'
// import { ViewCart } from '../pages/ViewCart'
// import { Logout } from '../pages/Logout'

import {test} from '../fixtures/MyFixture'

test("Test thye Functioanlity of the saucedemo.cpm website", async ({ loginPage,addItemTocartPage,viewcartPage,logoutPage }) => {


    // let loginPage = new LoginPage(page)
    // let addItemTocartPage = new AddToCart(page)
    // let viewcartPage = new ViewCart(page)
    // let logoutPage = new Logout(page)

   await  loginPage.launchWebsite();
    await loginPage.fillCredentails('standard_user', 'secret_sauce')
   await  loginPage.handleButtonClick()
//   await this.page.waitForTimeout(3000)
    await expect(await loginPage.verifyLogin()).toContain('Products')
   
    await addItemTocartPage.handleAddItemTocartButtonClick();

    await viewcartPage.handleViewCartButtonClick()

    await logoutPage.handleLogoutButtonClick()
})

