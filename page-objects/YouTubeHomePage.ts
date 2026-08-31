import { Locator, expect, Page } from '@playwright/test'


export class YoutubeHomePage {
    readonly page: Page

    constructor(page:Page) {
        this.page = page
    }

    async visit() {
        await this.page.goto('https://www.youtube.com/')
    }

    async checkTitle(){
        await expect(this.page).toHaveTitle('YouTube');
    }
}