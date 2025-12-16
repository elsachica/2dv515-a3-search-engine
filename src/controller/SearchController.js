import { SearchEngine } from '../models/searchEngine.js'
import { PageDatabase } from '../models/pageDatabase.js'
import { PageIndexer } from '../models/pageIndexer.js'
import path from 'path'

/**
 * Controller for search operations.
 */
export class SearchController {
  /**
   * Handles search requests.
   * Initializes the search engine on first request.
   *
   * @param {import('express').Request} req - The request object.
   * @param {import('express').Response} res - The response object.
   * @param {Function} next - The next middleware function.
   * @returns {Promise<void>} Sends a JSON response with search results or an error.
   */
  static async search (req, res, next) {
    try {
      const { query } = req.query

      if (!query) {
        return res.status(400).json({ error: 'Query parameter is required' })
      }

      // Initialisera search engine
      if (!SearchController.searchEngine) {
        const pageDb = new PageDatabase()
        const dataPath = path.join(
          process.cwd(),
          'src',
          'data',
          'wikipedia',
          'Words'
        )

        await PageIndexer.indexPages(pageDb, dataPath)
        SearchController.searchEngine = new SearchEngine(pageDb)
      }

      const results = SearchController.searchEngine.search(query)

      // ✅ Räkna INNAN normalisering
      const totalCount = results.length

      const normalized = SearchController.searchEngine.normalizeScores(results)

      res.json({
        query,
        totalCount, // ✅ Nu visar total antal träffar
        results: normalized.slice(0, 5).map((r) => ({
          url: r.url,
          score: r.score.toFixed(2)
        }))
      })
    } catch (err) {
      next(err)
    }
  }
}
