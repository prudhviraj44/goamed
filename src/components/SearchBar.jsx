import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ placeholder = "Search medicines, brands, SKUs..." }) => {
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/products?search=${encodeURIComponent(query)}`);
        }
    };

    return (
        <form onSubmit={handleSearch} className="relative">
            <div className={`relative transition-all duration-200 ${isFocused ? 'scale-[1.02]' : 'scale-100'
                }`}>
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">
                    🔍
                </span>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder={placeholder}
                    className={`w-full pl-12 pr-4 py-4 rounded-xl border-2 transition-all duration-200 outline-none ${isFocused
                            ? 'border-primary-500 bg-white shadow-lg'
                            : 'border-gray-200 bg-gray-50'
                        }`}
                />
                {query && (
                    <button
                        type="button"
                        onClick={() => setQuery('')}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        ✕
                    </button>
                )}
            </div>
        </form>
    );
};

export default SearchBar;
