import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { useAuth } from '../context/AuthContext';

const Account = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const menuItems = [
        { icon: '🏢', label: 'Business Profile', path: '/account/profile' },
        { icon: '✅', label: 'KYC Status', badge: user?.kycStatus, path: '/account/kyc' },
        { icon: '📍', label: 'Warehouse Zone', path: '/account/warehouse' },
        { icon: '💳', label: 'Credit Details', path: '/account/credit' },
        { icon: '📄', label: 'GST & Legal Info', path: '/account/legal' },
        { icon: '❓', label: 'Help & Support', path: '/account/support' }
    ];

    const handleLogout = () => {
        if (confirm('Are you sure you want to logout?')) {
            logout();
            navigate('/login');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="gradient-primary text-white p-6 pt-safe">
                <div className="max-w-lg mx-auto">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                            {user?.businessName?.[0] || '🏪'}
                        </div>
                        <div>
                            <h1 className="text-xl font-bold">{user?.businessName || 'Business Name'}</h1>
                            <p className="text-white/80 text-sm">{user?.ownerName || 'Owner Name'}</p>
                            <p className="text-white/60 text-xs mt-1">{user?.phoneNumber}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Menu Items */}
            <div className="max-w-lg mx-auto p-4 space-y-3">
                {menuItems.map((item) => (
                    <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        className="w-full card-hover flex items-center justify-between"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">{item.icon}</span>
                            <span className="font-medium text-gray-900">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            {item.badge && (
                                <span className={`badge ${item.badge === 'approved' ? 'badge-success' :
                                        item.badge === 'pending' ? 'badge-warning' :
                                            'badge-error'
                                    }`}>
                                    {item.badge}
                                </span>
                            )}
                            <span className="text-gray-400">→</span>
                        </div>
                    </button>
                ))}

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="w-full card hover:bg-red-50 hover:border-red-200 flex items-center justify-center gap-2 text-red-600 font-medium"
                >
                    <span className="text-xl">🚪</span>
                    <span>Logout</span>
                </button>
            </div>

            {/* App Info */}
            <div className="max-w-lg mx-auto px-4 py-6 text-center text-gray-500 text-sm">
                <p>GoaMed v1.0.0</p>
                <p className="mt-1">B2B Medicine Platform</p>
            </div>

            <BottomNav />
        </div>
    );
};

export default Account;
