import ProductList from '../components/ProductList'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">
            My Medusa Store (No API Keys Required)
          </h1>
          <p className="text-gray-600 mt-2">
            This store uses a custom client that bypasses API key requirements for development.
          </p>
        </div>
      </header>
      
      <main>
        <ProductList />
      </main>
      
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600">
          <p>Development Mode - API Keys Disabled</p>
        </div>
      </footer>
    </div>
  )
} 