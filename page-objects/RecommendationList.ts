import { Page, Locator } from "@playwright/test"

export class RecommendationList{
    readonly page: Page
    private readonly recommendationVideo: Locator

    constructor( page: Page ) {
        this.page = page
        this.recommendationVideo = page.locator('a.ytLockupViewModelContentImage')
    }

    async selectVideoByPosition(position: number) {
    await this.recommendationVideo.nth(position - 1).click()
    }
}