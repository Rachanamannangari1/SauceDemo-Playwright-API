import { Page } from "@playwright/test";
export class CartPage{
    private readonly cartlink
    private readonly cartitem
    private readonly page
    constructor(page:Page)
    {
        this.page=page
        this.cartlink=page.locator("a.shopping_cart_link")
        this.cartitem=page.locator('//div[@class="cart_list"]//div[@class="inventory_item_name"]')

    }
    async getcartitem()
    {
        await this.cartlink.click()
        //await this.cartitem.first().waitFor({ state: 'visible' });
        //return await this.cartitem.allInnerTexts()
        //let cartlist=await this.cartitem.
        await this.cartitem.first().waitFor({ state: "visible" });
        let cartitems:string[]=await this.cartitem.allInnerTexts()
        //console.log("cart item are" ,await this.cartitem.allTextContents())
         console.log("cart items are",cartitems)
         return cartitems
           
        
    }


}