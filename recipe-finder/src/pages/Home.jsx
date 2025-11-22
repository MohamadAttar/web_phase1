import React, { useState } from 'react'
import recipes from '../data/recipes.json'
import { Link } from 'react-router-dom'

export default function Home() {
  const [query, setQuery] = useState('')

  const filtered = recipes.filter(r => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      r.title.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.ingredients.join(' ').toLowerCase().includes(q)
    )
  })

  return (
    <div>
      <header>
        <h1>Home</h1>
        <p className="subtitle">Search recipes by title or ingredient.</p>
      </header>

      <div className="search-wrap">
        <input
          className="w-full p-2 border rounded"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search recipes or ingredients..."
        />
      </div>

      <section className="list">
        {filtered.length === 0 ? (
          <p>No recipes found.</p>
        ) : (
          filtered.map(r => (
            <article className="card" key={r.id}>
              <h3 className="text-lg font-semibold">{r.title}</h3>
              <p className="my-2 text-sm">{r.description}</p>
              <p className="meta">Ingredients: {r.ingredients.slice(0,4).join(', ')}{r.ingredients.length>4 ? '...' : ''}</p>
              <div className="mt-2">
                <Link to={`/item/${r.id}`} className="text-sm text-indigo-600 hover:underline">View details</Link>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  )
}
