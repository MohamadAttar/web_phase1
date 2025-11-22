import React from 'react'

export default function Contact() {
  return (
    <div>
      <h1>Contact</h1>
      <p className="mt-2">For this sample app, contact is the project owner (placeholder).</p>
      <form className="mt-4 space-y-3 max-w-md">
        <div>
          <label className="block text-sm">Name</label>
          <input className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm">Message</label>
          <textarea className="w-full p-2 border rounded" rows="4" />
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">Send</button>
      </form>
    </div>
  )
}
