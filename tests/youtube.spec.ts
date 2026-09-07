import { test, expect } from '../fixtures/baseTest'
import { generateRandomDigits } from '../utils/randomData'

test.describe('Task 2: Youtube checking', () => {

    test('Checking Youtube title', async ({ youtubePage }) => {
        await expect(youtubePage).toHaveTitle('YouTube')

    })

    test('багато тексту', async ({ youtubePage, youtubeHeader, videoResultList, recommendationList, authorComponent, channelHeader, loginModal }) => {
        const query = generateRandomDigits()
        await youtubeHeader.search(query)
        await videoResultList.selectSecondVideo()
        await recommendationList.selectVideoByPosition(4)
        await authorComponent.openAuthor()
        await channelHeader.subscribe()
        const loginText = await loginModal.getLoginButtonText()
        expect(loginText).toBe('Увійти')
        

    })


    test.afterEach('Close browser', async ({ page }) => {
        if (!page.isClosed()) 
            {
            await page.close() 
            }
    })
})
