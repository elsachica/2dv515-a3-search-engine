import express from 'express'
import { SearchController } from '../controller/SearchController.js'

export const router = express.Router()

router.get('/', (req, res, next) => {
  console.log('🔍 Route /api/search hit med query params:', req.query)
  SearchController.search(req, res, next)
})
