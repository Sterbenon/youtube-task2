import { Locator, Page } from "@playwright/test"

export class AuthorComponent {
    readonly page: Page
    private readonly authorName: Locator

    constructor(page: Page) {
        this.page = page
        this.authorName = page.locator('#owner')
    }

    async openAuthor() {
        await this.authorName.click()
    }
}