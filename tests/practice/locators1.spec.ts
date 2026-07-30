import{test,expect,Locator} from "@playwright/test"
test("test by role",async({page})=>{
   await page.goto("https://www.saucedemo.com")
   console .log(page.url())
   await expect(page).toHaveTitle(/Swag Labs/i)
  
   console.log(page.url())
   await page.getByPlaceholder("Username").clear()
   await  page.getByPlaceholder("Username").fill("standard_user")
   await page.getByPlaceholder("password").clear()
   await page.getByPlaceholder("Password").fill("secret_sauce")
   await page.getByRole("button",{name:"Login"}).click()
   await expect(page.getByText("Swag Labs")).toBeVisible()

   //getbyplaceholder:using placeholder is an attribute
   //getbytitle:
   // if the page has an meaning full attribute,if the element has a title attribute
   //getbytextId:using testid attribute name and customisable, capturing the element using testid
})



//getbylabel-in the form-pass the input using label name-
// //page.getbylabel("labelname").fill("password")ideal for form filled with visible labels