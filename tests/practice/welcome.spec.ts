import {test,expect} from '@playwright/test'//test is a function impot from another playwright  module
test("title name",async({page})=>//page is a fixture,opens browser tab
{
   await  page.goto("https://www.google.com/");
let titlename= await page.title()

console.log("titleis",titlename)
await expect(page).toHaveTitle("Google")


}
)
test("login page",async({page})=>
{
await page.goto("https://saucelabs.com/");
let title=page.url()
console.log("title is", title)
await expect(page).toHaveURL(/saucelab/)



}
)