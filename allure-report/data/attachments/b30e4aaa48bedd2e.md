# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: endtoEnd.spec.ts >> end to end test flow @e2e
- Location: tests\endtoEnd.spec.ts:21:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('h1:has-text("Your Account Has Been Created!")')

```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - navigation [ref=f2e2]:
    - generic [ref=f2e3]:
      - button "$ Currency " [ref=f2e7] [cursor=pointer]:
        - strong [ref=f2e8]: $
        - text: Currency
        - generic [ref=f2e9]: 
      - list [ref=f2e11]:
        - listitem [ref=f2e12]:
          - link "" [ref=f2e13] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f2e15]:
          - link " My Account" [ref=f2e16] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - generic [ref=f2e17]: 
            - text: My Account
        - listitem [ref=f2e19]:
          - link " Wish List (0)" [ref=f2e20] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - generic [ref=f2e21]: 
            - text: Wish List (0)
        - listitem [ref=f2e22]:
          - link " Shopping Cart" [ref=f2e23] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart
            - generic [ref=f2e24]: 
            - text: Shopping Cart
        - listitem [ref=f2e25]:
          - link " Checkout" [ref=f2e26] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/checkout
            - generic [ref=f2e27]: 
            - text: Checkout
  - banner [ref=f2e28]:
    - generic [ref=f2e30]:
      - link [ref=f2e33] [cursor=pointer]:
        - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
        - img "naveenopencart" [ref=f2e34]
      - generic [ref=f2e36]:
        - textbox "Search" [ref=f2e37]
        - button "" [ref=f2e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f2e43] [cursor=pointer]:
        - generic [ref=f2e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f2e46]:
    - generic: 
    - list [ref=f2e48]:
      - listitem [ref=f2e49]:
        - link "Desktops" [ref=f2e50] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=20
      - listitem [ref=f2e51]:
        - link "Laptops & Notebooks" [ref=f2e52] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=18
      - listitem [ref=f2e53]:
        - link "Components" [ref=f2e54] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=25
      - listitem [ref=f2e55]:
        - link "Tablets" [ref=f2e56] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=57
      - listitem [ref=f2e57]:
        - link "Software" [ref=f2e58] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=17
      - listitem [ref=f2e59]:
        - link "Phones & PDAs" [ref=f2e60] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=24
      - listitem [ref=f2e61]:
        - link "Cameras" [ref=f2e62] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=33
      - listitem [ref=f2e63]:
        - link "MP3 Players" [ref=f2e64] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=34
  - generic [ref=f2e65]:
    - list [ref=f2e66]:
      - listitem [ref=f2e67]:
        - link "" [ref=f2e68] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
      - listitem [ref=f2e70]:
        - link "Account" [ref=f2e71] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
      - listitem [ref=f2e72]:
        - link "Register" [ref=f2e73] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/register
    - generic [ref=f2e74]:
      - generic [ref=f2e75]:
        - heading "Register Account" [level=1] [ref=f2e76]
        - paragraph [ref=f2e77]:
          - text: If you already have an account with us, please login at the
          - link "login page" [ref=f2e78] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/login
          - text: .
        - generic [ref=f2e79]:
          - group "Your Personal Details" [ref=f2e80]:
            - text: "*"
            - generic [ref=f2e82]:
              - generic [ref=f2e83]: "* First Name"
              - textbox "* First Name" [ref=f2e85]:
                - /placeholder: First Name
                - text: Emmy
            - generic [ref=f2e86]:
              - generic [ref=f2e87]: "* Last Name"
              - textbox "* Last Name" [ref=f2e89]:
                - /placeholder: Last Name
                - text: Sanford
            - generic [ref=f2e90]:
              - generic [ref=f2e91]: "* E-Mail"
              - textbox "* E-Mail" [ref=f2e93]:
                - /placeholder: E-Mail
                - text: Juana.Daugherty35@hotmail.com
            - generic [ref=f2e94]:
              - generic [ref=f2e95]: "* Telephone"
              - generic [ref=f2e96]:
                - textbox "* Telephone" [ref=f2e97]:
                  - /placeholder: Telephone
                - generic [ref=f2e98]: Telephone must be between 3 and 32 characters!
          - group "Your Password" [ref=f2e99]:
            - generic [ref=f2e101]:
              - generic [ref=f2e102]: "* Password"
              - textbox "* Password" [ref=f2e104]:
                - /placeholder: Password
                - text: "123456"
            - generic [ref=f2e105]:
              - generic [ref=f2e106]: "* Password Confirm"
              - textbox "* Password Confirm" [ref=f2e108]:
                - /placeholder: Password Confirm
                - text: "123456"
          - group "Newsletter" [ref=f2e109]:
            - generic [ref=f2e111]:
              - generic [ref=f2e112]: Subscribe
              - generic [ref=f2e113]:
                - generic [ref=f2e114] [cursor=pointer]:
                  - radio "Yes" [ref=f2e115]
                  - text: "Yes"
                - generic [ref=f2e116] [cursor=pointer]:
                  - radio "No" [checked] [ref=f2e117]
                  - text: "No"
          - generic [ref=f2e118]:
            - text: I have read and agree to the
            - link "Privacy Policy" [ref=f2e119] [cursor=pointer]:
              - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information/agree&information_id=3
            - checkbox [checked] [ref=f2e120]
            - button "Continue" [ref=f2e121] [cursor=pointer]
      - complementary [ref=f2e122]:
        - generic [ref=f2e123]:
          - link "Login" [ref=f2e124] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/login
          - link "Register" [ref=f2e125] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/register
          - link "Forgotten Password" [ref=f2e126] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/forgotten
          - link "My Account" [ref=f2e127] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
          - link "Address Book" [ref=f2e128] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/address
          - link "Wish List" [ref=f2e129] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
          - link "Order History" [ref=f2e130] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
          - link "Downloads" [ref=f2e131] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/download
          - link "Recurring payments" [ref=f2e132] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/recurring
          - link "Reward Points" [ref=f2e133] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/reward
          - link "Returns" [ref=f2e134] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return
          - link "Transactions" [ref=f2e135] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/transaction
          - link "Newsletter" [ref=f2e136] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
  - contentinfo [ref=f2e137]:
    - generic [ref=f2e138]:
      - generic [ref=f2e139]:
        - generic [ref=f2e140]:
          - heading "Information" [level=5] [ref=f2e141]
          - list [ref=f2e142]:
            - listitem [ref=f2e143]:
              - link "About Us" [ref=f2e144] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=4
            - listitem [ref=f2e145]:
              - link "Delivery Information" [ref=f2e146] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=6
            - listitem [ref=f2e147]:
              - link "Privacy Policy" [ref=f2e148] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=3
            - listitem [ref=f2e149]:
              - link "Terms & Conditions" [ref=f2e150] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=5
        - generic [ref=f2e151]:
          - heading "Customer Service" [level=5] [ref=f2e152]
          - list [ref=f2e153]:
            - listitem [ref=f2e154]:
              - link "Contact Us" [ref=f2e155] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
            - listitem [ref=f2e156]:
              - link "Returns" [ref=f2e157] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return/add
            - listitem [ref=f2e158]:
              - link "Site Map" [ref=f2e159] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/sitemap
        - generic [ref=f2e160]:
          - heading "Extras" [level=5] [ref=f2e161]
          - list [ref=f2e162]:
            - listitem [ref=f2e163]:
              - link "Brands" [ref=f2e164] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/manufacturer
            - listitem [ref=f2e165]:
              - link "Gift Certificates" [ref=f2e166] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/voucher
            - listitem [ref=f2e167]:
              - link "Affiliate" [ref=f2e168] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=affiliate/login
            - listitem [ref=f2e169]:
              - link "Specials" [ref=f2e170] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/special
        - generic [ref=f2e171]:
          - heading "My Account" [level=5] [ref=f2e172]
          - list [ref=f2e173]:
            - listitem [ref=f2e174]:
              - link "My Account" [ref=f2e175] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - listitem [ref=f2e176]:
              - link "Order History" [ref=f2e177] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
            - listitem [ref=f2e178]:
              - link "Wish List" [ref=f2e179] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - listitem [ref=f2e180]:
              - link "Newsletter" [ref=f2e181] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
      - separator [ref=f2e182]
      - paragraph [ref=f2e183]:
        - text: Powered By
        - link "OpenCart" [ref=f2e184] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: naveenopencart © 2026
```

