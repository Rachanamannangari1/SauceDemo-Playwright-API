//css-cascading style sheets,
//css -relative css and absolute css locators
//absolute-start from the root-html>body>h1
//relative-directly jump in to that element,body>div>*first-child
//div>nth-child[3]
//[class^="mai"] means start with
//[class$="in"]means end with
//p[class*=ai] means contains
// //tag with id,tag with any other attribute,tag with class and attribute
//tag#id
//tag.classname
//tag[attribut=value]
//css allows us to navigate from top to bottom,once the changes will happen in the webpage, 
//absolute css will break

//tag is optional//page.locator(css /xpath)
import {test, expect, Locator } from "@playwright/test";

test("css locators",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
   const username:Locator= page.locator("#user-name")
   await username.clear()
   await username.fill("standard_user")
   const password=page.locator("#password")
  await password.clear()
   await password.fill("secret_sauce")
   const login=page.locator("#login-button")
   await login.click()
   //await page.waitForTimeout(2000)
  await expect(page.getByText("Products")).toBeVisible()

   

})
