import { Locator, Page } from '@playwright/test'

export class YoutubeResult {
    readonly page: Page
    readonly contentBox: Locator

    constructor(page:Page) {
        this.page = page
        this.contentBox = page.locator('ytd-video-renderer')

    }
    
    async forthChoice() {
        await this.contentBox.nth(3).locator('#video-title').click()
    }
}