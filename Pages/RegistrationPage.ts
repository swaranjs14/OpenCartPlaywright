import { th } from "@faker-js/faker";
import { Locator, Page } from "@playwright/test";

export class RegistrationPage{
    private readonly page:Page;
 private readonly Firstname:Locator;
 private readonly Lname :Locator;
 private readonly email:Locator;
 private readonly telephone:Locator;
 private readonly password:Locator;
 private readonly ConfirmPassword:Locator;
 private readonly checkpolicy:Locator;
 private readonly btnContinue:Locator;
 private readonly msg:Locator;

 constructor(page:Page){
    this.page=page;
    this.Firstname=this.page.locator('input#input-firstname');
    this.Lname=this.page.locator('input#input-lastname');
    this.email=this.page.locator('input#input-email');
    this.telephone=this.page.locator('input#input-telephone');
    this.password=this.page.locator('input#input-password');
    this.ConfirmPassword=this.page.locator('input#input-confirm');
    this.btnContinue=this.page.locator('input[value="Continue"]');
    this.checkpolicy=this.page.locator('input[type="checkbox"]');
    this.msg=this.page.locator('h1:has-text("Your Account Has Been Created!")');
 }

 //action menthod
 async setFname(fname:string):Promise<void>{
    await this.Firstname.fill(fname);
 }
 async setLname(lname:string):Promise<void>{
    await this.Lname.fill(lname);
 }
 async setEmail(Email:string):Promise<void>{
    await this.email.fill(Email);
 }
 async settelephone(Telephone:string):Promise<void>{
    await this.telephone.fill(Telephone);
 }
 async setPassword(Password:string):Promise<void>{
    await this.password.fill(Password);
 }
 async confirmPassword(Password:string):Promise<void>{
    await this.ConfirmPassword.fill(Password);
 }
 async clickprivacy():Promise<void>{
    await this.checkpolicy.click();
 }
  async clickcontinue():Promise<void>{
    await this.btnContinue.click();
  }
  async checkmessage():Promise<string>{
   return await this.msg.textContent()?? '';
  }

  async performRegistrationpage(fname:string,Lname:string,Email:string, telephone:string, password:string){
    await this.setFname(fname);
    await this.setLname(Lname);
    await this.setEmail(Email);
    await this.settelephone(telephone);
    await this.setPassword(password);
    await this.confirmPassword(password);
    await this.clickprivacy();
    await this.clickcontinue();
    await this.checkmessage();

    
  }
}