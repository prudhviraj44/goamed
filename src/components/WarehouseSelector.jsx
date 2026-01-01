import { useState } from 'react';
import { useWarehouse } from '../context/WarehouseContext';

const WarehouseSelector = () => {
    const { selectedWarehouse, availableWarehouses, selectWarehouse } = useWarehouse();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg hover:shadow-md transition-all active:scale-[0.98]"
            >
                <div className="flex items-center gap-2">
                    <span className="text-xl">📍</span>
                    <div className="text-left">
                        <p className="text-xs text-gray-600">Supplying from</p>
                        <p className="font-semibold text-gray-900">{selectedWarehouse.name}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-primary-600 font-medium">
                        {selectedWarehouse.deliveryTime}
                    </span>
                    <span className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                        ▼
                    </span>
                </div>
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/20 z-40"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-slide-up">
                        {availableWarehouses.map((warehouse) => (
                            <button
                                key={warehouse.id}
                                onClick={() => {
                                    selectWarehouse(warehouse.id);
                                    setIsOpen(false);
                                }}
                                className={`w-full p-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 ${warehouse.id === selectedWarehouse.id ? 'bg-primary-50' : ''
                                    }`}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-900">{warehouse.name}</p>
                                        <p className="text-sm text-gray-600 mt-1">{warehouse.address}</p>
                                        <div className="flex items-center gap-3 mt-2">
                                            <span className="text-xs text-gray-500">📍 {warehouse.distance}</span>
                                            <span className="text-xs text-primary-600 font-medium">
                                                🕐 {warehouse.deliveryTime}
                                            </span>
                                        </div>
                                    </div>
                                    {warehouse.id === selectedWarehouse.id && (
                                        <span className="text-primary-600 text-xl">✓</span>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default WarehouseSelector;
