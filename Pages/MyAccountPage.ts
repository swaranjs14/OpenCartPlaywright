import { Locator,Page } from "@playwright/test";
export class MyAccountPage{
  private readonly page:Page;
  private readonly Myaccount:Locator;
  private  readonly selectProduct:Locator;
  
  constructor(page:Page){
    this.page=page;
    this.Myaccount=this.page.locator('div#content h2:has-text("My Account")');
    this.selectProduct=this.page.locator('input[type="text"]');
  }

  async isMypageexist():Promise<null|string>{
    return this.Myaccount.textContent();
  }
  async clickselectedProduct(item:string){
    await this.selectProduct.fill(item);
  }
}