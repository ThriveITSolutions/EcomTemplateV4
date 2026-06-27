import { useState } from 'react';
import { Button } from '@/components/ui/Button';
// Badge available for section status
import { GripVertical, Plus, Eye, EyeOff, Settings, Image, ShoppingBag, Star, Layout, FileText, Megaphone, Mail, Layers, ChevronUp, ChevronDown } from 'lucide-react';
import type { HomepageSection } from '@/types';

const defaultSections: HomepageSection[] = [
  { id: 's-1', type: 'hero', title: 'Hero Banner', position: 0, enabled: true, config: { slides: 3 } },
  { id: 's-2', type: 'categories', title: 'Shop by Category', position: 1, enabled: true, config: { columns: 3 } },
  { id: 's-3', type: 'new-arrivals', title: 'New Arrivals', subtitle: 'The latest additions', position: 2, enabled: true, config: { limit: 4 } },
  { id: 's-4', type: 'collections', title: 'Collections', position: 3, enabled: true, config: { layout: 'grid' } },
  { id: 's-5', type: 'featured-products', title: "Editor's Picks", position: 4, enabled: true, config: { limit: 4 } },
  { id: 's-6', type: 'best-sellers', title: 'Best Sellers', position: 5, enabled: true, config: { limit: 4 } },
  { id: 's-7', type: 'testimonials', title: 'Testimonials', position: 6, enabled: true, config: { count: 3 } },
  { id: 's-8', type: 'newsletter', title: 'Newsletter', position: 7, enabled: true, config: {} },
  { id: 's-9', type: 'promotions', title: 'Promotions', position: 8, enabled: false, config: {} },
  { id: 's-10', type: 'custom-content', title: 'Brand Story', position: 9, enabled: true, config: {} },
];

const sectionIcons: Record<string, React.ReactNode> = {
  hero: <Image size={16} />,
  'featured-products': <Star size={16} />,
  'new-arrivals': <ShoppingBag size={16} />,
  'best-sellers': <Star size={16} />,
  collections: <Layers size={16} />,
  categories: <Layout size={16} />,
  promotions: <Megaphone size={16} />,
  testimonials: <FileText size={16} />,
  newsletter: <Mail size={16} />,
  'custom-content': <FileText size={16} />,
  lookbook: <Image size={16} />,
};

export function AdminContentPage() {
  const [sections, setSections] = useState(defaultSections);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const moveSection = (id: string, direction: 'up' | 'down') => {
    const index = sections.findIndex((s) => s.id === id);
    if (direction === 'up' && index > 0) {
      const newSections = [...sections];
      [newSections[index - 1], newSections[index]] = [newSections[index], newSections[index - 1]];
      setSections(newSections.map((s, i) => ({ ...s, position: i })));
    } else if (direction === 'down' && index < sections.length - 1) {
      const newSections = [...sections];
      [newSections[index], newSections[index + 1]] = [newSections[index + 1], newSections[index]];
      setSections(newSections.map((s, i) => ({ ...s, position: i })));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Homepage Builder</h1>
          <p className="text-sm text-gray-500 mt-0.5">Drag and configure homepage sections</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Eye size={14} /> Preview
          </Button>
          <Button variant="primary" size="sm">Save Layout</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sections list */}
        <div className="lg:col-span-2 space-y-2">
          {sections.sort((a, b) => a.position - b.position).map((section) => (
            <div
              key={section.id}
              className={`bg-white rounded-xl border shadow-sm transition-all ${
                section.enabled ? 'border-gray-200' : 'border-gray-100 opacity-60'
              } ${activeSection === section.id ? 'ring-2 ring-brand-200' : ''}`}
            >
              <div className="flex items-center gap-3 p-4">
                <div className="flex flex-col gap-0.5">
                  <button onClick={() => moveSection(section.id, 'up')} className="p-0.5 text-gray-300 hover:text-gray-600">
                    <ChevronUp size={14} />
                  </button>
                  <button onClick={() => moveSection(section.id, 'down')} className="p-0.5 text-gray-300 hover:text-gray-600">
                    <ChevronDown size={14} />
                  </button>
                </div>
                <GripVertical size={16} className="text-gray-300 cursor-move" />
                <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                  {sectionIcons[section.type] || <FileText size={16} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{section.title || section.type}</p>
                  <p className="text-xs text-gray-500 capitalize">{section.type.replace(/-/g, ' ')}</p>
                </div>
                <button
                  onClick={() => toggleSection(section.id)}
                  className={`p-1.5 rounded-lg transition-colors ${section.enabled ? 'text-emerald-600 hover:bg-emerald-50' : 'text-gray-400 hover:bg-gray-100'}`}
                  title={section.enabled ? 'Disable' : 'Enable'}
                >
                  {section.enabled ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
                <button
                  onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
                  className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
                  title="Configure"
                >
                  <Settings size={16} />
                </button>
              </div>

              {/* Section config panel */}
              {activeSection === section.id && (
                <div className="px-4 pb-4 pt-2 border-t border-gray-100 animate-fade-in">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-gray-600">Title</label>
                      <input
                        type="text"
                        defaultValue={section.title}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gray-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-gray-600">Subtitle</label>
                      <input
                        type="text"
                        defaultValue={section.subtitle || ''}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gray-400"
                        placeholder="Optional subtitle"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Add new section */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Add Section</h3>
            <div className="space-y-2">
              {[
                { type: 'hero', label: 'Hero Banner' },
                { type: 'featured-products', label: 'Featured Products' },
                { type: 'new-arrivals', label: 'New Arrivals' },
                { type: 'best-sellers', label: 'Best Sellers' },
                { type: 'collections', label: 'Collections' },
                { type: 'categories', label: 'Categories' },
                { type: 'promotions', label: 'Promotions' },
                { type: 'testimonials', label: 'Testimonials' },
                { type: 'newsletter', label: 'Newsletter' },
                { type: 'custom-content', label: 'Custom Content' },
                { type: 'lookbook', label: 'Lookbook' },
              ].map((block) => (
                <button
                  key={block.type}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200"
                >
                  <div className="p-1.5 bg-gray-100 rounded text-gray-500">
                    {sectionIcons[block.type] || <FileText size={14} />}
                  </div>
                  {block.label}
                  <Plus size={14} className="ml-auto text-gray-400" />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
            <h3 className="text-sm font-semibold text-blue-900 mb-1">💡 Tip</h3>
            <p className="text-xs text-blue-700 leading-relaxed">
              Reorder sections by clicking the arrows. Each section can be individually configured and enabled/disabled without affecting others.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
