import { Link, useLocation } from 'react-router-dom';

const BottomNav = () => {
    const location = useLocation();

    const navItems = [
        { path: '/home', icon: '🏠', label: 'Home' },
        { path: '/orders', icon: '📦', label: 'Orders' },
        { path: '/inventory', icon: '📊', label: 'Inventory' },
        { path: '/account', icon: '👤', label: 'Account' }
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe z-50">
            <div className="max-w-lg mx-auto">
                <div className="flex items-center justify-around">
                    {navItems.map((item) => {
                        const isActive = location.pathname.startsWith(item.path);
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex-1 flex flex-col items-center py-2 px-3 tap-target transition-all duration-200 no-select ${isActive ? 'text-primary-600' : 'text-gray-500'
                                    }`}
                            >
                                <span className={`text-2xl mb-1 transition-transform duration-200 ${isActive ? 'scale-110' : 'scale-100'
                                    }`}>
                                    {item.icon}
                                </span>
                                <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''
                                    }`}>
                                    {item.label}
                                </span>
                                {isActive && (
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary-600 rounded-t-full" />
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
};

export default BottomNav;
