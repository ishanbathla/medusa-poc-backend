'use client'

import { useState, useEffect } from 'react'
import { products } from '../lib/medusa-client'

interface Product {
  id: string
  title: string
  handle: string
  description: string
  thumbnail: string
  variants: Array<{
    id: string
    title: string
    prices: Array<{
      amount: number
      currency_code: string
    }>
  }>
}

export default function ProductList() {
  const [productsList, setProductsList] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const data = await products.list()
        setProductsList(data.products || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch products')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (loading) {
    return <div className="text-center py-8">Loading products...</div>
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-600">
        Error: {error}
        <p className="text-sm mt-2">This component uses a custom client that bypasses API key requirements for development.</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Products (No API Key Required)</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productsList.map((product) => {
          const firstVariant = product.variants?.[0]
          const firstPrice = firstVariant?.prices?.[0]
          
          return (
            <div key={product.id} className="border rounded-lg p-4 shadow-sm">
              {product.thumbnail && (
                <img 
                  src={product.thumbnail} 
                  alt={product.title}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
              )}
              <h2 className="text-xl font-semibold mb-2">{product.title}</h2>
              <p className="text-gray-600 mb-4 line-clamp-3">{product.description}</p>
              {firstPrice && (
                <div className="text-lg font-bold text-green-600">
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: firstPrice.currency_code.toUpperCase(),
                  }).format(firstPrice.amount / 100)}
                </div>
              )}
              <button className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
                View Details
              </button>
            </div>
          )
        })}
      </div>
      {productsList.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No products found. Make sure to run the seed script first.
        </div>
      )}
    </div>
  )
} 