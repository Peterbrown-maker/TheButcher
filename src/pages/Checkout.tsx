import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/cart';
import { useAuth } from '@/context/auth';
import { useOrders } from '@/context/orders';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { QuantityControl } from '@/components/QuantityControl';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { createOrder } = useOrders();

  const [orderType, setOrderType] = useState<'collection' | 'dine-in'>('collection');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');
  const [scheduledTime, setScheduledTime] = useState('ASAP');
  const [notes, setNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!user) {
    return navigate('/login');
  }

  if (items.length === 0) {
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
          <p className="text-gray-600 text-lg">Your cart is empty</p>
        </div>
      </div>
    );
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const order = createOrder({
        userId: user.id,
        items,
        total,
        status: 'pending',
        orderType,
        scheduledTime,
        notes: notes || undefined,
        paymentMethod,
        customerName: user.name,
        customerPhone: user.phone,
        customerEmail: user.email,
      });

      clearCart();
      navigate(`/orders/${order.id}`);
    } catch (error) {
      console.error('Order creation failed:', error);
    } finally {
      setIsProcessing(false);
    }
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

        <div className="grid md:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow p-8 space-y-8">
              <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>

              <form onSubmit={handleSubmitOrder} className="space-y-8">
                {/* Customer Info */}
                <div>
                  <h2 className="text-xl font-bold mb-4 text-gray-900">Your Information</h2>
                  <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                    <p><span className="font-semibold">Name:</span> {user.name}</p>
                    <p><span className="font-semibold">Email:</span> {user.email}</p>
                    <p><span className="font-semibold">Phone:</span> {user.phone}</p>
                  </div>
                </div>

                {/* Order Type */}
                <div>
                  <h2 className="text-xl font-bold mb-4 text-gray-900">How will you receive your order?</h2>
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 transition"
                      style={{ borderColor: orderType === 'collection' ? '#ea580c' : undefined }}
                    >
                      <input
                        type="radio"
                        value="collection"
                        checked={orderType === 'collection'}
                        onChange={(e) => setOrderType(e.target.value as 'collection')}
                        className="w-5 h-5 text-orange-600"
                      />
                      <span className="ml-3 font-semibold text-gray-900">Collection at the restaurant</span>
                    </label>
                    <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 transition"
                      style={{ borderColor: orderType === 'dine-in' ? '#ea580c' : undefined }}
                    >
                      <input
                        type="radio"
                        value="dine-in"
                        checked={orderType === 'dine-in'}
                        onChange={(e) => setOrderType(e.target.value as 'dine-in')}
                        className="w-5 h-5 text-orange-600"
                      />
                      <span className="ml-3 font-semibold text-gray-900">Dine in at the restaurant</span>
                    </label>
                  </div>
                </div>

                {/* Timing */}
                <div>
                  <h2 className="text-xl font-bold mb-4 text-gray-900">When do you want your order?</h2>
                  <select
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="ASAP">As soon as possible</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="20:00">8:00 PM</option>
                  </select>
                </div>

                {/* Kitchen Notes */}
                <div>
                  <label htmlFor="notes" className="block text-lg font-bold mb-2 text-gray-900">
                    Special requests (optional)
                  </label>
                  <textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    rows={3}
                    placeholder="Any special requests? (allergies, preferences, etc.)"
                  />
                </div>

                {/* Payment */}
                <div>
                  <h2 className="text-xl font-bold mb-4 text-gray-900">Payment Method</h2>
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 transition"
                      style={{ borderColor: paymentMethod === 'cash' ? '#ea580c' : undefined }}
                    >
                      <input
                        type="radio"
                        value="cash"
                        checked={paymentMethod === 'cash'}
                        onChange={(e) => setPaymentMethod(e.target.value as 'cash')}
                        className="w-5 h-5 text-orange-600"
                      />
                      <span className="ml-3 font-semibold text-gray-900">Pay on {orderType === 'collection' ? 'collection' : 'arrival'}</span>
                    </label>
                    <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 transition"
                      style={{ borderColor: paymentMethod === 'card' ? '#ea580c' : undefined }}
                    >
                      <input
                        type="radio"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value as 'card')}
                        className="w-5 h-5 text-orange-600"
                      />
                      <span className="ml-3 font-semibold text-gray-900">Pay with card now (Demo)</span>
                    </label>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-900">
                      <strong>Demo Card:</strong> Enter any card details to proceed (not processed)
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition-colors"
                >
                  {isProcessing ? 'Processing...' : 'Place Order'}
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-lg shadow p-6 sticky top-4">
              <h2 className="text-xl font-bold mb-4 text-gray-900">Order Summary</h2>

              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={item.item.id}
                    className="flex justify-between items-start pb-4 border-b last:border-b-0"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">{item.item.name}</p>
                      <p className="text-sm text-gray-600">× {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-gray-900">
                      R{(parseFloat(item.item.price.replace('R', '')) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>R{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>R{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
