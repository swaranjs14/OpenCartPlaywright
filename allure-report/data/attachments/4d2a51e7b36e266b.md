# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> user login test
- Location: tests\Login.spec.ts:30:5

# Error details

```
Error: locator.textContent: Error: strict mode violation: locator('h2:nth-child(1)') resolved to 2 elements:
    1) <h2>New Customer</h2> aka getByRole('heading', { name: 'New Customer' })
    2) <h2>Returning Customer</h2> aka getByRole('heading', { name: 'Returning Customer' })

Call log:
  - waiting for locator('h2:nth-child(1)')

```

# Test source

```ts
  1  | import { Locator,Page } from "@playwright/test";
  2  | export class MyAccountPage{
  3  |   private readonly page:Page;
  4  |   private readonly Myaccount:Locator;
  5  |   
  6  |   constructor(page:Page){
  7  |     this.page=page;
  8  |     this.Myaccount=this.page.locator('h2:nth-child(1)');
  9  |   }
  10 | 
  11 |   async isMypageexist():Promise<null|string>{
> 12 |     return this.Myaccount.textContent();
     |                           ^ Error: locator.textContent: Error: strict mode violation: locator('h2:nth-child(1)') resolved to 2 elements:
  13 |   }
  14 | }
```