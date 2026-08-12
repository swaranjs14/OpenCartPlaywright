import {Page,Locator} from "@playwright/test";

export class productPage{
 private readonly txtquantity:Locator;
 private readonly page:Page;
 private readonly addtocart:Locator;
 private readonly cnfmsg:Locator;
 private readonly cartlink:Locator;
  
 constructor(page:Page) {
    this.page=page;
    this.txtquantity=this.page.locator('div input[name="quantity"]');
    this.addtocart=this.page.locator('button#button-cart');
    this.cnfmsg=this.page.locator('.alert.alert-success.alert-dismissible');
    this.cartlink=this.page.locator('#cart-total');
 }
 async addquantity(qty:string){
    await this.txtquantity.fill(qty);
 }
  async addtocartproduct(){
    await this.addtocart.click();
  }
  async confirmmsg(){
    try{
        if(this.cnfmsg!=null) return true;
        else return false
    }
    catch(error){
        console.log(`confirmation msg not found,${error}`)
    }
  }

  async checkcartlink(){
    await this.cartlink.click();
  }

}