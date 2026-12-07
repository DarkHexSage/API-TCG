import React, { useState, useEffect, useRef } from 'react';

// Local placeholder (an inline SVG). The old fallback pointed at a placeholder-image
// service that no longer exists; its failure re-triggered onError forever.
const placeholderImage = (name, w, h) => {
  const label = String(name || 'No image').slice(0, 40)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<rect width="100%" height="100%" fill="#1f2937"/>` +
    `<text x="50%" y="50%" fill="#9ca3af" font-family="sans-serif" font-size="${Math.max(8, Math.round(w / 12))}" ` +
    `text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const imageFallback = (name, w, h) => (e) => {
  e.currentTarget.onerror = null; // never loop
  e.currentTarget.src = placeholderImage(name, w, h);
};

function TCGSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState('');
  const [games, setGames] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const [error, setError] = useState('');
  const autocompleteTimer = useRef(null);
  const autocompleteId = useRef(0);

  // The app is built with PUBLIC_URL=/tcg, so the API is at /tcg/api (and /api in `npm start`).
  const API_URL = `${process.env.PUBLIC_URL || ''}/api`;

  const getJson = async (url) => {
    const response = await fetch(url);
    if (response.status === 429) throw new Error('Too many requests. Wait a moment and try again.');
    if (!response.ok) throw new Error(`Server error (${response.status})`);
    return response.json();
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      const data = await getJson(`${API_URL}/games`);
      setGames(data.games || []);
    } catch (e) {
      console.error('❌ Error fetching games:', e);
    }
  };

  // Autocomplete is debounced (one request after the user pauses typing) and only the
  // latest response is shown, so fast typing can't display suggestions for an old query.
  const handleSearchChange = (value) => {
    setSearchQuery(value);
    clearTimeout(autocompleteTimer.current);
    const id = ++autocompleteId.current;
    if (value.trim().length < 1) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    autocompleteTimer.current = setTimeout(async () => {
      try {
        const params = new URLSearchParams();
        params.append('q', value.slice(0, 100));
        params.append('limit', '10');
        if (selectedGame) params.append('game', selectedGame);

        const data = await getJson(`${API_URL}/autocomplete?${params}`);
        if (id !== autocompleteId.current) return;
        setSuggestions(data.suggestions || []);
        setShowSuggestions(true);
      } catch (e) {
        console.error('Autocomplete error:', e);
      }
    }, 250);
  };

  useEffect(() => () => clearTimeout(autocompleteTimer.current), []);

  const handleSearch = async (query = searchQuery) => {
    if (!query.trim()) return;
    clearTimeout(autocompleteTimer.current);
    autocompleteId.current += 1;  // drop any in-flight suggestions
    setError('');
    setLoading(true);
    setHasSearched(true);
    setSelectedCard(null);
    setShowSuggestions(false);

    try {
      const params = new URLSearchParams();
      params.append('q', query.slice(0, 100));
      params.append('limit', '50');
      if (selectedGame) params.append('game', selectedGame);

      const data = await getJson(`${API_URL}/search?${params}`);

      const results = data.cards || [];
      setSearchResults(results);
      setShowSuggestions(false);
      
      if (results.length > 0) {
        setSelectedCard(results[0]);
      }
    } catch (e) {
      setSearchResults([]);
      setError(e.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const gameColors = {
    one_piece: '#FF6B6B',
    pokemon: '#FFD700',
    yugioh: '#4169E1',
    magic: '#A020F0'
  };

  const gameIcons = {
    one_piece: '🏴‍☠️',
    pokemon: '⚡',
    yugioh: '🎴',
    magic: '✨'
  };

  return (
    <div className="tcg-wrapper">
      <div className="tcg-container">
        <div className="tcg-header">
          <h1>Trading Card Database</h1>
          <p>Premium Collectible Card Search - One Piece, Pokémon, Yu-Gi-Oh & Magic</p>
        </div>

        <div className="tcg-search-box">
          <div className="tcg-search-controls">
            <div className="tcg-search-input-wrapper">
              <input
                type="text"
                className="tcg-search-input"
                placeholder="Search for a card..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              {showSuggestions && suggestions.length > 0 && (
                <div className="tcg-suggestions">
                  {suggestions.map((s, i) => (
                    <div
                      key={i}
                      className="tcg-suggestion-item"
                      onClick={() => {
                        setSearchQuery(s);
                        setShowSuggestions(false);
                        setTimeout(() => handleSearch(s), 0);
                      }}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <select
              className="tcg-game-select"
              value={selectedGame}
              onChange={(e) => {
                setSelectedGame(e.target.value);
                if (searchQuery) handleSearch();
              }}
            >
              <option value="">All Games ({games.length})</option>
              {games.map((g) => (
                <option key={g} value={g}>
                  {gameIcons[g] || '🎮'} {g.replace('_', ' ').toUpperCase()}
                </option>
              ))}
            </select>

            <button
              className="tcg-btn-search"
              onClick={() => handleSearch()}
              disabled={!searchQuery.trim() || loading}
            >
              {loading ? '🔍 SEARCHING...' : 'SEARCH'}
            </button>
          </div>
        </div>

        {error && (
          <div style={{ color: '#ff6b6b', textAlign: 'center', margin: '12px 0', fontWeight: 600 }}>{error}</div>
        )}

        <div className="tcg-content">
          <div className="tcg-main-content">
            {!hasSearched ? (
              <div className="tcg-card-main tcg-empty">
                <p>👀 Search for a card to see it here</p>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="tcg-card-main tcg-empty">
                <p>📭 No cards found. Try a different search!</p>
              </div>
            ) : selectedCard ? (
              <div className="tcg-card-main">
                <div className="tcg-card-image">
                  <img
                    src={selectedCard.image_url || placeholderImage(selectedCard.name, 300, 400)}
                    alt={selectedCard.name}
                    onError={imageFallback(selectedCard.name, 300, 400)}
                  />
                </div>
                <div className="tcg-card-details">
                  <h2 className="tcg-card-name">{selectedCard.name}</h2>
                  <div
                    className="tcg-card-badge"
                    style={{ backgroundColor: gameColors[selectedCard.game] || '#999' }}
                  >
                    {gameIcons[selectedCard.game] || '🎮'} {selectedCard.game}
                  </div>

                  {selectedCard.type && (
                    <div className="tcg-detail-row">
                      <span className="tcg-detail-label">Type</span>
                      <span className="tcg-detail-value">{selectedCard.type}</span>
                    </div>
                  )}

                  {selectedCard.rarity && (
                    <div className="tcg-detail-row">
                      <span className="tcg-detail-label">Rarity</span>
                      <span className="tcg-detail-value">{selectedCard.rarity}</span>
                    </div>
                  )}

                  {selectedCard.hp && (
                    <div className="tcg-detail-row">
                      <span className="tcg-detail-label">HP</span>
                      <span className="tcg-detail-value">{selectedCard.hp}</span>
                    </div>
                  )}

                  {selectedCard.price_usd && (
                    <div className="tcg-detail-row">
                      <span className="tcg-detail-label">Price</span>
                      <span className="tcg-detail-value">
                        ${selectedCard.price_usd.toFixed(2)}
                      </span>
                    </div>
                  )}

                  {selectedCard.effect && (
                    <div className="tcg-effect">
                      <div className="tcg-effect-title">✨ EFFECT / DESCRIPTION</div>
                      <div className="tcg-effect-text">{selectedCard.effect}</div>
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          {searchResults.length > 0 && (
            <div className="tcg-results">
              <div className="tcg-results-title">📊 RESULTS ({searchResults.length})</div>
              <div className="tcg-results-list">
                {searchResults.slice(0, 30).map((card) => (
                  <div
                    key={card.card_id}
                    className={`tcg-result-item ${selectedCard?.card_id === card.card_id ? 'tcg-result-item-active' : ''}`}
                    onClick={() => setSelectedCard(card)}
                  >
                    <img
                      src={card.image_url || placeholderImage(card.name, 55, 75)}
                      alt=""
                      className="tcg-result-image"
                      onError={imageFallback(card.name, 55, 75)}
                    />
                    <div className="tcg-result-info">
                      <div className="tcg-result-name">{card.name}</div>
                      <div className="tcg-result-meta">
                        {gameIcons[card.game] || '🎮'} {card.rarity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TCGSearch;
