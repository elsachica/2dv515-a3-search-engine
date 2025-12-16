document.getElementById('searchBtn').addEventListener('click', async () => {
  const query = document.getElementById('searchInput').value
  if (!query) return

  const startTime = performance.now()

  const res = await fetch(`/api/search?query=${encodeURIComponent(query)}`)
  const data = await res.json()

  const endTime = performance.now()
  const duration = ((endTime - startTime) / 1000).toFixed(3)

  const resultsDiv = document.getElementById('results')
  resultsDiv.innerHTML = ''

  if (data.results.length === 0) {
    resultsDiv.innerHTML = '<p>No results found.</p>'
    return
  }

  const totalResults = data.totalCount || data.results.length

  const resultsElem = document.createElement('div')
  resultsElem.className = 'results'

  let html = `
    <h2>Results for "${data.query}"</h2>
    <p>Found ${totalResults} results in ${duration}s</p>
    <table>
      <thead>
        <tr>
          <th>Rank</th>
          <th>Link</th>
          <th>Score</th>
        </tr>
      </thead>
      <tbody>
  `

  data.results.forEach((r, i) => {
    html += `
      <tr>
        <td>${i + 1}</td>
        <td>${r.url}</td>
        <td>${r.score}</td>
      </tr>
    `
  })

  html += `
      </tbody>
    </table>
  `

  resultsElem.innerHTML = html
  resultsDiv.appendChild(resultsElem)
})
