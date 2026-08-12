
import { config } from "../test.config"
import { searchproduct } from "../Pages/searchproduct"
import { searchresult } from "../Pages/searchresult"
import { HomePage } from "../Pages/HomePage"
import {test,expect} from "@playwright/test";

// //Navigate to URL
// //serach product on search box
// //click search product and check if its displayed
 let homepage:HomePage;
 let Config:config;
let  searchProduct:searchproduct;
let searchResult:searchresult;

test.beforeEach(async({page})=>{
    Config=new config();
    await page.goto(Config.appURL);
    homepage= new HomePage(page);
    searchProduct=new searchproduct(page);
    searchResult=new searchresult(page);


})
test.afterEach(async({page})=>{
 await page.close();
})

test('search product @master',async({page})=>{
 const prouductname= Config.product;
 await homepage.EnterProduct(prouductname);
 await homepage.Searchproduct();
 //check if searchresult page is exist
 expect(await searchResult.issearchpageisexist()).toBeTruthy();

 //check if product is exist
 const product=await searchResult.isproductexist(prouductname);
 expect(product).toBeTruthy()

})