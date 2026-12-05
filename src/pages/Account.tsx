import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/auth';
import { useOrders } from '@/context/orders';
import { ArrowLeft, LogOut } from 'lucide-react';

export default function Account() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { getUserOrders } = useOrders();

  if (!user) {
    navigate('/login');
    return null;
  }

  const userOrders = getUserOrders(user.id);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-orange-600 font-semibold mb-8"
        >
          <ArrowLeft size={20} />
          Back to menu
        </button>

        {/* User Info */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
              <div className="space-y-1 text-gray-600">
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
                <p>Member ID: {user.id}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>

        {/* Order History */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Your Orders</h2>

          {userOrders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 text-lg mb-4">You haven't placed any orders yet</p>
              <button
                onClick={() => navigate('/')}
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
              >
                Start Ordering
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {userOrders.map((order) => (
                <div
                  key={order.id}
                  onClick={() => navigate(`/orders/${order.id}`)}
                  className="p-6 border border-gray-200 rounded-lg hover:border-orange-500 cursor-pointer transition-colors"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">Order #{order.id.slice(-6).toUpperCase()}</h3>
                      <p className="text-sm text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString('en-ZA', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-gray-900">R{order.total.toFixed(2)}</p>
                      <p className={`text-sm font-semibold capitalize ${
                        order.status === 'completed' ? 'text-green-600' :
                        order.status === 'cancelled' ? 'text-red-600' :
                        'text-blue-600'
                      }`}>
                        {order.status}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span>{order.orderType === 'collection' ? '🏪 Collection' : '🍽️ Dine In'}</span>
                    <span>⏰ {order.scheduledTime}</span>
                    <span>💳 {order.paymentMethod === 'cash' ? 'Cash' : 'Card'}</span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-700">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''} •
                      {' '}
                      <span className="font-semibold">
                        {order.items.map((item) => item.item.name).join(', ')}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
