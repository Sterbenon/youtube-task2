import { Page, Locator } from '@playwright/test'

export class RecommendationList {
    readonly page: Page

    private readonly recommendationList: Locator
    private readonly recommendationVideo: Locator

    constructor(page: Page) {
        this.page = page

        this.recommendationList = page.locator('#related')

        this.recommendationVideo = this.recommendationList.locator(
            'yt-lockup-view-model a[href^="/watch"]:not([aria-hidden="true"])'
        )
    }

    async selectVideoByPosition(position: number) {
        await this.recommendationVideo.nth(position - 1).click()
    }
}