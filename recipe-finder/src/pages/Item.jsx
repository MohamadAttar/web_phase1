import React from 'react'
import { useParams, Link } from 'react-router-dom'
import recipes from '../data/recipes.json'

export default function Item() {
  const { id } = useParams()
  const item = recipes.find(r => r.id === id)

  if (!item) {
    return (
      <div>
        <h1>Item not found</h1>
        <p>The requested item does not exist.</p>
        <Link to="/">Back to Home</Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">{item.title}</h1>
      <p className="mt-2">{item.description}</p>
      <h3 className="mt-4 font-medium">Ingredients</h3>
      <ul className="list-disc list-inside mt-2">
        {item.ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>
      <div className="mt-4">
        <Link to="/" className="text-indigo-600 hover:underline">Back</Link>
      </div>
    </div>
  )
}
