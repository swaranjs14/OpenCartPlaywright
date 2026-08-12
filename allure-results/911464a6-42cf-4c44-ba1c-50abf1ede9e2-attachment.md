# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: logout.spec.ts >> test logout after login @master @regression
- Location: tests\logout.spec.ts:35:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: [Function isMypageexist]
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | import { HomePage } from "../Pages/HomePage";
  3  | import { LopginPage } from "../Pages/LoginPage";
  4  | import { dataProvider } from "../Utils/dataProvider";
  5  | import { config } from "../test.config";
  6  | import { logoutPage } from "../Pages/LogoutPage";
  7  | import { MyAccountPage } from "../Pages/MyAccountPage";
  8  | 
  9  | 
  10 | // navigate to url
  11 | //go to login from home page
  12 | //enter email password and click login
  13 | //click on logout
  14 | //click continue 
  15 | //verify user redirected to home page
  16 | 
  17 | let Config:config;
  18 | let homepage:HomePage;
  19 | let logoutpage:logoutPage;
  20 | let loginPage:LopginPage;
  21 | let accountpage:MyAccountPage;
  22 | 
  23 | test.beforeEach(async({page})=>{
  24 |      Config=new config();
  25 |     await page.goto(Config.appURL);
  26 |     homepage=new HomePage(page);
  27 |     loginPage=new LopginPage(page);
  28 |     logoutpage=new logoutPage(page);
  29 |     accountpage=new MyAccountPage(page);
  30 |    
  31 | })
  32 | test.afterEach(async({page})=>{
  33 |     await page.close();
  34 | })
  35 | test("test logout after login @master @regression" ,async({page})=>{
  36 |      await homepage.clickMyaccount();
  37 |     await homepage.Clicklogin();
  38 |     await loginPage.setEmail(Config.email);
  39 |     await loginPage.setpassword(Config.password);
  40 |     await loginPage.ClickLoginButton();
> 41 |     expect(await accountpage.isMypageexist).toBe(true);
     |                                             ^ Error: expect(received).toBe(expected) // Object.is equality
  42 | 
  43 |      
  44 | })
```