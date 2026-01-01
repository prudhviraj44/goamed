import BottomNav from '../components/BottomNav';

const Inventory = () => {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-4 pt-safe sticky top-0 z-40">
                <div className="max-w-lg mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-lg mx-auto p-4">
                <div className="text-center py-12">
                    <div className="text-6xl mb-4">📊</div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Inventory Management
                    </h3>
                    <p className="text-gray-600 mb-6">
                        Track your frequently ordered medicines and purchase history
                    </p>
                    <div className="card text-left">
                        <h4 className="font-semibold text-gray-900 mb-2">Coming Soon:</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>• My Inventory Snapshot</li>
                            <li>• Low Stock Alerts</li>
                            <li>• Order-Based Inventory Records</li>
                            <li>• Purchase History Analytics</li>
                            <li>• Export to Excel</li>
                        </ul>
                    </div>
                </div>
            </div>

            <BottomNav />
        </div>
    );
};

export default Inventory;
