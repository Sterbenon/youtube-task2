import { Page, Locator } from '@playwright/test'

export class ChannelHeader {
    readonly page: Page
    private readonly channelActions: Locator
    private readonly subscribeButton: Locator

    constructor(page: Page) {
        this.page = page

        this.channelActions = page.locator('yt-flexible-actions-view-model')
        this.subscribeButton = this.channelActions.locator('button')
    }

    async clickSubscribeButton() {
    await this.subscribeButton.click()
}
    
}