import test, { expect } from "@playwright/test";
import { HomePage } from "../Pages/HomePage";
import { LopginPage } from "../Pages/LoginPage";
import { dataProvider } from "../Utils/dataProvider";
import { config } from "../test.config";
import { logoutPage } from "../Pages/LogoutPage";
import { MyAccountPage } from "../Pages/MyAccountPage";


// navigate to url
//go to login from home page
//enter email password and click login
//click on logout
//click continue 
//verify user redirected to home page

let Config:config;
let homepage:HomePage;
let logoutpage:logoutPage;
let loginPage:LopginPage;
let accountpage:MyAccountPage;

test.beforeEach(async({page})=>{
     Config=new config();
    await page.goto(Config.appURL);
    homepage=new HomePage(page);
    loginPage=new LopginPage(page);
    logoutpage=new logoutPage(page);
    accountpage=new MyAccountPage(page);
   
})
test.afterEach(async({page})=>{
    await page.close();
})
test("test logout after login @master @regression" ,async({page})=>{
     await homepage.clickMyaccount();
    await homepage.Clicklogin();
    await loginPage.setEmail(Config.email);
    await loginPage.setpassword(Config.password);
    await loginPage.ClickLoginButton();
    await homepage.clickMyaccount();
    //expect(await accountpage.isMypageexist()).toBe(true);
    await logoutpage.clicklogout();
    await logoutpage.logoutconfirm();
    await page.pause()

     
})