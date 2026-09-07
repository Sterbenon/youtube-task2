import { Page, Locator } from "@playwright/test"

export class ChannelHeader{
    readonly page: Page
    private readonly subscribeButton: Locator


    constructor( page: Page ){
        this.page = page
        this.subscribeButton = page.locator('button.ytSpecButtonShapeNextHost.ytSpecButtonShapeNextFilled.ytSpecButtonShapeNextMono.ytSpecButtonShapeNextSizeM.ytSpecButtonShapeNextEnableBackdropFilterExperiment.ytSpecButtonShapeNextMainstageIconSize.ytSpecButtonShapeNextMainstagePadding')
    }

    async subscribe() {
        await this.subscribeButton.click()
    }
}