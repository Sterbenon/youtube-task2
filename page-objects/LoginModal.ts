import { Page, Locator } from '@playwright/test'

export class LoginModal {
    private readonly loginButton: Locator

    constructor(page: Page) {
        this.loginButton = page.locator('a.ytSpecButtonShapeNextHost.ytSpecButtonShapeNextFilled.ytSpecButtonShapeNextMono.ytSpecButtonShapeNextSizeM.ytSpecButtonShapeNextAlignByText.ytSpecButtonShapeNextEnableBackdropFilterExperiment.ytSpecButtonShapeNextMainstageIconSize.ytSpecButtonShapeNextMainstagePadding')
    }

    async getLoginButtonText(): Promise<string> {
        return await this.loginButton.innerText()
    }
}