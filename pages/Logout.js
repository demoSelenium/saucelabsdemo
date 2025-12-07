export class Logout{

    constructor(page)
    {
        this.page=page
        this.menuButton=this.page.locator('#react-burger-menu-btn')
       this.logoutLink=this.page.getByText('Logout')
    }

    //user actions

  async handleLogoutButtonClick()
    {
        await this.menuButton.click()
        await this.page.waitForTimeout(3000)
        await this.logoutLink.click()
    }




}