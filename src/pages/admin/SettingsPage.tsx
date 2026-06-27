import { useState } from 'react';
import { defaultStoreConfig } from '@/config/store';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Check, Palette, Truck, CreditCard, Bell, Store, Tag } from 'lucide-react';

type SettingsTab = 'general' | 'theme' | 'shipping' | 'payments' | 'notifications' | 'features';

export function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs: Array<{ key: SettingsTab; label: string; icon: React.ReactNode }> = [
    { key: 'general', label: 'General', icon: <Store size={16} /> },
    { key: 'theme', label: 'Theme', icon: <Palette size={16} /> },
    { key: 'shipping', label: 'Shipping', icon: <Truck size={16} /> },
    { key: 'payments', label: 'Payments', icon: <CreditCard size={16} /> },
    { key: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
    { key: 'features', label: 'Features', icon: <Tag size={16} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage your store configuration</p>
        </div>
        <Button variant="primary" size="sm" onClick={handleSave}>
          {saved ? <><Check size={14} /> Saved!</> : 'Save Changes'}
        </Button>
      </div>

      <div className="flex gap-6">
        {/* Tabs */}
        <div className="w-48 flex-shrink-0 hidden md:block">
          <nav className="space-y-0.5">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Mobile tabs */}
        <div className="md:hidden w-full">
          <select
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value as SettingsTab)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white mb-4"
          >
            {tabs.map((tab) => (
              <option key={tab.key} value={tab.key}>{tab.label}</option>
            ))}
          </select>
        </div>

        {/* Content */}
        <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          {activeTab === 'general' && (
            <div className="space-y-6 max-w-xl">
              <h2 className="text-lg font-semibold text-gray-900">General Settings</h2>
              <Input label="Store Name" defaultValue={defaultStoreConfig.name} />
              <Input label="Tagline" defaultValue={defaultStoreConfig.tagline} />
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-gray-500 h-20 resize-none"
                  defaultValue={defaultStoreConfig.description}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Currency</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm bg-white text-gray-700">
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                    <option>BDT (৳)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Timezone</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm bg-white text-gray-700">
                    <option>UTC-5 (Eastern)</option>
                    <option>UTC-8 (Pacific)</option>
                    <option>UTC+0 (GMT)</option>
                    <option>UTC+6 (Bangladesh)</option>
                  </select>
                </div>
              </div>
              <Input label="Contact Email" defaultValue="hello@atelier.com" type="email" />
              <Input label="Support Phone" defaultValue="+1 555-0100" />
            </div>
          )}

          {activeTab === 'theme' && (
            <div className="space-y-6 max-w-xl">
              <h2 className="text-lg font-semibold text-gray-900">Theme Settings</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Primary Color</label>
                  <div className="flex gap-2 items-center">
                    <input type="color" defaultValue={defaultStoreConfig.theme.primaryColor} className="w-10 h-10 rounded-lg border border-gray-300 cursor-pointer" />
                    <Input defaultValue={defaultStoreConfig.theme.primaryColor} className="flex-1" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Accent Color</label>
                  <div className="flex gap-2 items-center">
                    <input type="color" defaultValue={defaultStoreConfig.theme.accentColor} className="w-10 h-10 rounded-lg border border-gray-300 cursor-pointer" />
                    <Input defaultValue={defaultStoreConfig.theme.accentColor} className="flex-1" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Header Layout</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm bg-white text-gray-700">
                    <option value="centered">Centered</option>
                    <option value="left-aligned">Left Aligned</option>
                    <option value="minimal">Minimal</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Product Card Style</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm bg-white text-gray-700">
                    <option value="minimal">Minimal</option>
                    <option value="detailed">Detailed</option>
                    <option value="overlay">Overlay</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Heading Font" defaultValue={defaultStoreConfig.theme.fontHeading} />
                <Input label="Body Font" defaultValue={defaultStoreConfig.theme.fontBody} />
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Preview</h3>
                <div className="flex gap-3">
                  <div className="w-24 h-24 rounded-lg flex items-center justify-center text-white text-xs font-semibold" style={{ backgroundColor: defaultStoreConfig.theme.primaryColor }}>
                    Primary
                  </div>
                  <div className="w-24 h-24 rounded-lg flex items-center justify-center text-white text-xs font-semibold" style={{ backgroundColor: defaultStoreConfig.theme.accentColor }}>
                    Accent
                  </div>
                  <div className="w-24 h-24 rounded-lg bg-brand-100 flex items-center justify-center text-xs font-semibold text-gray-600 border border-gray-200">
                    Secondary
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Shipping Settings</h2>
              <Input label="Free Shipping Threshold" defaultValue={defaultStoreConfig.shipping.freeShippingThreshold.toString()} type="number" />
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-900">Shipping Methods</h3>
                {defaultStoreConfig.shipping.methods.map((method) => (
                  <div key={method.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked={method.enabled} className="w-4 h-4 rounded border-gray-300" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{method.name}</p>
                        <p className="text-xs text-gray-500">{method.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{method.price === 0 ? 'Free' : `$${method.price}`}</p>
                      <p className="text-xs text-gray-500">{method.estimatedDays} days</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Payment Settings</h2>
              <div className="space-y-3">
                {[
                  { name: 'Stripe', description: 'Credit & debit cards', status: 'Not configured', enabled: false },
                  { name: 'Cash on Delivery', description: 'Collect payment on delivery', status: 'Active', enabled: true },
                  { name: 'Bank Transfer', description: 'Direct bank transfers', status: 'Disabled', enabled: false },
                  { name: 'SSLCommerz', description: 'Bangladesh payment gateway', status: 'Not configured', enabled: false },
                  { name: 'bKash', description: 'Mobile financial service', status: 'Not configured', enabled: false },
                ].map((provider) => (
                  <div key={provider.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                        <CreditCard size={18} className="text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{provider.name}</p>
                        <p className="text-xs text-gray-500">{provider.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={provider.enabled ? 'success' : 'default'}>{provider.status}</Badge>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6 max-w-xl">
              <h2 className="text-lg font-semibold text-gray-900">Notification Settings</h2>
              <div className="space-y-4">
                {[
                  { label: 'New order notifications', description: 'Get notified when a new order is placed', enabled: true },
                  { label: 'Low stock alerts', description: 'Alert when product stock falls below threshold', enabled: true },
                  { label: 'Customer sign-ups', description: 'Notify when a new customer registers', enabled: false },
                  { label: 'Abandoned cart reminders', description: 'Send reminders for abandoned carts', enabled: true },
                  { label: 'Review notifications', description: 'Notify when a new review is posted', enabled: false },
                ].map((notification) => (
                  <label key={notification.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{notification.label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{notification.description}</p>
                    </div>
                    <div className={`relative w-11 h-6 rounded-full transition-colors ${notification.enabled ? 'bg-emerald-500' : 'bg-gray-300'}`}>
                      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${notification.enabled ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Feature Flags</h2>
              <p className="text-sm text-gray-500">Enable or disable store features without code changes.</p>
              <div className="grid md:grid-cols-2 gap-3">
                {Object.entries(defaultStoreConfig.features).map(([key, value]) => (
                  <label key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors border border-gray-200">
                    <span className="text-sm font-medium text-gray-900 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <div className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-emerald-500' : 'bg-gray-300'}`}>
                      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${value ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
