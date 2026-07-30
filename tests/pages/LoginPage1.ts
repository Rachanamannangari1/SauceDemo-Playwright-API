import { Page,Locator } from "@playwright/test";
//wrapping up of data in to the class,those variable can not access outside the class,
// using encapsulation
// only accessable through action method
//alll the variable-private and read only
 export class LoginPage{
   private readonly page:Page
   private readonly inputusername:Locator
   private readonly inputpassword:Locator
   private readonly buttonlogin:Locator
   constructor(page:Page)
   {
    this.page=page
     this.inputusername=page.locator("#user-name")
    this.inputpassword=page.locator("#password")
   
    this.buttonlogin=page.locator("#login-button")
   }
   async enterusername(username:string)
   {
   await this.inputusername.clear()
    await this.inputusername.fill(username)
   }
  async enterpassword(password:string)
   {
    await this.inputpassword.clear()
    await this.inputpassword.fill(password)
   }
   async clickloginbutton()
   {
    await this.buttonlogin.click()
   }
   async performlogin(username:string,password:string)
   {
    await this.enterusername(username)
    await this.enterpassword(password)
    await this.clickloginbutton()

   }
    
}