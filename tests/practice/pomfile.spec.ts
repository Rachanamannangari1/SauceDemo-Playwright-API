import{test,expect, Locator} from  "@playwright/test"
test("select product",async({page})=>
{
   await page.goto("https://www.saucedemo.com/")
   await page.locator("#user-name").clear()
   await  page.locator("#user-name").fill("standard_user")
   await page.locator("#password").clear()

   await  page.locator("#password").fill("secret_sauce")
   await page.locator("#login-button").click()
   const productlist= await page.locator("//div[@class='inventory_item']").all()
   const producttoadd="Sauce Labs Fleece Jacket"
   console.log(productlist)
   for (let product of  productlist)
   {
    console.log(await product.textContent())
    let producttext=await product.textContent()
    if (producttext?.includes ("Sauce Labs Fleece Jacket"))
    {
      await page.locator("#add-to-cart-sauce-labs-bike-light").click()
      break
    }
   }

   let cartcount=await page.locator('//span[@class="shopping_cart_badge"]').innerText()
  expect(cartcount).toBe("1")



})