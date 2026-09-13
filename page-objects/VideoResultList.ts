import { Page, Locator } from '@playwright/test'

export class VideoResultList {
    readonly page: Page
    private readonly videoResultList: Locator

    constructor(page: Page) {
        this.page = page
        this.videoResultList = page.locator('a#video-title[href^="/watch"]')
    }

    async selectVideoByPosition(position: number) {
        await this.videoResultList.nth(position - 1).click()
    }
}