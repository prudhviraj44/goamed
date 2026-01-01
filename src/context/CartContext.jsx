import React, { createContext, useContext, useState, useEffect } from 'react';
import { products } from '../data/mockData';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        // Load cart from localStorage
        const savedCart = localStorage.getItem('goamed_cart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    useEffect(() => {
        // Save cart to localStorage whenever it changes
        localStorage.setItem('goamed_cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (productId, quantity = 1, batchNo = null) => {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        // Auto-select earliest expiry batch if not specified (FEFO)
        const selectedBatch = batchNo || product.batches[0].batchNo;

        const existingItem = cartItems.find(
            item => item.productId === productId && item.batchNo === selectedBatch
        );

        if (existingItem) {
            setCartItems(cartItems.map(item =>
                item.productId === productId && item.batchNo === selectedBatch
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            ));
        } else {
            setCartItems([...cartItems, {
                productId,
                batchNo: selectedBatch,
                quantity,
                price: product.distributorPrice
            }]);
        }
    };

    const removeFromCart = (productId, batchNo) => {
        setCartItems(cartItems.filter(
            item => !(item.productId === productId && item.batchNo === batchNo)
        ));
    };

    const updateQuantity = (productId, batchNo, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId, batchNo);
            return;
        }

        setCartItems(cartItems.map(item =>
            item.productId === productId && item.batchNo === batchNo
                ? { ...item, quantity }
                : item
        ));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartTotal = () => {
        const subtotal = cartItems.reduce((sum, item) => {
            const product = products.find(p => p.id === item.productId);
            return sum + (product.distributorPrice * item.quantity);
        }, 0);

        // Calculate GST
        const gstBreakdown = cartItems.reduce((acc, item) => {
            const product = products.find(p => p.id === item.productId);
            const itemTotal = product.distributorPrice * item.quantity;
            const gstAmount = (itemTotal * product.gst) / 100;

            if (!acc[product.gst]) {
                acc[product.gst] = 0;
            }
            acc[product.gst] += gstAmount;

            return acc;
        }, {});

        const totalGst = Object.values(gstBreakdown).reduce((sum, val) => sum + val, 0);
        const total = subtotal + totalGst;

        return {
            subtotal: subtotal.toFixed(2),
            gstBreakdown,
            totalGst: totalGst.toFixed(2),
            total: total.toFixed(2),
            itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0)
        };
    };

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
