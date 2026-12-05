<<<<<<< HEAD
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
=======
import { Link, useParams, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ChefHat, CircleCheckBig, ClipboardList, PartyPopper, RotateCcw, XCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth";
import { ORDER_STEPS, orderStepIndex, useNow, useOrders } from "@/context/orders";
import { BRAND, DIRECTIONS_URL, formatPrice } from "@/data/butcher";
import { describeFulfilment, describePayment, describeWhen, useReorder } from "@/lib/order-helpers";
import { cn } from "@/lib/utils";

const STEP_ICONS = [ClipboardList, ChefHat, CircleCheckBig, PartyPopper];

const OrderStatus = () => {
  const { id = "" } = useParams();
  const [params] = useSearchParams();
  const { user } = useAuth();
  const { get, cancel } = useOrders();
  const reorder = useReorder();
  const now = useNow(3000);

  const order = get(id);
  const mine = order && user && order.userId === user.id;

  if (!mine) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <main className="pt-36 pb-24 container mx-auto px-4 text-center max-w-md">
          <h1 className="font-heading font-bold text-3xl text-foreground mb-3">Order not found</h1>
          <p className="text-muted-foreground mb-8">We couldn't find that order on your account.</p>
          <Button variant="hero" asChild>
            <Link to="/account">Your Orders</Link>
          </Button>
        </main>
        <Footer />
>>>>>>> 75cd753872a2616b6703381ac66cf69e23ac0062
      </div>
    );
  }

<<<<<<< HEAD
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
=======
  const step = orderStepIndex(order, now);
  const cancelled = step === -1;
  const justPlaced = params.get("placed") === "1";

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          {justPlaced && !cancelled && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-primary text-primary-foreground p-6 mb-8 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <Check size={26} />
              </div>
              <div>
                <p className="font-heading font-bold text-xl">Thank you, {order.contact.name.split(" ")[0]}! Your order is in.</p>
                <p className="text-primary-foreground/85 text-sm">
                  We'll start preparing it {order.readyFor === "asap" ? "right away" : "in time for " + describeWhen(order).toLowerCase()}.
                </p>
              </div>
            </motion.div>
          )}

          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm text-muted-foreground">Order</p>
              <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground">#{order.id}</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Placed {new Date(order.createdAt).toLocaleString("en-ZA", { dateStyle: "medium", timeStyle: "short" })}
              </p>
            </div>
            <Link to="/account" className="text-sm font-semibold text-primary hover:underline">
              All your orders
            </Link>
          </div>

          {/* Tracker */}
          <section className="rounded-2xl border border-border p-6 md:p-8 mb-6">
            {cancelled ? (
              <div className="flex items-center gap-3 text-foreground">
                <XCircle className="text-primary" />
                <p className="font-semibold">This order was cancelled.</p>
              </div>
            ) : (
              <ol className="grid grid-cols-4 gap-2">
                {ORDER_STEPS.map((label, i) => {
                  const Icon = STEP_ICONS[i];
                  const done = i <= step;
                  return (
                    <li key={label} className="relative flex flex-col items-center text-center">
                      {i > 0 && (
                        <span
                          className={cn("absolute top-6 right-1/2 w-full h-0.5 -z-0", i <= step ? "bg-primary" : "bg-border")}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={cn(
                          "relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors",
                          done ? "bg-primary border-primary text-primary-foreground" : "bg-white border-border text-muted-foreground",
                          i === step && "ring-4 ring-primary/20",
                        )}
                      >
                        <Icon size={20} />
                      </span>
                      <span className={cn("mt-3 text-xs md:text-sm font-medium", done ? "text-foreground" : "text-muted-foreground")}>{label}</span>
                    </li>
                  );
                })}
              </ol>
            )}
            {!cancelled && step === 2 && (
              <p className="mt-6 text-center text-sm font-medium text-foreground">
                {order.fulfilment.type === "dine-in" ? "Your food is on its way to your table." : "Your order is ready at the counter."}
              </p>
            )}
            <p className="mt-6 text-xs text-muted-foreground text-center">Prototype: order progress is simulated.</p>
          </section>

          {/* Details */}
          <section className="grid sm:grid-cols-2 gap-4 mb-6">
            {[
              ["How", describeFulfilment(order)],
              ["When", describeWhen(order)],
              ["Payment", describePayment(order)],
              ["Contact", `${order.contact.name} · ${order.contact.phone}`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">{k}</p>
                <p className="text-sm text-foreground">{v}</p>
              </div>
            ))}
            {order.notes && (
              <div className="rounded-xl border border-border p-4 sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Notes</p>
                <p className="text-sm text-foreground whitespace-pre-line">{order.notes}</p>
              </div>
            )}
          </section>

          {/* Items */}
          <section className="rounded-2xl border border-border p-6 mb-8">
            <h2 className="font-heading font-bold text-xl text-foreground mb-4">Items</h2>
            <ul className="divide-y divide-border">
              {order.lines.map((l) => (
                <li key={l.id} className="py-3 flex justify-between gap-4 text-sm">
                  <span>
                    <span className="font-semibold">{l.qty}×</span> {l.name}
                  </span>
                  <span className="font-medium">{formatPrice(l.price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-border mt-2 pt-4 flex justify-between items-baseline">
              <span className="text-muted-foreground">Total</span>
              <span className="font-heading font-bold text-2xl">{formatPrice(order.total)}</span>
            </div>
          </section>

          <div className="flex flex-wrap gap-3">
            <Button variant="hero" onClick={() => reorder(order)}>
              <RotateCcw /> Order Again
            </Button>
            {order.fulfilment.type === "collect" && !cancelled && (
              <Button variant="outline" asChild>
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                  Directions to {BRAND.fullName}
                </a>
              </Button>
            )}
            {step === 0 && (
              <Button variant="ghost" className="text-muted-foreground hover:text-primary" onClick={() => cancel(order.id)}>
                Cancel order
              </Button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderStatus;
>>>>>>> 75cd753872a2616b6703381ac66cf69e23ac0062
