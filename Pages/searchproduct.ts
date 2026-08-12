import { Locator,Page } from "@playwright/test";
export class searchproduct{

    private readonly allproduct:Locator;
    private readonly page:Page;
    
    
    constructor(page:Page){
        this.page=page;
        this.allproduct=this.page.locator('div[class="product-thumb"] h4 a');
   
    }
    async clickOnproduct(Product:string){
        const count= await this.allproduct.count();
         for(let i=0;i<count;i++){
            const productn= this.allproduct.nth(i);
            const title= await productn.textContent();
            if(title===Product){ await productn.click()}
         }

    }
    
}