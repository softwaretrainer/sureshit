import { test } from '@playwright/test';
import { general } from '../lib/General';

test('TC001 - Login & Logout', async ({ page },testInfo) => {
  const obj = new general(page,testInfo);
 await test.step('open application' , async()=>{
   await obj.openApplication();
 }
 )
 await test.step('login' , async()=>{
   await obj.login();
 }
 )
 await test.step('logout' , async()=>{
   await obj.logout();
 }
 )
   
  
});
