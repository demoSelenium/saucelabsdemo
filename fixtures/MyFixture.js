import {test as base} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { AddToCart } from '../pages/AddToCart'
import { ViewCart } from '../pages/ViewCart'
import { Logout } from '../pages/Logout'

export const test=base.extend({

    loginPage : async ({page},use) =>{
        await use(new LoginPage(page))
    },
 addItemTocartPage : async ({page},use) =>{
        await use(new AddToCart(page))
    },

     viewcartPage : async ({page},use) =>{
        await use(new ViewCart(page))
    },

     logoutPage : async ({page},use) =>{
        await use(new Logout(page))
    }
})

