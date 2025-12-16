import fs from 'fs/promises'
import path from 'path'
// Import or define the PageDatabase type for JSDoc
/**
 * @typedef {import('./pageDatabase').PageDatabase} PageDatabase
 */

/**
 * Indexes Wikipedia pages from the dataset.
 */
export class PageIndexer {
  /**
   * Loads and indexes pages from the Wikipedia dataset.
   *
   * @param {PageDatabase} pageDb - The page database to index into.
   * @param {string} dataPath - Path to the data directory.
   * @returns {Promise<void>}
   */
  static async indexPages (pageDb, dataPath) {
    try {
      // Läs alla mappar i dataPath dynamiskt
      const dirs = await fs.readdir(dataPath, { withFileTypes: true })

      for (const dir of dirs) {
        if (dir.isDirectory()) {
          const categoryPath = path.join(dataPath, dir.name)
          await this.indexDirectory(pageDb, categoryPath)
        }
      }
    } catch (err) {
      console.error('Error indexing pages:', err)
      throw err
    }
  }

  /**
   * Indexes all files in a directory.
   *
   * @param {PageDatabase} pageDb - The page database.
   * @param {string} dirPath - Path to directory.
   * @returns {Promise<void>}
   */
  static async indexDirectory (pageDb, dirPath) {
    const files = await fs.readdir(dirPath)

    for (const file of files) {
      if (file.startsWith('.')) {
        continue
      }

      const filePath = path.join(dirPath, file)
      const stat = await fs.stat(filePath)

      if (stat.isDirectory()) {
        continue
      }

      try {
        const content = await fs.readFile(filePath, 'utf-8')
        const words = this.parseWords(content)
        const wordIds = words.map(w => pageDb.getWordId(w))
        const url = file
        pageDb.addPage(url, wordIds)
      } catch (err) {
      }
    }
  }

  /**
   * Parses words from page content.
   *
   * @param {string} content - The page content.
   * @returns {string[]} Array of words.
   */
  static parseWords (content) {
    return content
      .toLowerCase()
      .split(/\s+/)
      .filter(word => word.length > 0)
  }
}
