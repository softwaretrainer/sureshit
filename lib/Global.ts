import { Page, TestInfo } from '@playwright/test';

export class global {
  page: Page;
  testInfo: TestInfo;

  constructor(page: Page, testInfo: TestInfo) {
    this.page = page;
    this.testInfo = testInfo;
  }

  // Test Data
  url = 'https://ctcorphyd.com/SureshIT/login.php';
  un  = 'sureshit';
  pw  = 'sureshit';
  efn = 'academy';
  eln = 'sureshit';

  // Locators
  textbox_loginname = '[name="txtUserName"]';
  textbox_password  = '[name="txtPassword"]';
  button_login      = '[name="Submit"]';
  link_logout       = 'text=Logout';
  frame_empinfo     = '//iframe[@name="rightMenu"]';
  button_add        = '//input[@value="Add"]';
  textbox_efn       = '[name="txtEmpFirstName"]';
  textbox_eln       = '[name="txtEmpLastName"]';
  button_save       = '#btnEdit';
}
