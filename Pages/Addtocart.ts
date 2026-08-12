import { th } from "@faker-js/faker";
import { Page, Locator } from "@playwright/test";
export class AddtoCart {
  private readonly page: Page;
  private readonly addtocart: Locator;
  private readonly carttotal: Locator;
  private readonly viewcart: Locator;
  private readonly cartmsg: Locator;
  constructor(page: Page) {
    this.page = page;
    this.addtocart = this.page.locator(
      "div.button-group i.fa.fa-shopping-cart",
    );
    this.carttotal = this.page.locator("#cart-total");
    this.viewcart = this.page.locator("p i.fa.fa-shopping-cart");
    this.cartmsg = this.page.locator('div[id="content"] h1');
  }
  async Addtocart() {
    await this.addtocart.click();
  }
  async cartTotal() {
    await this.carttotal.click();
  }

  async viweCart() {
    await this.viewcart.click();
  }
  async checkifcartisvisible(): Promise<boolean> {
    const cartmessage = await this.cartmsg.textContent();
    return cartmessage?.includes("Shopping Cart")??false;
  }
}