# Test source

```ts
  1  | import { th } from "@faker-js/faker";
  2  | import { Locator, Page } from "@playwright/test";
  3  | 
  4  | export class RegistrationPage{
  5  |     private readonly page:Page;
  6  |  private readonly Firstname:Locator;
  7  |  private readonly Lname :Locator;
  8  |  private readonly email:Locator;
  9  |  private readonly telephone:Locator;
  10 |  private readonly password:Locator;
  11 |  private readonly ConfirmPassword:Locator;
  12 |  private readonly checkpolicy:Locator;
  13 |  private readonly btnContinue:Locator;
  14 |  private readonly msg:Locator;
  15 | 
  16 |  constructor(page:Page){
  17 |     this.page=page;
  18 |     this.Firstname=this.page.locator('input#input-firstname');
  19 |     this.Lname=this.page.locator('input#input-lastname');
  20 |     this.email=this.page.locator('input#input-email');
  21 |     this.telephone=this.page.locator('input#input-telephone');
  22 |     this.password=this.page.locator('input#input-password');
  23 |     this.ConfirmPassword=this.page.locator('input#input-confirm');
  24 |     this.btnContinue=this.page.locator('input[value="Continue"]');
  25 |     this.checkpolicy=this.page.locator('input[type="checkbox"]');
  26 |     this.msg=this.page.locator('h1:has-text("Your Account Has Been Created!")');
  27 |  }
  28 | 
  29 |  //action menthod
  30 |  async setFname(fname:string):Promise<void>{
  31 |     await this.Firstname.fill(fname);
  32 |  }
  33 |  async setLname(lname:string):Promise<void>{
  34 |     await this.Lname.fill(lname);
  35 |  }
  36 |  async setEmail(Email:string):Promise<void>{
  37 |     await this.email.fill(Email);
  38 |  }
  39 |  async settelephone(Telephone:string):Promise<void>{
  40 |     await this.telephone.fill(Telephone);
  41 |  }
  42 |  async setPassword(Password:string):Promise<void>{
  43 |     await this.password.fill(Password);
  44 |  }
  45 |  async confirmPassword(Password:string):Promise<void>{
  46 |     await this.ConfirmPassword.fill(Password);
  47 |  }
  48 |  async clickprivacy():Promise<void>{
  49 |     await this.checkpolicy.click();
  50 |  }
  51 |   async clickcontinue():Promise<void>{
  52 |     await this.btnContinue.click();
  53 |   }
  54 |   async checkmessage():Promise<string>{
> 55 |    return await this.msg.textContent()?? '';
     |                          ^ Error: locator.textContent: Test timeout of 30000ms exceeded.
  56 |   }
  57 | 
  58 |   async performRegistrationpage(fname:string,Lname:string,Email:string, telephone:string, password:string){
  59 |     await this.setFname(fname);
  60 |     await this.setLname(Lname);
  61 |     await this.setEmail(Email);
  62 |     await this.settelephone(telephone);
  63 |     await this.setPassword(password);
  64 |     await this.confirmPassword(password);
  65 |     await this.clickprivacy();
  66 |     await this.clickcontinue();
  67 |     await this.checkmessage();
  68 | 
  69 |     
  70 |   }
  71 | }
```