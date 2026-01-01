import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Onboarding = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        businessName: '',
        ownerName: '',
        gstin: '',
        drugLicense: '',
        email: '',
        phone: '',
        address: '',
        pincode: '',
        city: '',
        state: ''
    });
    const navigate = useNavigate();
    const { updateProfile } = useAuth();

    const totalSteps = 4;

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleNext = () => {
        if (step < totalSteps) {
            setStep(step + 1);
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };

    const handleSubmit = () => {
        updateProfile({ ...formData, kycStatus: 'pending' });
        navigate('/pending-approval');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="gradient-primary text-white p-4 pt-safe">
                <div className="max-w-lg mx-auto">
                    <div className="flex items-center justify-between mb-4">
                        {step > 1 && (
                            <button onClick={handleBack} className="text-white/80 hover:text-white">
                                ← Back
                            </button>
                        )}
                        <div className="flex-1" />
                        <span className="text-sm">Step {step} of {totalSteps}</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-white/20 rounded-full h-2">
                        <div
                            className="bg-white h-full rounded-full transition-all duration-300"
                            style={{ width: `${(step / totalSteps) * 100}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-lg mx-auto p-4 pb-24">
                <div className="animate-fade-in">
                    {/* Step 1: Business Details */}
                    {step === 1 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">Business Details</h2>
                                <p className="text-gray-600">Tell us about your pharmacy</p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Pharmacy Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.businessName}
                                        onChange={(e) => handleChange('businessName', e.target.value)}
                                        placeholder="City Medical Store"
                                        className="input"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Owner Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.ownerName}
                                        onChange={(e) => handleChange('ownerName', e.target.value)}
                                        placeholder="Rajesh Kumar"
                                        className="input"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        GSTIN *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.gstin}
                                        onChange={(e) => handleChange('gstin', e.target.value.toUpperCase())}
                                        placeholder="30ABCDE1234F1Z5"
                                        className="input"
                                        maxLength="15"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Drug License Number *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.drugLicense}
                                        onChange={(e) => handleChange('drugLicense', e.target.value)}
                                        placeholder="DL-GOA-2024-12345"
                                        className="input"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => handleChange('email', e.target.value)}
                                        placeholder="pharmacy@example.com"
                                        className="input"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Contact Number *
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => handleChange('phone', e.target.value)}
                                        placeholder="9876543210"
                                        className="input"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Address & Zone */}
                    {step === 2 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">Address & Location</h2>
                                <p className="text-gray-600">Where is your pharmacy located?</p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Shop Address *
                                    </label>
                                    <textarea
                                        value={formData.address}
                                        onChange={(e) => handleChange('address', e.target.value)}
                                        placeholder="123, MG Road, Panjim"
                                        className="input min-h-[100px]"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Pincode *
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.pincode}
                                            onChange={(e) => handleChange('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                                            placeholder="403001"
                                            className="input"
                                            maxLength="6"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            City *
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.city}
                                            onChange={(e) => handleChange('city', e.target.value)}
                                            placeholder="Panjim"
                                            className="input"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        State *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.state}
                                        onChange={(e) => handleChange('state', e.target.value)}
                                        placeholder="Goa"
                                        className="input"
                                        required
                                    />
                                </div>

                                <div className="p-4 bg-blue-50 rounded-lg">
                                    <p className="text-sm text-blue-800">
                                        📍 Based on your pincode, you'll be assigned to the nearest warehouse zone
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Documents */}
                    {step === 3 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload Documents</h2>
                                <p className="text-gray-600">Required for verification</p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Drug License Certificate *
                                    </label>
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors cursor-pointer">
                                        <div className="text-4xl mb-2">📄</div>
                                        <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                                        <p className="text-xs text-gray-500 mt-1">PDF, JPG or PNG (max 5MB)</p>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        GST Certificate *
                                    </label>
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors cursor-pointer">
                                        <div className="text-4xl mb-2">📄</div>
                                        <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                                        <p className="text-xs text-gray-500 mt-1">PDF, JPG or PNG (max 5MB)</p>
                                    </div>
                                </div>

                                <div className="p-4 bg-amber-50 rounded-lg">
                                    <p className="text-sm text-amber-800">
                                        ⚠️ For demo purposes, document upload is simulated. In production, files would be uploaded to secure storage.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Review */}
                    {step === 4 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Submit</h2>
                                <p className="text-gray-600">Please verify your information</p>
                            </div>

                            <div className="space-y-4">
                                <div className="card">
                                    <h3 className="font-semibold text-gray-900 mb-3">Business Details</h3>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Pharmacy Name:</span>
                                            <span className="font-medium">{formData.businessName}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Owner:</span>
                                            <span className="font-medium">{formData.ownerName}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">GSTIN:</span>
                                            <span className="font-medium">{formData.gstin}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Drug License:</span>
                                            <span className="font-medium">{formData.drugLicense}</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setStep(1)}
                                        className="text-sm text-primary-600 font-medium mt-3"
                                    >
                                        Edit →
                                    </button>
                                </div>

                                <div className="card">
                                    <h3 className="font-semibold text-gray-900 mb-3">Address</h3>
                                    <div className="space-y-2 text-sm">
                                        <p className="text-gray-600">{formData.address}</p>
                                        <p className="text-gray-600">{formData.city}, {formData.state} - {formData.pincode}</p>
                                    </div>
                                    <button
                                        onClick={() => setStep(2)}
                                        className="text-sm text-primary-600 font-medium mt-3"
                                    >
                                        Edit →
                                    </button>
                                </div>

                                <div className="p-4 bg-green-50 rounded-lg">
                                    <p className="text-sm text-green-800">
                                        ✅ All required documents uploaded
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Fixed Bottom Button */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 pb-safe">
                <div className="max-w-lg mx-auto">
                    {step < totalSteps ? (
                        <button
                            onClick={handleNext}
                            className="btn-primary w-full py-4 text-lg"
                        >
                            Continue
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            className="btn-primary w-full py-4 text-lg"
                        >
                            Submit for Approval
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
