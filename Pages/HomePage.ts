import { th } from "@faker-js/faker";
import { Locator ,Page} from "@playwright/test";

export class HomePage{
    private readonly page:Page;
    private readonly Myaccount:Locator;
    private readonly register:Locator;
    private readonly login:Locator;
    private readonly titlesearch:Locator;
    private readonly buttonsearch:Locator;


    constructor(page:Page){
     this.page=page;
     this.Myaccount=this.page.locator('span:has-text("My Account")');
     this.register=this.page.locator('ul.dropdown-menu a:has-text("Register")');
     this.login=this.page.locator('li[class="dropdown open"] li:nth-child(2) a:nth-child(1)');
     this.titlesearch=this.page.locator('div#search input[type="text"]');
     this.buttonsearch=this.page.locator("button.btn-default");
    }
  
    //action method
    async isHomepageexist(){
        let Title:string= await this.page.title();
        if(Title){
            return true
        }
        return false;
    }

     async clickMyaccount(){
        try{
        await this.Myaccount.click();}
        catch(error)
            {    
            console.log(`Error is occured while clicking "my account" :${error}`);
            throw error;            
        }
     }

      async clickRegister(){
        await this.register.click();
      }

      //click login
      async Clicklogin() {
        await this.login.click();
      }

      //Enter product in searchbox
      async EnterProduct(productName:string){
        try{
            await this.titlesearch.fill(productName);
        }
        catch(error){
            console.log(`Error occured while entering product : ${error}`);
            throw error;
        }
      }
     //search product
     async Searchproduct(){
        await this.buttonsearch.click();
     } 

}