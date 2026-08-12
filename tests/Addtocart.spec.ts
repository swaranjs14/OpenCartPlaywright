import test from "@playwright/test";
import { HomePage } from "../Pages/HomePage";
import { productPage } from "../Pages/productPage";
import { config } from "../test.config";
import { searchresult } from "../Pages/searchresult";
import { searchproduct } from "../Pages/searchproduct";
import { AddtoCart } from "../Pages/Addtocart";
let Config:config;
let homepage:HomePage;
let addTocart:AddtoCart;

test.beforeEach(async({page})=>{
 Config=new config();
 await page.goto(Config.appURL);
 homepage=new HomePage(page);
 addTocart=new AddtoCart(page);

})

test(`add to cart @master`,async({page})=>{
    await homepage.EnterProduct(Config.product);
    await homepage.Searchproduct();
    await addTocart.Addtocart();
    await addTocart.cartTotal();
    await addTocart.viweCart();
    await addTocart.checkifcartisvisible();



})