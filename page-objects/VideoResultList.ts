import { Page, Locator } from '@playwright/test'

export class VideoResultList{
    readonly page: Page
    private readonly videoResultList: Locator

    constructor( page: Page ) {
        this.page = page
        this.videoResultList = page.locator('#video-title')

    }

    async selectSecondVideo() {
        await this.videoResultList.nth(1).click()

    }
}
