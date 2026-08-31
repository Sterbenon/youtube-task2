import { test, expect } from "@playwright/test"
import { YoutubeHomePage } from "../page-objects/YouTubeHomePage"
import { YoutubeHeader } from "../page-objects/YoutubeHeader"
import { VideoResultList } from "../page-objects/VideoResualtList"
import { RecommendationList } from "../page-objects/RecommendationList"
import { AvtorDiv } from "../page-objects/AvtorDiv"
import { SubscribeButton } from "../page-objects/subscribeButton"

test.describe('Task 2: Youtube checking', () => {
    let youtubeHomePage: YoutubeHomePage;
    let youtubeHeader: YoutubeHeader;
    let videoResultList: VideoResultList;
    let recommendationList: RecommendationList;
    let avtorDiv: AvtorDiv;
    let subscribeButton: SubscribeButton;    
    
    test.beforeEach('visiting Youtube', async ({ page }) => {
        youtubeHomePage = new YoutubeHomePage(page)
        await youtubeHomePage.visit()

    })

    test('Checking Youtube Title for being "Youtube"', async ({ page }) => {
         await youtubeHomePage.checkTitle()

    })

    test('багато тексту', async ({ page }) => {
        youtubeHeader = new YoutubeHeader( page )
        videoResultList = new VideoResultList( page )
        recommendationList = new RecommendationList( page )
        avtorDiv = new AvtorDiv( page )
        subscribeButton = new SubscribeButton( page )


        await youtubeHeader.textTypingOnSearchField()
        await videoResultList.selectSecondVideo()

        const firstVideoUrl = page.url()

        await recommendationList.selectVideoByPosition(4)

        await expect(page).not.toHaveURL(firstVideoUrl)
        //
        await recommendationList.selectVideoByPosition(4)


        await avtorDiv.avtorClicking()
        await subscribeButton.subscribeButtonClick()
        await expect(subscribeButton.loginButton).toHaveText('Увійти')

        

    })


    test.afterEach('Close browser', async ({ page }) => {
        if (!page.isClosed()) 
            {
            await page.close() 
            }
    })
})
