import { th } from "@faker-js/faker";
import {Locator,Page} from "@playwright/test";
export class LopginPage{

       private readonly page:Page;
       private readonly loginlink:Locator;
       private readonly email:Locator;
       private readonly password:Locator;
       private readonly loginButton:Locator
       private readonly alertmessage:Locator;

      constructor(page:Page){
        this.page=page;
        this.loginlink=this.page.locator('ul.dropdown-menu a:has-text("Login")');
        this.email=this.page.locator('input[id="input-email"]');
        this.password=this.page.locator('input[id="input-password"]');
        this.loginButton=this.page.locator('input[type="submit"]');
        this.alertmessage=this.page.locator('.alert.alert-danger.alert-dismissible');

      }
      async ClickLoginlink(){
        await this.loginlink.click();
      }
      async setEmail(email:string){
        await this.email.fill(email);
      }

       async setpassword(Password:string){
        await this.password.fill(Password);
       }
       async ClickLoginButton():Promise<void>{
        await this.loginButton.click();
       }

       async Errormesage():Promise<null |string>{
        return (this.alertmessage.textContent());
       }
}