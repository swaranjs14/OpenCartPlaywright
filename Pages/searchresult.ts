import { Locator, Page } from "@playwright/test";

export class searchresult{

    private readonly searchheader:Locator;
    private readonly page:Page;
    private readonly searchproducts:Locator;
   
    
    constructor(page:Page){
        this.page=page;
        this.searchheader=this.page.locator('#content h1');
        this.searchproducts=this.page.locator('h4>a')
        
    }
    async issearchpageisexist():Promise<boolean>{
        try{
            const msg=await this.searchheader.textContent();
            return msg?.includes('Search -')??false;
        }
        catch(error){
            return false
        }
    }
    //check if prduct is exist after search

    async isproductexist(productname:string):Promise<boolean>{
        try{
     const productcount= await this.searchproducts.count();
      for(let i=0;i<productcount;i++){
        const product=this.searchproducts.nth(i);
        const title=await product.textContent();
        if(title===productname){
            return true
        } } }
         catch(error){
            console.log(`error ocuured after searching product ${error}`);
        }
      return false;
        }
}