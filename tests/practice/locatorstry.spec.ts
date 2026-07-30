/*import {test, expect } from "@playwright/test";
test("testing google",async({page})=>
{
await page.goto("https://www.google.com/")
console.log(page.url())
await expect(page).toHaveURL(/google/i)
await page.getByRole("combobox",{name:"Search"}).fill("FiFA")
await page.keyboard.press("Enter")
//await page.getByRole("button",{name:"Google Search"}).click()
//await expect(page.getByRole("heading",{name:"FIFA World Cup 2026™"})).toBeVisible()
 await expect(
    page.getByRole("heading", { name: /FIFA World Cup 2026/i })
  ).toBeVisible();
}
)*/
import { test, expect } from "@playwright/test";
test("testlocators",async({page})=>
await page.goto("https://demo.nopcommerce.com/")



)


