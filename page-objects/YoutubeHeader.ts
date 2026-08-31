import { Page, Locator } from '@playwright/test'

export class YoutubeHeader {
    readonly page: Page;
    readonly searchField: Locator

    constructor( page: Page ) {
        this.page = page
        this.searchField = page.locator('[name="search_query"]')

    }

    async textTypingOnSearchField() {
        const length = Math.floor(Math.random() * 3) + 2;
        let request = '';
        for (let i = 0; i < length; i++) {
            request += Math.floor(Math.random() * 10);
        }
        console.log(request)

        await this.searchField.fill(request)
        await this.searchField.press('Enter')

    }


}
