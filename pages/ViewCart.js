export class ViewCart{

    constructor(page)
    {
        this.page=page
        this.viewcart=this.page.locator('.shopping_cart_link')
       
        
    }

    //user actions

  async handleViewCartButtonClick()
    {
        await this.viewcart.click()
        await this.page.waitForTimeout(3000)
      
         
    }




}