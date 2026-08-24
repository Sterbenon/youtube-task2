import { Locator, expect, Page } from '@playwright/test'


export class YoutubeHome {
    //Selectors
    readonly page: Page
    readonly searchBox: Locator
    readonly searchSuggestions: Locator

    //constructor
    constructor(page:Page) {
        this.page = page
        this.searchBox = page.locator('input[name="search_query"]')
        this.searchSuggestions = page.getByRole('listbox').getByRole('option')
    }

    //metods

    //Перейти на ютуб
    async visit() {
        await this.page.goto('https://www.youtube.com/?hl=uk')
    }

    //Перевірити чи дійсно Title ютуба це ютуб
    async checkTitle(){
        await expect(this.page).toHaveTitle('YouTube');
    }

    //введення в рядок пошуку запиту (запит має складатися з 2–4 цифр, 
    //випадкових при кожному запуску тесту)
    async fillCheckBox(){

    const length = Math.floor(Math.random() * 3) + 2;
    let request = '';
    for (let i = 0; i < length; i++) {
        request += Math.floor(Math.random() * 10);
    }
    console.log(request)

    await this.searchBox.fill(request)

    }

    async secondChoice() {
        await this.searchSuggestions.nth(1).click();

    }


}