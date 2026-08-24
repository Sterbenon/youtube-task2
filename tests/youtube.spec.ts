import { test, expect } from "@playwright/test"
import { YoutubeHome } from "../page-objects/YouTubeHomePage"
import { YoutubeResult } from "../page-objects/SearchResultsPage"
import { VideoPage } from "../page-objects/VideoPage"
import { AvtorPage } from "../page-objects/AvtorPage"


test.describe('Task 2: Youtube checking', () =>{
    let youtubeHome: YoutubeHome
    let youtubeResult: YoutubeResult
    let videoPage: VideoPage
    let avtorPage: AvtorPage
    
    test.beforeEach('', async ({ page }) => {
        youtubeHome = new YoutubeHome(page)


        //Visit YOUTUBE (https://www.youtube.com/)
        await youtubeHome.visit()

    })


    test('багато тексту', async ({ page }) => {
        youtubeResult = new YoutubeResult(page)
        videoPage = new VideoPage(page)
        avtorPage = new AvtorPage(page)

        await youtubeHome.checkTitle();
        //введення в рядок пошуку запиту (запит має складатися з 2–4 цифр, 
        //випадкових при кожному запуску тесту)
        await youtubeHome.fillCheckBox()
        // у списку результатів пошуку обираємо другу позицію зверху
        await youtubeHome.secondChoice() 
        // запуск четвертого зверху відео у списку результатів пошуку
        await youtubeResult.forthChoice()
        // клік на аватар автора (відправника) відео
        await videoPage.avtorSelect()
        // клік на кнопку з текстом «ПІДПИСАТИСЯ»
        await avtorPage.subClick()
        // перевірка, що текст «УВІЙТИ» (точний збіг) відображається у контейнері, що з'явився
        await avtorPage.buttonVisible()
        

    })

    // закрити вкладку браузера
    test.afterEach(async ({ page }) => {
        if (!page.isClosed()) {
            await page.close()
        }
})
})
