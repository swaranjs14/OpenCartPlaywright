import { Locator,Page } from "@playwright/test";
export class logoutPage{
     private readonly page:Page;
     private readonly logoutbutton:Locator;
     private readonly logoutmsg:Locator;
     private readonly continuebtn:Locator;
     constructor(page:Page){

        this.page=page;
        this.logoutbutton=this.page.locator('.dropdown-menu  a:has-text("Logout")');
         this.logoutmsg=this.page.locator('div#content h1:has-text("Account Logout")');
         this.continuebtn=this.page.locator('a.btn.btn-primary');
     }
     async clicklogout():Promise<void>{
           await this.logoutbutton.click();
     }
     async logoutconfirm():Promise<string|null>{
       const msg=await this.logoutmsg.textContent();
       return msg;
     }
    async clickcontinuebutton(){
        await this.continuebtn.click();
    }
}