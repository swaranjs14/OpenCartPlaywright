import {test,expect} from "@playwright/test";
import { HomePage } from "../Pages/HomePage";
import { LopginPage } from "../Pages/LoginPage";
import { RegistrationPage } from "../Pages/RegistrationPage";
import { config } from "../test.config";
import { ne } from "@faker-js/faker";
import { MyAccountPage } from "../Pages/MyAccountPage";

let homepage:HomePage;
let loginPage:LopginPage;
let registrationpage:RegistrationPage;
let Config:config;
let Myaccountpage:MyAccountPage;
test.beforeEach(async({page})=>{
    //Launch URL
   Config=new config()
  await page.goto(Config.appURL);

  //create object for other page
  homepage=new HomePage(page);
  loginPage=new LopginPage(page);
  registrationpage=new RegistrationPage(page);
  Myaccountpage=new MyAccountPage(page);
})

// test.afterEach(async({page})=>{
//     await page.close();
// })
//Tags : @master @sanity @regression
test('user login test @master @sanity @regression',async({page})=>{
 //Navigate to login via homepage
 await homepage.clickMyaccount();
 await loginPage.ClickLoginlink();
 //enter credetial email and password
 await loginPage.setEmail(Config.email);
 await loginPage.setpassword(Config.password);
 await page.waitForTimeout(1000);
 await loginPage.ClickLoginButton();
 const pageExistence=await Myaccountpage.isMypageexist();
 console.log(pageExistence)
 expect(pageExistence).toBe("My Account");
     await page.pause();
})