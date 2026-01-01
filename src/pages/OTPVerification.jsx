import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const OTPVerification = () => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [resendTimer, setResendTimer] = useState(30);
    const inputRefs = useRef([]);
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const phoneNumber = location.state?.phoneNumber || '';

    useEffect(() => {
        if (!phoneNumber) {
            navigate('/login');
        }
    }, [phoneNumber, navigate]);

    useEffect(() => {
        if (resendTimer > 0) {
            const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [resendTimer]);

    const handleChange = (index, value) => {
        if (value.length > 1) {
            value = value.slice(-1);
        }

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError('');

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        // Auto-submit when all filled
        if (index === 5 && value) {
            const otpString = newOtp.join('');
            if (otpString.length === 6) {
                handleVerify(otpString);
            }
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = async (otpString = otp.join('')) => {
        setIsLoading(true);
        setError('');

        // Simulate API call
        setTimeout(() => {
            const result = login(phoneNumber, otpString);

            if (result.success) {
                if (result.user.kycStatus === 'approved') {
                    navigate('/home');
                } else {
                    navigate('/onboarding');
                }
            } else {
                setError('Invalid OTP. Please try again.');
                setOtp(['', '', '', '', '', '']);
                inputRefs.current[0]?.focus();
            }
            setIsLoading(false);
        }, 1000);
    };

    const handleResend = () => {
        setResendTimer(30);
        setOtp(['', '', '', '', '', '']);
        setError('');
        inputRefs.current[0]?.focus();
        // In production, call API to resend OTP
    };

    return (
        <div className="min-h-screen gradient-primary flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <button
                    onClick={() => navigate('/login')}
                    className="text-white/80 hover:text-white mb-6 flex items-center gap-2"
                >
                    ← Back
                </button>

                <div className="glass rounded-2xl p-6 shadow-2xl animate-slide-up">
                    <div className="text-center mb-6">
                        <div className="text-5xl mb-4">📱</div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Verify OTP</h2>
                        <p className="text-gray-600">
                            Enter the 6-digit code sent to<br />
                            <span className="font-semibold">+91 {phoneNumber}</span>
                        </p>
                    </div>

                    <div className="flex gap-2 justify-center mb-6">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                type="tel"
                                maxLength="1"
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                                autoFocus={index === 0}
                            />
                        ))}
                    </div>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm text-red-600 text-center">{error}</p>
                        </div>
                    )}

                    <button
                        onClick={() => handleVerify()}
                        disabled={otp.join('').length !== 6 || isLoading}
                        className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Verifying...' : 'Verify & Continue'}
                    </button>

                    <div className="mt-6 text-center">
                        {resendTimer > 0 ? (
                            <p className="text-sm text-gray-500">
                                Resend OTP in <span className="font-semibold text-primary-600">{resendTimer}s</span>
                            </p>
                        ) : (
                            <button
                                onClick={handleResend}
                                className="text-sm text-primary-600 font-semibold hover:text-primary-700"
                            >
                                Resend OTP
                            </button>
                        )}
                    </div>

                    <div className="mt-6 p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs text-blue-800 text-center">
                            💡 For demo, use OTP: <span className="font-bold">123456</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OTPVerification;
