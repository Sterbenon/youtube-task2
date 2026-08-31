import { Locator, Page } from "@playwright/test"

export class AvtorDiv {
    readonly authorSection: Locator
    readonly authorName: Locator

    constructor(page: Page) {
        this.authorSection = page.locator('#owner')
        this.authorName = this.authorSection
            .locator('#channel-name')
            .getByRole('link')
    }

    async avtorClicking() {
        await this.authorName.click()
    }
}