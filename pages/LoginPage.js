export class LoginPage{

    constructor(page)
    {
        this.page=page
        this.username=this.page.locator('#user-name')
        this.password=this.page.locator('#password')
        this.button=this.page.locator('#login-button')
        this.pageTitle=this.page.locator('.title')
    }

    //user actions

    async launchWebsite()
    {
        await this.page.goto('https://www.saucedemo.com/')
    }

      async fillCredentails(username,password)
    {
        await this.username.fill(username)
         await this.password.fill(password)
    }
  async handleButtonClick()
    {
        await this.button.click()
         
    }


async verifyLogin()
    {
       return  await this.pageTitle.textContent()
         
    }

}