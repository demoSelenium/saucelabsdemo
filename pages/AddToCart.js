export class AddToCart{

    constructor(page)
    {
        this.page=page
        this.addToCart1=this.page.locator('.inventory_item button').first()
        this.addToCart2=this.page.locator('.inventory_item button').nth(1)
        
    }

    //user actions

  async handleAddItemTocartButtonClick()
    {
           
        await this.addToCart1.click()
        await this.page.waitForTimeout(3000)
        await this.addToCart2.click()
         
    }




}