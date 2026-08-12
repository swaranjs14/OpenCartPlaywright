import { HomePage } from "../Pages/HomePage";
import { productPage } from "../Pages/productPage";
import {test,Page, expect} from "@playwright/test";
import { config } from "../test.config";
import { RegistrationPage } from "../Pages/RegistrationPage";
import { randomData } from "../Utils/randomDatagenerator";
import {logoutPage}  from "../Pages/LogoutPage"
import { ne } from "@faker-js/faker";
import { LopginPage } from "../Pages/LoginPage";
import { searchproduct } from "../Pages/searchproduct";
//import { mainModule } from "node:process";
//import searchresult from "../Pages/searchresult"
//steps: create function for below
//Register account
//Logout after registration
//Login with same account
//search for product and add to cart
//verify cart content
//attempt checkout


test("end to end test flow @e2e",async({page})=>{

    const Config=new config();
    await page.goto(Config.appURL);
    let registeredmail:any= await PerformRegsitrationpage(page);
    console.log("registration is completed")
     await performLogoutPage(page);
     console.log("logout is completed")
     await performLogin(page,registeredmail);
     await addproductTocart(page);
     page.pause();
     console.log("add to cart is completed")
     


})

//function to register new account
async  function PerformRegsitrationpage(page:Page):Promise<string>{
    const hp= new HomePage(page);
    hp.clickMyaccount();
    hp.clickRegister();
    const registrationpage=new RegistrationPage(page);
    await registrationpage.setFname(randomData.getfname());
    await registrationpage.setLname(randomData.getLastname());
   let email:string= randomData.getemail();
   await registrationpage.setEmail(email);
   await registrationpage.settelephone(randomData.getphoneNo());
   await registrationpage.setPassword("123456");
   await registrationpage.confirmPassword("123456");
   await registrationpage.clickprivacy();
   await registrationpage.clickcontinue();
   await registrationpage.checkmessage();
   return email;// return mail use for later login

}

//Logout after registration
async function performLogoutPage(page:Page) {
    const hp=new HomePage(page);
    await hp.clickMyaccount();
    const logoutpage=new logoutPage(page);
        await logoutpage.clicklogout();
    await logoutpage.clickcontinuebutton();
    
}

//perform login 
async function performLogin(page:Page,email:string) {
    const Config=new config();
    await page.goto(Config.appURL);
    const lP=new LopginPage(page);
    //await lP.ClickLoginlink();
    console.log(email);
    await lP.setEmail(email);
    await lP.setpassword("123456");
    await lP.ClickLoginButton();
    const Hp=new HomePage(page);
    expect(await Hp.isHomepageexist()).toBeTruthy();

}

async function addproductTocart(page:Page){
const Config=new config();
const hp= new HomePage(page);
await hp.EnterProduct(Config.product);
await hp.Searchproduct();
const searchProduct=new searchproduct(page);
await searchProduct.clickOnproduct(Config.product);
const productpage=new productPage(page);
await productpage.addquantity("4");
await productpage.addtocartproduct();
await productpage.confirmmsg();
await productpage.checkcartlink();


}