import { test, expect } from '../fixtures/baseTest'
import { generateRandomDigits } from '../utils/randomData'

test('Task 2: Youtube checking', async ({ youtube }) => {

    await expect(youtube.page).toHaveTitle('YouTube')

    const query = generateRandomDigits()

    await youtube.youtubeHeader.search(query.toString())
    await youtube.videoResultList.selectVideoByPosition(2)
    await youtube.recommendationList.selectVideoByPosition(4)
    await youtube.authorComponent.openAuthor()
    await youtube.channelHeader.clickSubscribeButton()

    const loginText = await youtube.loginModal.getLoginButtonText()

    expect(loginText).toBe('Увійти')

    if (!youtube.page.isClosed()) {
        await youtube.page.close()
    }
})