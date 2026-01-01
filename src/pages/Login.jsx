import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (phoneNumber.length === 10) {
            setIsLoading(true);
            // Simulate API call
            setTimeout(() => {
                navigate('/otp', { state: { phoneNumber } });
            }, 500);
        }
    };

    return (
        <div className="min-h-screen gradient-primary flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Logo/Brand */}
                <div className="text-center mb-8 animate-fade-in">
                    <div className="text-6xl mb-4">💊</div>
                    <h1 className="text-4xl font-bold text-white mb-2">GoaMed</h1>
                    <p className="text-white/80 text-lg">B2B Medicine Platform</p>
                </div>

                {/* Login Card */}
                <div className="glass rounded-2xl p-6 shadow-2xl animate-slide-up">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
                    <p className="text-gray-600 mb-6">Enter your mobile number to continue</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Mobile Number
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                                    +91
                                </span>
                                <input
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                    placeholder="9876543210"
                                    className="input pl-14"
                                    maxLength="10"
                                    required
                                />
                            </div>
                            {phoneNumber.length > 0 && phoneNumber.length < 10 && (
                                <p className="text-xs text-red-500 mt-1">
                                    Please enter a valid 10-digit mobile number
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={phoneNumber.length !== 10 || isLoading}
                            className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Please wait...' : 'Get OTP'}
                        </button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-xs text-gray-500 text-center">
                            By continuing, you agree to our Terms of Service and Privacy Policy
                        </p>
                    </div>
                </div>

                <div className="mt-6 text-center text-white/60 text-sm">
                    <p>New to GoaMed? You'll be guided through onboarding after OTP verification.</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
