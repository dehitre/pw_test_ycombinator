export class NewPage{
  constructor(page) {
    this.page = page;
    this.postTimeList = page.locator('.age');
    this.moreButton = page.locator('.morelink');
  }

  async getDates(){
    await this.postTimeList.first().waitFor();
    let pageArray = [];
    let postsCount = await this.postTimeList.count();
    for (let i = 0; i < postsCount; i++){
        let postDate = await this.postTimeList.nth(i).getAttribute('title');
        pageArray.push(new Date(postDate).getTime());
    }
    return pageArray;
  }

  async clickMore(){
    const currentUrl = this.page.url();
    await this.moreButton.click();
    await this.page.waitForURL(url => url.toString() !== currentUrl);
  }
}