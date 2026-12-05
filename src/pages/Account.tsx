<<<<<<< HEAD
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
=======
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ChevronRight, LogOut, Receipt, RotateCcw } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Field, inputClass, SA_PHONE } from "@/components/FormField";
import { useAuth } from "@/context/auth";
import { orderStatus, useNow, useOrders } from "@/context/orders";
import { formatPrice } from "@/data/butcher";
import { cn } from "@/lib/utils";
import { describeFulfilment, useReorder } from "@/lib/order-helpers";

const STATUS_STYLE: Record<string, string> = {
  "Order received": "bg-muted text-foreground",
  "Being prepared": "bg-primary/10 text-primary",
  Ready: "bg-primary text-primary-foreground",
  Completed: "bg-foreground text-white",
  Cancelled: "bg-muted text-muted-foreground line-through",
};

const Account = () => {
  const { user, logOut, updateProfile } = useAuth();
  const { ordersFor } = useOrders();
  const reorder = useReorder();
  const navigate = useNavigate();
  const now = useNow();

  const [profile, setProfile] = useState({ name: user?.name ?? "", phone: user?.phone ?? "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!user) return null; // RequireAuth handles the redirect.
  const orders = ordersFor(user.id);
  const dirty = profile.name !== user.name || profile.phone !== user.phone;

  const saveProfile = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (profile.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!SA_PHONE.test(profile.phone.replace(/\s/g, ""))) errs.phone = "Enter a South African number.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    updateProfile({ name: profile.name, phone: profile.phone.replace(/\s/g, "") });
    toast.success("Your details are saved");
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm text-muted-foreground">Your account</p>
              <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground">Hi, {user.name.split(" ")[0]}</h1>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                logOut();
                navigate("/");
                toast("You're logged out. See you soon!");
              }}
            >
              <LogOut /> Log out
            </Button>
          </div>

          <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-start">
            {/* Orders */}
            <section>
              <h2 className="font-heading font-bold text-2xl text-foreground mb-4">Your Orders</h2>
              {orders.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border p-10 text-center">
                  <Receipt className="mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground mb-6">No orders yet. Your first plate is waiting.</p>
                  <Button variant="hero" asChild>
                    <Link to="/menu">Browse the Menu</Link>
                  </Button>
                </div>
              ) : (
                <ul className="space-y-3">
                  {orders.map((o) => {
                    const status = orderStatus(o, now);
                    const count = o.lines.reduce((n, l) => n + l.qty, 0);
                    return (
                      <li key={o.id} className="rounded-xl border border-border hover:shadow-card transition-shadow">
                        <div className="flex items-center gap-4 p-4">
                          <Link to={`/orders/${o.id}`} className="flex-1 min-w-0 group">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="font-semibold text-foreground group-hover:text-primary transition-colors">#{o.id}</span>
                              <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-pill", STATUS_STYLE[status])}>{status}</span>
                            </div>
                            <p className="text-sm text-muted-foreground truncate">
                              {new Date(o.createdAt).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" })} ·{" "}
                              {count} item{count === 1 ? "" : "s"} · {describeFulfilment(o)}
                            </p>
                            <p className="text-sm text-muted-foreground truncate">{o.lines.map((l) => l.name).join(", ")}</p>
                          </Link>
                          <div className="text-right flex-shrink-0">
                            <p className="font-heading font-bold text-foreground">{formatPrice(o.total)}</p>
                            <button
                              onClick={() => reorder(o)}
                              className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                            >
                              <RotateCcw size={12} /> Reorder
                            </button>
                          </div>
                          <ChevronRight size={18} className="text-muted-foreground flex-shrink-0 hidden sm:block" />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            {/* Profile */}
            <aside className="rounded-2xl border border-border p-6">
              <h2 className="font-heading font-bold text-xl text-foreground mb-1">Your Details</h2>
              <p className="text-sm text-muted-foreground mb-6">{user.email}</p>
              <form onSubmit={saveProfile} noValidate className="space-y-4">
                <Field label="Name" error={errors.name}>
                  <input className={inputClass} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
                </Field>
                <Field label="Cellphone" error={errors.phone}>
                  <input type="tel" className={inputClass} value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
                </Field>
                <Button type="submit" className="w-full" disabled={!dirty}>
                  Save details
                </Button>
              </form>
              <p className="text-xs text-muted-foreground mt-6">
                Member since {new Date(user.createdAt).toLocaleDateString("en-ZA", { month: "long", year: "numeric" })}
              </p>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Account;
>>>>>>> 75cd753872a2616b6703381ac66cf69e23ac0062
