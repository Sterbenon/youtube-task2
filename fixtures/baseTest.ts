import { test as base, expect, Page } from '@playwright/test'

import { YoutubeHeader } from '../page-objects/YoutubeHeader'
import { VideoResultList } from '../page-objects/VideoResultList'
import { RecommendationList } from '../page-objects/RecommendationList'
import { AuthorComponent } from '../page-objects/AuthorComponent'
import { ChannelHeader } from '../page-objects/ChannelHeader'
import { LoginModal } from '../page-objects/LoginModal'

type YoutubeFixtures = {
    youtubePage: Page
    youtubeHeader: YoutubeHeader
    videoResultList: VideoResultList
    recommendationList: RecommendationList
    authorComponent: AuthorComponent
    channelHeader: ChannelHeader
    loginModal: LoginModal
}

export const test = base.extend<YoutubeFixtures>({

    youtubePage: async ({ page }, use) => {
        await page.goto('https://www.youtube.com/')

        await use(page)
    },


    youtubeHeader: async ({ youtubePage }, use) => {
        const youtubeHeader = new YoutubeHeader(youtubePage)

        await use(youtubeHeader)
    },


    videoResultList: async ({ youtubePage }, use) => {
        const videoResultList = new VideoResultList(youtubePage)

        await use(videoResultList)
    },


    recommendationList: async ({ youtubePage }, use) => {
        const recommendationList = new RecommendationList(youtubePage)

        await use(recommendationList)
    },


    authorComponent: async ({ youtubePage }, use) => {
        const authorComponent = new AuthorComponent(youtubePage)

        await use(authorComponent)
    },


    channelHeader: async ({ youtubePage }, use) => {
        const channelHeader = new ChannelHeader(youtubePage)

        await use(channelHeader)
    },


    loginModal: async ({ youtubePage }, use) => {
        const loginModal = new LoginModal(youtubePage)

        await use(loginModal)
    }

})

export { expect }