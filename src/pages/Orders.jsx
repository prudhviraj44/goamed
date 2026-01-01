import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { mockOrders } from '../data/mockData';

const Orders = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('active');

    const activeOrders = mockOrders.filter(o =>
        ['placed', 'approved', 'packed', 'out_for_delivery'].includes(o.status)
    );
    const completedOrders = mockOrders.filter(o => o.status === 'delivered');

    const getStatusBadge = (status) => {
        const badges = {
            placed: { class: 'badge-info', text: 'Placed' },
            approved: { class: 'badge-info', text: 'Approved' },
            packed: { class: 'badge-warning', text: 'Packed' },
            out_for_delivery: { class: 'badge-warning', text: 'Out for Delivery' },
            delivered: { class: 'badge-success', text: 'Delivered' },
            cancelled: { class: 'badge-error', text: 'Cancelled' }
        };
        return badges[status] || badges.placed;
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 2
        }).format(amount);
    };

    const ordersToShow = activeTab === 'active' ? activeOrders : completedOrders;

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-4 pt-safe sticky top-0 z-40">
                <div className="max-w-lg mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Orders</h1>

                    {/* Tabs */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setActiveTab('active')}
                            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${activeTab === 'active'
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Active ({activeOrders.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('completed')}
                            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${activeTab === 'completed'
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Completed ({completedOrders.length})
                        </button>
                    </div>
                </div>
            </div>

            {/* Orders List */}
            <div className="max-w-lg mx-auto p-4 space-y-3">
                {ordersToShow.length > 0 ? (
                    ordersToShow.map((order) => {
                        const badge = getStatusBadge(order.status);
                        return (
                            <div
                                key={order.id}
                                onClick={() => navigate(`/orders/${order.id}`)}
                                className="card-hover"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <p className="font-semibold text-gray-900">Order #{order.id}</p>
                                        <p className="text-sm text-gray-600">{formatDate(order.orderDate)}</p>
                                    </div>
                                    <span className={`badge ${badge.class}`}>{badge.text}</span>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                    <span>📍</span>
                                    <span>{order.warehouseName}</span>
                                </div>

                                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                    <div>
                                        <p className="text-xs text-gray-500">Total Amount</p>
                                        <p className="text-lg font-bold text-gray-900">
                                            {formatCurrency(order.total)}
                                        </p>
                                    </div>

                                    {order.status === 'out_for_delivery' && (
                                        <div className="text-right">
                                            <p className="text-xs text-gray-500">Delivery Agent</p>
                                            <p className="text-sm font-medium text-gray-900">{order.deliveryAgent}</p>
                                        </div>
                                    )}

                                    <span className="text-primary-600">→</span>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">📦</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            No {activeTab} orders
                        </h3>
                        <p className="text-gray-600 mb-6">
                            {activeTab === 'active'
                                ? 'Your active orders will appear here'
                                : 'Your completed orders will appear here'}
                        </p>
                        {activeTab === 'active' && (
                            <button
                                onClick={() => navigate('/home')}
                                className="btn-primary"
                            >
                                Start Shopping
                            </button>
                        )}
                    </div>
                )}
            </div>

            <BottomNav />
        </div>
    );
};

export default Orders;
