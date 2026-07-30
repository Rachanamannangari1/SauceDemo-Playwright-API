//locator identified element in the webpage
//Dome:document object model:it is an APi interface provided by the browser itself
import {test,expect, Locator} from "@playwright/test"

test("Veryfying image",async({page})=>
{
await page.goto("https://playwright.dev/")
const logo:Locator=
page.getByAltText("Playwright logo")//identify the image based on alt attribute
//await expect(logo).toBeVisible()


//(getbytext testing ,whether the text is visible,testing inner text in the dom,
// used to locate noniteractive element like visible text div, span,p etc
//substring,regular expression also work)
await expect(page.getByText("Playwright Test")).toBeVisible()

}
)
//getbyrole-if the element is interactive we will use getbyrole,role is not always an attribute,
// role is based on element type
//implicitly defined role,role name and tag nam are same
test("testlocators",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/");

  await expect(page).toHaveTitle(/nopCommerce/i);//i avoid case sensitivity
     await page.getByRole("link",{name:"Register"}).click();
     //await expect(page.getByText("Register")).toBeVisible()
    //
    await expect(page.getByRole("heading",{name:"Register"})).toBeVisible()
})
