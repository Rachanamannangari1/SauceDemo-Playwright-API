/*import { HomePage } from "../pages/HomePage";
import{test ,expect} from  "@playwright/test"
import { LoginPage } from "../pages/LoginPage1";
import { CartPage } from "../pages/CartPage";*/
import { test, expect } from "../../fixtures/basetest";//use page object from fixture
import productdata from  "../../testdata/productdata.json"
import { ScreenshotUtils } from "../../utils/screenshotUtils";
/*productdata.forEach((data)=>{

test.beforeEach("login test",async({page,loginPage})=>{
    //console.log(LoginPage)
    await page.goto("https://www.saucedemo.com/")
    //const loginpage=new LoginPage(page)
    await  loginPage.performlogin(data.username,data.password)
    expect(page.url()).toBe("https://www.saucedemo.com/inventory.html")

    
})
})*/
test.afterEach(async ({}, testInfo) => {
    console.log(`Test: ${testInfo.title}`);
    console.log(`Status: ${testInfo.status}`);
});
productdata.forEach((data)=>
{
test(` @regression @product verify product to add contain ${data.products}`,async({page,loginPage,homePage})=>
  {
  // let  homepage=new HomePage(page)
  let producttoadd:string[]=data.products//adding product to cart
  //ScreenshotUtils.takeScreenshot(page,"product page")
   
  await homePage.searchproduct(producttoadd)
  
    let cartcount=await homePage.countincart()
    
     expect(cartcount).toBe(data.count)//verifying the count on shopping cart
})
})
productdata.forEach((data)=>
{
test(`@regression @cart verify shopping cart using ${data.products}`,async({page,loginPage,homePage,cartPage})=>
{
     //let  homepage=new HomePage(page)
     await page.screenshot({
        path: "screenshots/product.png",
        fullPage: true//get the screenshot 
    });
  let producttoadd:string[]=data.products
   
  await homePage.searchproduct(data.products)
  
   // let cartpage=new CartPage(page)
    let cartitemlist=await cartPage.getcartitem()
    //verifying item added to cart is matching with item displayed in the cart
    expect(cartitemlist).toEqual(data.products)
  })
})