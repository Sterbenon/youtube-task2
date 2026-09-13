import { Locator, Page } from '@playwright/test'

export class AuthorComponent {
    readonly page: Page

    private readonly authorComponent: Locator
    private readonly authorLink: Locator

    constructor(page: Page) {
        this.page = page

        this.authorComponent = page.locator('#owner')
        this.authorLink = this.authorComponent.locator('ytd-video-owner-renderer')
    }

    async openAuthor() {
    await this.authorLink.click()
}
}