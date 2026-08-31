import { Page, Locator } from "@playwright/test"

export class SubscribeButton{
    readonly page: Page
    readonly subscribeButton: Locator
    readonly loginModal: Locator
    readonly loginButton: Locator

    constructor( page: Page ){
        this.page = page
        this.subscribeButton = page
            .getByRole('button')
            .filter({ hasText: /^Підписатися$/ })
        this.loginModal = page.locator('ytd-modal-with-title-and-button-renderer')
        this.loginButton = this.loginModal.getByRole('link', {
            name: 'Увійти',
            exact: true})
    }

    async subscribeButtonClick() {
        await this.subscribeButton.click()
    }
}