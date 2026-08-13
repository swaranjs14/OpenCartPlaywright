# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: searchresult.spec.ts >> search product @master
- Location: tests\searchresult.spec.ts:29:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | 
  2  | import { config } from "../test.config"
  3  | import { searchproduct } from "../Pages/searchproduct"
  4  | import { searchresult } from "../Pages/searchresult"
  5  | import { HomePage } from "../Pages/HomePage"
  6  | import {test,expect} from "@playwright/test";
  7  | 
  8  | // //Navigate to URL
  9  | // //serach product on search box
  10 | // //click search product and check if its displayed
  11 |  let homepage:HomePage;
  12 |  let Config:config;
  13 | let  searchProduct:searchproduct;
  14 | let searchResult:searchresult;
  15 | 
  16 | test.beforeEach(async({page})=>{
  17 |     Config=new config();
  18 |     await page.goto(Config.appURL);
  19 |     homepage= new HomePage(page);
  20 |     searchProduct=new searchproduct(page);
  21 |     searchResult=new searchresult(page);
  22 | 
  23 | 
  24 | })
  25 | test.afterEach(async({page})=>{
  26 |  await page.close();
  27 | })
  28 | 
  29 | test('search product @master',async({page})=>{
  30 |  const prouductname= Config.product;
  31 |  await homepage.EnterProduct(prouductname);
  32 |  await homepage.Searchproduct();
  33 |  //check if searchresult page is exist
> 34 |  expect(await searchResult.issearchpageisexist()).toBeTruthy();
     |                                                   ^ Error: expect(received).toBeTruthy()
  35 | 
  36 |  //check if product is exist
  37 |  const product=await searchResult.isproductexist(prouductname);
  38 |  expect(product).toBeTruthy()
  39 | 
  40 | })
```