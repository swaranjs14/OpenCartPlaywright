import {test,expect} from "@playwright/test";
import { HomePage } from "../Pages/HomePage";
import { RegistrationPage } from "../Pages/RegistrationPage";
import { config } from "../test.config";
import { randomData } from "../Utils/randomDatagenerator";
import { MyAccountPage } from "../Pages/MyAccountPage";
//steps 
//1.Open URL
//2.Navigate to my account then click on register

let homepage:HomePage;
let registrationpage:RegistrationPage;
//let Myaccountpage:MyAccountPage;
//pass url and object creation part in below beforeEach method
test.beforeEach(async({page})=>{
    const testconfig= new config();
    await page.goto(testconfig.appURL);
      homepage=new HomePage(page);
      registrationpage=new RegistrationPage(page);

})


test.afterEach(async({page})=>{
    await page.close();
})






//Tags : @master @sanity @regression

test('user registration test  @master @sanity @regression',async({page})=>{

 // create object fro config to access URL
    // const testconfig= new config();
    // await page.goto(testconfig.appURL);
//Go to My account and click register
//  const homepage=new HomePage(page);
 await homepage.clickMyaccount();
 await homepage.clickRegister();

 //Fill registration details
// const registrationpage=new RegistrationPage(page);
await registrationpage.setFname(randomData.getfname());//For randomdata no need for object creation as used static method
await registrationpage.setLname(randomData.getLastname());
await registrationpage.setEmail(randomData.getemail());
await registrationpage.settelephone(randomData.getphoneNo());
const password=randomData.getpassword();
await registrationpage.setPassword(password);
await registrationpage.confirmPassword(password);
await registrationpage.clickprivacy();
await registrationpage.clickcontinue();
const actualMsg=await registrationpage.checkmessage();
expect(actualMsg).toContain('Your Account Has Been Created');
//await page.waitForTimeout(3000);


})