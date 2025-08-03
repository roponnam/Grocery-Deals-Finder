import React, { useState, useEffect } from 'react';
import { MapPin, Store, Tag, Search, DollarSign, Loader2, AlertCircle } from 'lucide-react'; // Added AlertCircle icon

// Define TypeScript interfaces for better type safety
interface Product {
  id: string;
  name: string;
  category: string;
  prices: { [storeId: string]: number }; // Map store ID to price
}

interface StoreInfo {
  id: string;
  name: string;
  location: string; // Simplified location for mock data
}

const App: React.FC = () => {
  // State for user's selected location
  const [selectedLocation, setSelectedLocation] = useState<string>('Downtown');
  // State for the list of available stores based on location
  const [availableStores, setAvailableStores] = useState<StoreInfo[]>([]);
  // State for the currently selected store filter
  const [selectedStoreId, setSelectedStoreId] = useState<string>('all');
  // State for the search query
  const [searchQuery, setSearchQuery] = useState<string>('');
  // State for the products to display after filtering/searching
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  // State to manage loading status
  const [isLoading, setIsLoading] = useState<boolean>(true);
  // State to manage API errors
  const [error, setError] = useState<string | null>(null);

  // --- Backend API Mock Data (for initial testing without a real backend) ---
  // In a real app, this data would come from your backend API
  const backendMockStores: StoreInfo[] = [
    { id: 'store-a', name: 'FreshMart', location: 'Downtown' },
    { id: 'store-b', name: 'MegaGrocer', location: 'Suburbia' },
    { id: 'store-c', name: 'Local Eats', location: 'Downtown' },
    { id: 'store-d', name: 'Budget Foods', location: 'Suburbia' },
  ];

  const backendMockProducts: Product[] = [
    { id: 'prod-1', name: 'Organic Apples (1lb)', category: 'Produce', prices: { 'store-a': 2.99, 'store-b': 3.29, 'store-c': 2.79, 'store-d': 3.09 } },
    { id: 'prod-2', name: 'Milk (Gallon)', category: 'Dairy', prices: { 'store-a': 3.49, 'store-b': 3.19, 'store-c': 3.59, 'store-d': 3.29 } },
    { id: 'prod-3', name: 'Whole Wheat Bread', category: 'Bakery', prices: { 'store-a': 2.29, 'store-b': 2.49, 'store-c': 2.19, 'store-d': 2.39 } },
    { id: 'prod-4', name: 'Chicken Breast (1lb)', category: 'Meat', prices: { 'store-a': 5.99, 'store-b': 5.79, 'store-c': 6.19, 'store-d': 5.89 } },
    { id: 'prod-5', name: 'Coffee Beans (12oz)', category: 'Pantry', prices: { 'store-a': 8.99, 'store-b': 9.29, 'store-c': 8.79, 'store-d': 9.09 } },
    { id: 'prod-6', name: 'Cereal (Family Size)', category: 'Pantry', prices: { 'store-a': 4.79, 'store-b': 4.59, 'store-c': 4.89, 'store-d': 4.69 } },
    { id: 'prod-7', name: 'Dish Soap', category: 'Household', prices: { 'store-a': 3.19, 'store-b': 3.09, 'store-c': 3.29, 'store-d': 3.15 } },
    { id: 'prod-8', name: 'Toothpaste', category: 'Personal Care', prices: { 'store-a': 2.50, 'store-b': 2.45, 'store-c': 2.60, 'store-d': 2.55 } },
    { id: 'prod-9', name: 'Bananas (bunch)', category: 'Produce', prices: { 'store-a': 0.79, 'store-b': 0.89, 'store-c': 0.75 } },
    { id: 'prod-10', name: 'Ground Beef (1lb)', category: 'Meat', prices: { 'store-b': 4.99, 'store-d': 4.89 } },
    { id: 'prod-11', name: 'Orange Juice (Half Gallon)', category: 'Beverages', prices: { 'store-a': 3.00, 'store-c': 2.85, 'store-d': 3.10 } },
  ];
  // --- END Backend API Mock Data ---


  // Effect to fetch stores based on selected location from backend API
  useEffect(() => {
    const fetchStores = async () => {
      setIsLoading(true);
      setError(null); // Clear previous errors
      try {
        // In a real app, this would be a fetch call to your backend:
        // const response = await fetch(`/api/stores?location=${selectedLocation}`);
        // const data = await response.json();
        // setAvailableStores(data.stores); // Assuming backend returns { stores: [...] }

        // --- SIMULATED BACKEND CALL FOR STORES ---
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
        const data = {
          stores: backendMockStores.filter(
            (store) => selectedLocation === 'All' || store.location === selectedLocation
          ),
        };
        setAvailableStores(data.stores);
        // Reset selected store filter if the current one is no longer available
        if (!data.stores.some(store => store.id === selectedStoreId) && selectedStoreId !== 'all') {
          setSelectedStoreId('all');
        }
        // --- END SIMULATED BACKEND CALL ---

      } catch (err) {
        console.error("Failed to fetch stores:", err);
        setError("Failed to load stores. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchStores();
  }, [selectedLocation, selectedStoreId]); // selectedStoreId in dependency array to reset filter if store becomes unavailable

  // Effect to fetch and filter products based on selected store and search query from backend API
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null); // Clear previous errors
      try {
        // In a real app, this would be a fetch call to your backend:
        // const response = await fetch(`/api/products?location=${selectedLocation}&storeId=${selectedStoreId}&query=${searchQuery}`);
        // const data = await response.json();
        // setDisplayedProducts(data.products); // Assuming backend returns { products: [...] }

        // --- SIMULATED BACKEND CALL FOR PRODUCTS ---
        await new Promise(resolve => setTimeout(resolve, 300)); // Simulate network delay
        let filtered = backendMockProducts;

        if (selectedStoreId !== 'all') {
          filtered = filtered.filter(product => product.prices[selectedStoreId] !== undefined);
        }

        if (searchQuery) {
          const lowerCaseQuery = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (product) =>
              product.name.toLowerCase().includes(lowerCaseQuery) ||
              product.category.toLowerCase().includes(lowerCaseQuery)
          );
        }
        setDisplayedProducts(filtered);
        // --- END SIMULATED BACKEND CALL ---

      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Failed to load products. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [selectedLocation, selectedStoreId, searchQuery]); // Dependencies for product fetching

  // Function to find the best deal for a product across all available stores
  const getBestDeal = (product: Product): { storeId: string; price: number } | null => {
    let bestPrice: number | null = null;
    let bestStoreId: string | null = null;

    availableStores.forEach(store => {
      const price = product.prices[store.id];
      if (price !== undefined) {
        if (bestPrice === null || price < bestPrice) {
          bestPrice = price;
          bestStoreId = store.id;
        }
        // If prices are equal, prefer the store that comes first in the list (arbitrary tie-breaker)
        else if (price === bestPrice && bestStoreId === null) {
          bestStoreId = store.id;
        }
      }
    });

    return bestPrice !== null && bestStoreId !== null ? { storeId: bestStoreId, price: bestPrice } : null;
  };

  return (
    <div
      className="min-h-screen bg-gray-50 font-sans text-gray-800 bg-cover bg-fixed bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c2193b8277?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
    >
      <div className="container mx-auto p-4 sm:p-6 lg:p-8 bg-white bg-opacity-90 rounded-lg shadow-xl my-8">
        {/* Header */}
        <header className="bg-indigo-600 text-white rounded-lg shadow-md p-6 mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 flex items-center justify-center">
            <DollarSign className="mr-3" size={36} /> Grocery Deals Finder
          </h1>
          <p className="text-lg">Find the best prices on your favorite products!</p>
        </header>

        {/* Filters Section */}
        <section className="bg-white rounded-lg shadow-md p-6 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Location Selector */}
          <div>
            <label htmlFor="location-select" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <MapPin className="mr-2" size={18} /> Select Location
            </label>
            <select
              id="location-select"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md shadow-sm"
              value={selectedLocation}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedLocation(e.target.value)}
              disabled={isLoading}
            >
              <option value="All">All Locations (Simulated)</option>
              <option value="Downtown">Downtown</option>
              <option value="Suburbia">Suburbia</option>
            </select>
          </div>

          {/* Store Filter */}
          <div>
            <label htmlFor="store-select" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <Store className="mr-2" size={18} /> Filter by Store
            </label>
            <select
              id="store-select"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md shadow-sm"
              value={selectedStoreId}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedStoreId(e.target.value)}
              disabled={isLoading}
            >
              <option value="all">All Stores</option>
              {availableStores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name} ({store.location})
                </option>
              ))}
            </select>
          </div>

          {/* Search Bar */}
          <div>
            <label htmlFor="search-input" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <Search className="mr-2" size={18} /> Search Products
            </label>
            <input
              type="text"
              id="search-input"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="e.g., Apples, Milk, Bread"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </section>

        {/* Error Display */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-8" role="alert">
            <strong className="font-bold mr-2"><AlertCircle className="inline-block" size={20} /> Error:</strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {/* Product List */}
        <section className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center">
            <Tag className="mr-2" size={24} /> Product Deals
          </h2>
          {isLoading ? (
            <div className="flex justify-center items-center py-10">
              <Loader2 className="animate-spin mr-3 text-indigo-600" size={32} />
              <p className="text-lg text-gray-600">Loading deals...</p>
            </div>
          ) : displayedProducts.length === 0 ? (
            <p className="text-center text-gray-600 text-lg py-10">No products found matching your criteria.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayedProducts.map((product) => {
                const currentPrice = selectedStoreId !== 'all' ? product.prices[selectedStoreId] : null;
                const bestDeal = getBestDeal(product);
                const isBestDeal = bestDeal && selectedStoreId !== 'all' && bestDeal.storeId === selectedStoreId;

                return (
                  <div key={product.id} className="bg-gray-50 rounded-lg p-5 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                      <p className="text-sm text-gray-500 mb-3">{product.category}</p>
                    </div>
                    <div className="mt-auto">
                      {selectedStoreId !== 'all' && currentPrice !== undefined && currentPrice !== null ? (
                        <p className="text-xl font-bold text-indigo-700">
                          ${currentPrice.toFixed(2)}{' '}
                          {isBestDeal && <span className="text-green-600 text-sm font-medium">(Best Deal!)</span>}
                        </p>
                      ) : (
                        bestDeal && (
                          <p className="text-xl font-bold text-indigo-700">
                            ${bestDeal.price.toFixed(2)}{' '}
                            <span className="text-gray-600 text-sm font-normal">at {availableStores.find(s => s.id === bestDeal.storeId)?.name}</span>
                          </p>
                        )
                      )}
                      {!bestDeal && <p className="text-gray-500">Price not available in selected stores</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10 p-4">
          <p>&copy; {new Date().getFullYear()} Grocery Deals Finder. All rights reserved.</p>
          <p className="mt-1">Data is simulated for demonstration purposes.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;