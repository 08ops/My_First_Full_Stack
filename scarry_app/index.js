const cardsContainer = document.querySelector('.cards-container')

async function loadSightings() {
  try {
    const response = await fetch('/api')
    if (!response.ok) throw new Error('Failed to fetch sightings')
    
    const sightings = await response.json()
    
    if (sightings.length === 0) {
      cardsContainer.innerHTML = '<p>No sightings recorded yet.</p>'
      return
    }

    cardsContainer.innerHTML = sightings.map(sighting => `
      <article class="sighting-card">
        <h3>${escapeHtml(sighting.title)}</h3>
        <p class="card-details">${escapeHtml(sighting.location)} - ${escapeHtml(sighting.timeStamp)}</p>
        <div class="sighting-text-wrapper">
          <p class="sighting-text">${escapeHtml(sighting.text)}</p>
        </div>
        <button class="read-more-btn" onclick="toggleCard(event)">Read more</button>
      </article>
    `).join('')
  } catch (error) {
    console.error('Error loading sightings:', error)
    cardsContainer.innerHTML = '<p>Error loading sightings. Please try again.</p>'
  }
}

function escapeHtml(text) {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

function toggleCard(event) {
  event.preventDefault()
  const card = event.target.closest('.sighting-card')
  card.classList.toggle('expanded')
  event.target.textContent = card.classList.contains('expanded') ? 'Read less' : 'Read more'
}

loadSightings()
