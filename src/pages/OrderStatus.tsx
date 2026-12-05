import { useParams, useNavigate } from 'react-router-dom';
import { useOrders } from '@/context/orders';
import { useAuth } from '@/context/auth';
import { ArrowLeft, Clock, CheckCircle, Package } from 'lucide-react';
import { useEffect } from 'react';

export default function OrderStatus() {
  const { id } = useParams<{ id: string }>();
  const { getOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  if (!id) {
    navigate('/');
    return null;
  }

  const order = getOrder(id);

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-orange-600 font-semibold mb-8"
        >
          <ArrowLeft size={20} />
          Back to menu
        </button>
        <div className="text-center py-16">
          <p className="text-gray-600 text-lg">Order not found</p>
        </div>
      </div>
    );
  }

  const statusSteps = [
    { key: 'pending', label: 'Order Received', icon: Clock },
    { key: 'confirmed', label: 'Confirmed', icon: CheckCircle },
    { key: 'preparing', label: 'Preparing', icon: Package },
    { key: 'ready', label: 'Ready', icon: CheckCircle },
    { key: 'completed', label: 'Completed', icon: CheckCircle },
  ];

  const currentStepIndex = statusSteps.findIndex((step) => step.key === order.status);

  const getStatusColor = (key: string) => {
    if (key === 'pending') return 'bg-gray-300';
    if (key === 'cancelled') return 'bg-red-500';
    if (currentStepIndex >= statusSteps.findIndex((s) => s.key === key)) {
      return 'bg-green-500';
    }
    return 'bg-gray-300';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-orange-600 font-semibold mb-8"
        >
          <ArrowLeft size={20} />
          Back to menu
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Order #{order.id.slice(-6).toUpperCase()}</h1>
            <p className="text-gray-600">
              Placed on {new Date(order.createdAt).toLocaleDateString('en-ZA', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>

          {/* Status Progress */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              {statusSteps.map((step, index) => {
                const StepIcon = step.icon;
                return (
                  <div key={step.key} className="flex flex-col items-center flex-1">
                    <div className={`w-10 h-10 rounded-full ${getStatusColor(step.key)} text-white flex items-center justify-center mb-2`}>
                      <StepIcon size={20} />
                    </div>
                    <p className="text-xs font-semibold text-gray-700 text-center">{step.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-500"
                style={{
                  width: `${((currentStepIndex + 1) / statusSteps.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Status Message */}
          <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg mb-8">
            <p className="text-lg font-semibold text-blue-900 capitalize">
              {order.status === 'pending' && '✓ Your order has been received!'}
              {order.status === 'confirmed' && '✓ Your order is confirmed!'}
              {order.status === 'preparing' && '🍳 We are preparing your delicious meal...'}
              {order.status === 'ready' && '✓ Your order is ready!'}
              {order.status === 'completed' && '✓ Enjoy your meal!'}
            </p>
          </div>

          {/* Order Details */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="font-bold text-lg mb-4 text-gray-900">Order Details</h2>
              <div className="space-y-2 text-sm text-gray-700">
                <p><span className="font-semibold">Type:</span> {order.orderType === 'collection' ? 'Collection' : 'Dine In'}</p>
                <p><span className="font-semibold">Scheduled:</span> {order.scheduledTime}</p>
                <p><span className="font-semibold">Payment:</span> {order.paymentMethod === 'cash' ? 'On collection' : 'Paid by card'}</p>
                {order.notes && <p><span className="font-semibold">Notes:</span> {order.notes}</p>}
              </div>
            </div>

            <div>
              <h2 className="font-bold text-lg mb-4 text-gray-900">Items</h2>
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.item.id} className="flex justify-between text-sm">
                    <span>{item.item.name} × {item.quantity}</span>
                    <span>R{(parseFloat(item.item.price.replace('R', '')) * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t pt-2 font-bold">
                  <div className="flex justify-between">
                    <span>Total</span>
                    <span>R{order.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-700">
            <p><span className="font-semibold">Customer:</span> {order.customerName}</p>
            <p><span className="font-semibold">Phone:</span> {order.customerPhone}</p>
            <p><span className="font-semibold">Email:</span> {order.customerEmail}</p>
          </div>
        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg transition-colors"
        >
          Back to Menu
        </button>
      </div>
    </div>
  );
}
