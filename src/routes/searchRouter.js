import express from 'express'
import { SearchController } from '../controller/SearchController.js'

export const router = express.Router()

router.get('/', (req, res, next) => {
  SearchController.search(req, res, next)
})
