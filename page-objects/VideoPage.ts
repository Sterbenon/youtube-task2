import { Locator, Page } from '@playwright/test'

export class VideoPage {
    readonly page: Page
    readonly ava: Locator

    constructor(page: Page) {
        this.page = page
        this.ava = page.locator('ytd-video-owner-renderer a:has(yt-img-shadow#avatar):visible')
    }

    async avtorSelect() {
        await this.ava.click()
        await this.page.waitForURL(/youtube\.com\/(@|channel\/)/)
 
    }
}