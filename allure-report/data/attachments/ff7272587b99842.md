# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: logout.spec.ts >> test logout after login @master @regression
- Location: tests\logout.spec.ts:35:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('.dropdown-menu  a:has-text("Logout")')
    - locator resolved to <a href="https://naveenautomationlabs.com/opencart/index.php?route=account/logout">Logout</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    53 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms

```

# Test source

```ts
  1  | import { Locator,Page } from "@playwright/test";
  2  | export class logoutPage{
  3  |      private readonly page:Page;
  4  |      private readonly logoutbutton:Locator;
  5  |      private readonly logoutmsg:Locator;
  6  |      private readonly continuebtn:Locator;
  7  |      constructor(page:Page){
  8  | 
  9  |         this.page=page;
  10 |         this.logoutbutton=this.page.locator('.dropdown-menu  a:has-text("Logout")');
  11 |          this.logoutmsg=this.page.locator('div#content h1:has-text("Account Logout")');
  12 |          this.continuebtn=this.page.locator('a.btn.btn-primary');
  13 |      }
  14 |      async clicklogout():Promise<void>{
> 15 |            await this.logoutbutton.click();
     |                                    ^ Error: locator.click: Target page, context or browser has been closed
  16 |      }
  17 |      async logoutconfirm():Promise<string|null>{
  18 |        const msg=await this.logoutmsg.textContent();
  19 |        return msg;
  20 |      }
  21 |     async clickcontinuebutton(){
  22 |         await this.continuebtn.click();
  23 |     }
  24 | }
```