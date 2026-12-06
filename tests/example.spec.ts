import { test,expect } from '@playwright/test';

test.beforeEach(async ({page})=>{
 await page.goto('https://practicetestautomation.com/practice-test-login/',{ waitUntil:'domcontentloaded'});
 await expect(page).toHaveURL(/practicetestautomation\.com/);
}
);
   
test('navigate', async ({ page }) => {

  await page.getByRole('textbox', {name: 'Username'}).fill('student');
  await page.getByRole('textbox',{name:'Password'}).fill('Password123');
  await page.getByRole('button', {name:'Submit'}).click();

  await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
  await expect(page.getByText('Logged In Successfully')).toBeVisible();
  await expect(page.getByRole('link',{name:'Log out'})).toBeVisible();
});

test('negative username test', async({page})=>{
await page.getByRole('textbox',{name:'Username'}).fill('incorrectUser');
await page.getByRole('textbox',{name:'Password'}).fill('Password123');
await page.getByRole('button', {name:'Submit'}).click();

const error=page.locator('#error');
await expect(error).toBeVisible();
await expect(error).toHaveText('Your username is invalid!');
});

test('negative password test', async({page})=>{
await page.getByRole('textbox',{name:'Username'}).fill('student');
await page.getByRole('textbox',{name:'Password'}).fill('incorrectPassword');
await page.getByRole('button', {name:'Submit'}).click();

const error=page.locator('#error');
await expect(error).toBeVisible();
await expect(error).toHaveText('Your password is invalid!');
})
;