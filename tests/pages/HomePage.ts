import { Page } from "@playwright/test"

export class HomePage{
    private readonly page
    private readonly productlist
    private readonly addtocart
    private readonly count
    
    constructor(page:Page)
    { 
        this.page=page
        this.productlist=page.locator("//div[@class='inventory_item']")
        this.addtocart=page.locator("#add-to-cart-sauce-labs-bike-light")
        this.count=page.locator('//span[@class="shopping_cart_badge"]')
    }
    async searchproduct(productnames:string[])

    {
    // let productlists=await this.productlist.all()
     
     for (let productname of productnames )
     {
     const productCard = this.productlist.filter({ hasText: productname });//filter the locator
     console.log(await productCard.locator(".inventory_item_name").textContent())//print  product name
    await productCard.getByRole('button', { name: 'Add to cart' }).click();//click on add to cart button
    //await this.page.pause();
     }
  
}
 async countincart()//checking item count displayed in the cart
 {
  let count1=await this.count.innerText()
  if(await this.count.isVisible())
  {
  return this.count.innerText()
  }
  return "0"
 }
}

