# A3 - Search Engine

A web-based search engine for Wikipedia articles built with Node.js and Express.

## Overview

This project implements a search engine that indexes Wikipedia articles and ranks search results based on word frequency. The system consists of a REST API backend and a web frontend.

## How It Works

1. **Indexing**: On first request, the system reads all Wikipedia files and converts words to unique ID numbers for fast lookup
2. **Search**: User enters a search term, which is converted to an ID
3. **Ranking**: The engine counts word occurrences in each article and normalizes scores between 0-1
4. **Results**: Returns top 5 results with page URL and relevance score

## Architecture

**Backend Components:**
- `SearchController` - Handles HTTP requests and coordinates the search process
- `PageIndexer` - Reads Wikipedia files and extracts words
- `PageDatabase` - Stores pages and maps words to ID numbers
- `SearchEngine` - Performs search and calculates word frequency scores

**Frontend:**
- HTML form for search input
- JavaScript to send requests and display results
- CSS styling

## Installation

```bash
npm install
npm start
```

Server runs on http://localhost:3002

## Usage

1. Enter a search word in the search box
2. Click "Search"
3. View top 5 results with relevance scores

## API

**GET** `/api/search?query=word`

### Response

```json
{
  "query": "game",
  "totalCount": 138,
  "results": [
    {
      "url": "Video_game",
      "score": "1.00"
    }
  ]
}
```

## Technology Stack

- Node.js & Express.js
- EJS templating
- Vanilla JavaScript
- CSS