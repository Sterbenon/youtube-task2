import { Page, Locator } from "@playwright/test"

export class RecommendationList{
    readonly page: Page
    readonly recommendationList: Locator
    readonly recommendationVideo: Locator

    constructor( page: Page ) {
        this.page = page
        this.recommendationList = page.locator('#related')
        this.recommendationVideo = this.recommendationList.locator('yt-lockup-view-model')

    }

    async selectVideoByPosition(position: number) {
    await this.recommendationVideo.nth(position - 1)
    .getByRole('link')
    .first().click()
}
}