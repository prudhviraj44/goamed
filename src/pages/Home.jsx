import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import WarehouseSelector from '../components/WarehouseSelector';
import CreditCard from '../components/CreditCard';
import ProductCard from '../components/ProductCard';
import BottomNav from '../components/BottomNav';
import { categories, products } from '../data/mockData';
import { useWarehouse } from '../context/WarehouseContext';

const Home = () => {
    const navigate = useNavigate();
    const { selectedWarehouse } = useWarehouse();

    const handleAddToCart = (productId, quantity) => {
        console.log('Add to cart:', productId, quantity);
        // In real app, would use CartContext
    };

    const suggestedProducts = products.slice(0, 4);
    const stockAlerts = products.slice(4, 6);

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="gradient-primary text-white p-4 pt-safe">
                <div className="max-w-lg mx-auto space-y-4">
                    {/* Warehouse Selector */}
                    <WarehouseSelector />

                    {/* Delivery Banner */}
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                        <span>⚡</span>
                        <span>Delivery in {selectedWarehouse.deliveryTime}</span>
                    </div>

                    {/* Search Bar */}
                    <SearchBar />
                </div>
            </div>

            {/* Content */}
            <div className="max-w-lg mx-auto p-4 space-y-6">
                {/* Categories */}
                <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-3">Categories</h2>
                    <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => navigate(`/products?category=${category.id}`)}
                                className="flex-shrink-0 flex flex-col items-center gap-2 p-3 bg-white rounded-xl border border-gray-100 hover:border-primary-500 hover:shadow-md transition-all active:scale-95 min-w-[80px]"
                            >
                                <span className="text-3xl">{category.icon}</span>
                                <span className="text-xs font-medium text-gray-700 text-center">
                                    {category.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Credit Summary */}
                <CreditCard />

                {/* Quick Reorder */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-lg font-bold text-gray-900">Order Again</h2>
                        <button className="text-sm text-primary-600 font-medium">
                            View All →
                        </button>
                    </div>
                    <div className="space-y-3">
                        {suggestedProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={handleAddToCart}
                            />
                        ))}
                    </div>
                </div>

                {/* Stock Alerts */}
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl">⚠️</span>
                        <h2 className="text-lg font-bold text-gray-900">Running Low</h2>
                    </div>
                    <div className="space-y-3">
                        {stockAlerts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={handleAddToCart}
                            />
                        ))}
                    </div>
                </div>

                {/* Browse All */}
                <button
                    onClick={() => navigate('/products')}
                    className="w-full btn-secondary py-4 text-lg"
                >
                    Browse All Products →
                </button>
            </div>

            <BottomNav />
        </div>
    );
};

export default Home;
