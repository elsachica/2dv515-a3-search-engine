/**
 * Manages the page database and word indexing for search.
 */
export class PageDatabase {
  /**
   * Initializes a new instance of the PageDatabase class.
   */
  constructor () {
    this.pages = []
    this.wordToId = new Map()
    this.nextWordId = 0
  }

  /**
   * Gets or creates an ID for a word.
   *
   * @param {string} word - The word to get ID for.
   * @returns {number} The word ID.
   */
  getWordId (word) {
    if (this.wordToId.has(word)) {
      return this.wordToId.get(word)
    }
    const id = this.nextWordId++
    this.wordToId.set(word, id)
    return id
  }

  /**
   * Adds a page to the database.
   *
   * @param {string} url - The page URL.
   * @param {number[]} words - Array of word IDs.
   */
  addPage (url, words) {
    this.pages.push({
      url,
      words,
      pageRank: 1.0
    })
  }

  /**
   * Gets all pages.
   *
   * @returns {object[]} Array of pages.
   */
  getPages () {
    return this.pages
  }

  /**
   * Gets a page by index.
   *
   * @param {number} index - The page index.
   * @returns {object} The page object.
   */
  getPage (index) {
    return this.pages[index]
  }

  /**
   * Gets number of pages.
   *
   * @returns {number} Number of pages.
   */
  getPageCount () {
    return this.pages.length
  }
}
