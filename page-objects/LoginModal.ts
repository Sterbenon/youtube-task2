import { Page, Locator } from '@playwright/test'

export class LoginModal {
    private readonly modal: Locator
    private readonly loginButton: Locator

    constructor(page: Page) {
        this.modal = page.locator('ytd-modal-with-title-and-button-renderer')
        this.loginButton = this.modal.locator('ytd-button-renderer#button')
    }

    async getLoginButtonText(): Promise<string> {
        return await this.loginButton.innerText()
    }
}