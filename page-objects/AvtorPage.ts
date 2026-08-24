import { Locator, Page, expect } from '@playwright/test'

export class AvtorPage {
    readonly page: Page
    readonly sub: Locator
    readonly enterButton: Locator
    readonly loginContainer: Locator

    constructor(page: Page) {
    this.page = page
    this.sub = page.getByRole('button', { name: /Підписатися/i })
    this.loginContainer = page.locator(
    'ytd-modal-with-title-and-button-renderer'
)
    this.enterButton = this.loginContainer.getByText(/увійти/i)
}

    async subClick() {
        await this.sub.click()
    }
    
    async buttonVisible() {
    await expect(this.loginContainer).toBeVisible()
    await expect(this.enterButton).toBeVisible()
}

}