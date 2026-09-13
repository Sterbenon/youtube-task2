import { test as base, expect, Page } from '@playwright/test'

import { YoutubeHeader } from '../page-objects/YoutubeHeader'
import { VideoResultList } from '../page-objects/VideoResultList'
import { RecommendationList } from '../page-objects/RecommendationList'
import { AuthorComponent } from '../page-objects/AuthorComponent'
import { ChannelHeader } from '../page-objects/ChannelHeader'
import { LoginModal } from '../page-objects/LoginModal'


class YoutubeTestContext {
    readonly page: Page
    readonly youtubeHeader: YoutubeHeader
    readonly videoResultList: VideoResultList
    readonly recommendationList: RecommendationList
    readonly authorComponent: AuthorComponent
    readonly channelHeader: ChannelHeader
    readonly loginModal: LoginModal

    constructor(page: Page) {
        this.page = page
        this.youtubeHeader = new YoutubeHeader(page)
        this.videoResultList = new VideoResultList(page)
        this.recommendationList = new RecommendationList(page)
        this.authorComponent = new AuthorComponent(page)
        this.channelHeader = new ChannelHeader(page)
        this.loginModal = new LoginModal(page)
    }
}


type YoutubeFixtures = {
    youtube: YoutubeTestContext
}


export const test = base.extend<YoutubeFixtures>({

    youtube: async ({ page }, use) => {
        await page.goto('https://www.youtube.com/')

        const youtube = new YoutubeTestContext(page)

        await use(youtube)
    }

})


export { expect }