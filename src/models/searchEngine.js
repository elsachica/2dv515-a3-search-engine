/**
 * Basic search engine with word frequency ranking.
 */
export class SearchEngine {
  /**
   * Creates an instance of the SearchEngine.
   *
   * @param {object} pageDb - The database object containing pages and word mappings.
   */
  constructor (pageDb) {
    this.pageDb = pageDb
  }

  /**
   * Searches for a single word.
   *
   * @param {string} query - The search query (single word).
   * @returns {object[]} Array of results with page and score.
   */
  search (query) {
    const queryWord = query.toLowerCase().trim()
    const queryWordId = this.pageDb.wordToId.get(queryWord)

    if (queryWordId === undefined) {
      return []
    }

    const results = []

    // Calculate word frequency score for each page
    for (let i = 0; i < this.pageDb.getPageCount(); i++) {
      const page = this.pageDb.getPage(i)
      const score = this.getFrequencyScore(page, queryWordId)

      if (score > 0) {
        results.push({
          pageIndex: i,
          url: page.url,
          score
        })
      }
    }

    // Sort by score (highest first)
    results.sort((a, b) => b.score - a.score)

    // Return top 5 results
    return results
  }

  /**
   * Calculates word frequency score for a page.
   *
   * @param {object} page - The page object.
   * @param {number} wordId - The word ID to search for.
   * @returns {number} The frequency score.
   */
  getFrequencyScore (page, wordId) {
    let count = 0
    for (const word of page.words) {
      if (word === wordId) {
        count++
      }
    }
    return count
  }

  /**
   * Normalizes scores to be between 0 and 1.
   *
   * @param {object[]} results - The search results.
   * @returns {object[]} Results with normalized scores.
   */
  normalizeScores (results) {
    if (results.length === 0) return results

    const maxScore = Math.max(...results.map(r => r.score))
    const maxScoreSafe = Math.max(maxScore, 0.00001)

    return results.map(r => ({
      ...r,
      score: r.score / maxScoreSafe
    }))
  }
}
