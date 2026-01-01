import React, { createContext, useContext, useState, useEffect } from 'react';
import { warehouses } from '../data/mockData';

const WarehouseContext = createContext();

export const useWarehouse = () => {
    const context = useContext(WarehouseContext);
    if (!context) {
        throw new Error('useWarehouse must be used within WarehouseProvider');
    }
    return context;
};

export const WarehouseProvider = ({ children }) => {
    const [selectedWarehouse, setSelectedWarehouse] = useState(warehouses[0]);
    const [availableWarehouses] = useState(warehouses);

    useEffect(() => {
        const savedWarehouse = localStorage.getItem('goamed_warehouse');
        if (savedWarehouse) {
            const warehouse = warehouses.find(w => w.id === savedWarehouse);
            if (warehouse) {
                setSelectedWarehouse(warehouse);
            }
        }
    }, []);

    const selectWarehouse = (warehouseId) => {
        const warehouse = warehouses.find(w => w.id === warehouseId);
        if (warehouse) {
            setSelectedWarehouse(warehouse);
            localStorage.setItem('goamed_warehouse', warehouseId);
        }
    };

    const value = {
        selectedWarehouse,
        availableWarehouses,
        selectWarehouse
    };

    return <WarehouseContext.Provider value={value}>{children}</WarehouseContext.Provider>;
};
