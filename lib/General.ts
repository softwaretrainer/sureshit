import { global } from './Global';

export class general extends global {

  async openApplication() {
   await this.page.goto(this.url);
    console.log('Application Opened');
    
  }

  async login() {
    await this.page.fill(this.textbox_loginname, this.un);
    await this.page.fill(this.textbox_password, this.pw);
    await this.page.click(this.button_login);
    console.log('Login Completed');
  }

  async logout() {
    await this.page.click(this.link_logout);
    console.log('Logout Completed');
  }

  async addNewEmp() {
  const frame = this.page.frameLocator(this.frame_empinfo);

  await frame.locator(this.button_add).click();
  await frame.locator(this.textbox_efn).fill(this.efn);
  await frame.locator(this.textbox_eln).fill(this.eln);
  await frame.locator(this.button_save).click();
  console.log('New Employee Added');
}

}
