# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.fromlab7.spec.ts >> Сторінка /login (варіант 3) >> вхід із коректними даними
- Location: tests/login.fromlab7.spec.ts:16:3

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://the-internet.herokuapp.com/login", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#content"
  - 'link "The Internet: home" [ref=e3] [cursor=pointer]':
    - /url: /
    - text: The Internet powered by Sauce Labs
  - region "Messages" [ref=e5]
  - main [ref=e7]:
    - generic [ref=e8]:
      - heading "Login Page" [level=2] [ref=e9]
      - heading [level=4] [ref=e10]:
        - text: This is where you can log into the secure area. Enter
        - emphasis [ref=e11]: tomsmith
        - text: for the username and
        - emphasis [ref=e12]: SuperSecretPassword!
        - text: for the password. If the information is wrong you should see error messages.
      - generic [ref=e13]:
        - generic [ref=e15]:
          - generic [ref=e16] [cursor=pointer]: Username
          - textbox "Username" [ref=e17]
        - generic [ref=e19]:
          - generic [ref=e20] [cursor=pointer]: Password
          - textbox "Password" [ref=e21]
        - button " Login" [ref=e22] [cursor=pointer]
  - contentinfo [ref=e24]:
    - generic [ref=e26]:
      - text: Powered by
      - link "Elemental Selenium" [ref=e27] [cursor=pointer]:
        - /url: https://elementalselenium.com/
      - text: and
      - link "Sauce Labs" [ref=e28] [cursor=pointer]:
        - /url: https://saucelabs.com/
```

# Test source

```ts
  1  | import { type Locator, type Page } from '@playwright/test';
  2  | 
  3  | export class InternetLoginPage {
  4  |   private readonly username: Locator;
  5  |   private readonly password: Locator;
  6  |   private readonly submit: Locator;
  7  |   readonly flash: Locator;
  8  |   readonly logoutLink: Locator;
  9  | 
  10 |   constructor(private readonly page: Page) {
  11 |     this.username = page.getByLabel('Username');
  12 |     this.password = page.getByLabel('Password');
  13 |     this.submit = page.getByRole('button', { name: 'Login' });
  14 |     this.flash = page.locator('#flash');
  15 |     this.logoutLink = page.getByRole('link', { name: 'Logout' });
  16 |   }
  17 | 
  18 |   async open(): Promise<void> {
> 19 |     await this.page.goto('/login');
     |                     ^ Error: page.goto: Test timeout of 30000ms exceeded.
  20 |   }
  21 | 
  22 |   async loginAs(username: string, password: string): Promise<void> {
  23 |     await this.username.fill(username);
  24 |     await this.password.fill(password);
  25 |     await this.submit.click();
  26 |   }
  27 | }
  28 | 
```