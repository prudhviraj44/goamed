import { useAuth } from '../context/AuthContext';

const CreditCard = () => {
    const { user } = useAuth();

    if (!user) return null;

    const availableCredit = user.creditLimit - user.creditUsed;
    const creditUsagePercent = (user.creditUsed / user.creditLimit) * 100;
    const outstandingPercent = (user.outstandingAmount / user.creditLimit) * 100;

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <div className="card gradient-primary text-white shadow-lg shadow-primary-500/30">
            <div className="flex items-start justify-between mb-4">
                <div>
                    <p className="text-white/80 text-sm font-medium">Available Credit</p>
                    <p className="text-3xl font-bold mt-1">
                        {formatCurrency(availableCredit)}
                    </p>
                </div>
                <div className="text-3xl">💳</div>
            </div>

            <div className="space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-white/80">Credit Limit</span>
                    <span className="font-semibold">{formatCurrency(user.creditLimit)}</span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-white/80">Used</span>
                    <span className="font-semibold">{formatCurrency(user.creditUsed)}</span>
                </div>

                <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                    <div
                        className="bg-white h-full rounded-full transition-all duration-500"
                        style={{ width: `${creditUsagePercent}%` }}
                    />
                </div>

                <div className="pt-3 border-t border-white/20">
                    <div className="flex justify-between text-sm">
                        <span className="text-white/80">Outstanding</span>
                        <span className="font-semibold text-amber-200">
                            {formatCurrency(user.outstandingAmount)}
                        </span>
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                        <span className="text-white/70">Next Due Date</span>
                        <span className="text-white/90">{formatDate(user.nextDueDate)}</span>
                    </div>
                </div>

                <button className="w-full mt-2 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-all active:scale-95">
                    View Statements →
                </button>
            </div>
        </div>
    );
};

export default CreditCard;
