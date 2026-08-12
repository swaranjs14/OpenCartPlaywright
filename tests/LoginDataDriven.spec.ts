import test, { expect } from "@playwright/test";;
import { RegistrationPage } from "../Pages/RegistrationPage";
import { HomePage } from "../Pages/HomePage";
import { dataProvider } from "../Utils/dataProvider";
import { config } from "../test.config";
import { LopginPage } from "../Pages/LoginPage";
import { MyAccountPage } from "../Pages/MyAccountPage";

//Loas JSON data
const path='testdata/Logindata.json';
//call json using static
const jsondata=dataProvider.getstaticdataFromJSON(path);
for(const data of jsondata){
    test(`login with json data ,${data.testname} @datadriven` ,async({page})=>{
      
        //create instance and load URL
        const Config=new config();
       await page.goto(Config.appURL);

       const HP=new HomePage(page);
       await  HP.clickMyaccount();
       await HP.Clicklogin();
          
       const LoginPage= new LopginPage(page);
       await LoginPage.setEmail(data.email);
       await LoginPage.setpassword(data.password);
       await LoginPage.ClickLoginButton();
       if (data.expected==='success'){
         const accountpage=new MyAccountPage(page);
        const isloogedIn= await accountpage.isMypageexist();
        await accountpage.clickselectedProduct("iphone");
        expect(isloogedIn).toBeTruthy();
       }
       else{
        const errmsg=await LoginPage.Errormesage();
        expect(errmsg).toBe(' Warning: No match for E-Mail Address and/or Password.');
       }
    })
   
    
}