import { Page, Locator } from '@playwright/test'

export class YoutubeHeader {
    readonly page: Page;
    private readonly searchField: Locator

    constructor( page: Page ) {
        this.page = page
        this.searchField = page.locator('[name="search_query"]')

    }

    async search(query: string) {
    await this.searchField.fill(query)
    await this.searchField.press('Enter')
    }


}
