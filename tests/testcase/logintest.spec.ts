import{ LoginPage } from  "../pages/LoginPage1.ts"
import{test, expect} from "@playwright/test"
import logindata  from  "../../testdata/logindata.json"
import { ScreenshotUtils } from "../../utils/screenshotUtils";

logindata.forEach((data)=>
{
test(` @smoke @login login using ${data.username}`,async({page})=>{
    console.log(LoginPage)
    
    await page.goto("/")
    const loginpage=new LoginPage(page)
   await  loginpage.performlogin(data.username,data.password)
    expect(page.url()).toBe("https://www.saucedemo.com/inventory.html")

    
})
})