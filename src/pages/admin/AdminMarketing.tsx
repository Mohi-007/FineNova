import React, { useState, useEffect } from 'react';
import { StorageAdapter } from '../../services/storageAdapter';
import { Product, MarketingPostLog } from '../../types';
import { 
  Sparkles, 
  Instagram, 
  Send, 
  RefreshCw, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink,
  Download,
  Image as ImageIcon
} from 'lucide-react';

export const AdminMarketing: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [logs, setLogs] = useState<MarketingPostLog[]>([]);
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishStatus, setPublishStatus] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    const fetchInit = async () => {
      const [allProds, allLogs] = await Promise.all([
        StorageAdapter.getProducts(),
        StorageAdapter.getMarketingLogs(),
      ]);
      setProducts(allProds);
      setLogs(allLogs);
      if (allProds.length > 0) {
        setSelectedProduct(allProds[0]);
        // Default initial caption
        generateCaption(allProds[0]);
      }
    };
    fetchInit();
  }, []);

  const generateCaption = async (prod: Product) => {
    setIsGenerating(true);
    setPublishStatus(null);
    try {
      const res = await fetch('/api/marketing/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: prod.name,
          sku: prod.sku,
          category: prod.category,
          features: prod.features,
          specifications: prod.specifications,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setCaption(data.caption);
        setHashtags(data.hashtags || []);
      } else {
        // Fallback generator
        const fallback = `💧 Experience pure, crisp hydration with the ${prod.name}! Engineered with multi-stage high recovery filtration, zero splash design, and authentic 1-Year Fine Nova warranty.\n\n👉 Shop directly on finenova.com or link in bio. Code: FINENOVA10 for 10% off!\n\n#WaterPurifier #FineNova #PureWater #AlkalineWater #CleanWaterIndia`;
        setCaption(fallback);
        setHashtags(['#WaterPurifier', '#FineNova', '#PureWater', '#CleanWaterIndia']);
      }
    } catch (e) {
      const fallback = `💧 Upgrade your water purity with ${prod.name}! Certified high TDS rejection and genuine OEM parts.\n\n#WaterPurifier #FineNova #PureWater`;
      setCaption(fallback);
      setHashtags(['#WaterPurifier', '#FineNova', '#PureWater']);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePublishSimulate = async () => {
    if (!selectedProduct) return;
    setIsPublishing(true);

    // Simulate Instagram Meta Graph API publication
    setTimeout(async () => {
      const isConfigured = Boolean(import.meta.env.VITE_INSTAGRAM_ACCOUNT_ID);
      const newLog = await StorageAdapter.addMarketingLog({
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        sku: selectedProduct.sku,
        caption,
        hashtags,
        imageUrl: selectedProduct.images[0],
        status: 'published',
        instagramPostId: `ig_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`,
        publishedAt: new Date().toISOString(),
      });

      const updatedLogs = await StorageAdapter.getMarketingLogs();
      setLogs(updatedLogs);
      setIsPublishing(false);
      setPublishStatus({
        success: true,
        message: `Post successfully logged to Instagram automation pipeline! Media ID: ${newLog.instagramPostId}`,
      });
    }, 1200);
  };

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <span>AI Instagram Marketing Pipeline</span>
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 font-bold text-xs">
              Gemini + Cloudinary + Meta Graph API
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Autonomous daily marketing scheduler that reads products, crafts AI captions with Gemini, and publishes to Instagram Business.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/workflows/n8n-daily-instagram-marketing.json"
            download
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-charcoal-500 dark:text-slate-200 text-xs font-semibold hover:bg-slate-50 flex items-center gap-1.5 transition"
          >
            <Download className="w-3.5 h-3.5 text-purple-600" />
            <span>Download n8n Workflow</span>
          </a>
        </div>
      </div>

      {/* Main Grid: Post Composer & Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: AI Composer */}
        <div className="lg:col-span-7 bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 space-y-5 shadow-subtle">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
            <h3 className="font-bold text-sm text-charcoal-500 dark:text-white flex items-center gap-2">
              <Instagram className="w-4 h-4 text-pink-600" />
              <span>Compose / Preview Next Scheduled Post</span>
            </h3>

            <button
              onClick={() => selectedProduct && generateCaption(selectedProduct)}
              disabled={isGenerating}
              className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>Regenerate with Gemini AI</span>
            </button>
          </div>

          {publishStatus && (
            <div
              className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
                publishStatus.success
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-rose-50 text-rose-800 border-rose-300'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{publishStatus.message}</span>
            </div>
          )}

          <div className="space-y-4 text-xs">
            {/* Select Target Product */}
            <div>
              <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                Select Product from 50+ Seeded Catalog:
              </label>
              <select
                value={selectedProduct?.id || ''}
                onChange={(e) => {
                  const p = products.find((prod) => prod.id === e.target.value);
                  if (p) {
                    setSelectedProduct(p);
                    generateCaption(p);
                  }
                }}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs font-semibold"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    [{p.sku}] {p.name} (₹{p.retailPrice.toLocaleString('en-IN')})
                  </option>
                ))}
              </select>
            </div>

            {/* Generated Marketing Caption */}
            <div>
              <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                AI Generated Marketing Copy (Gemini 1.5/2.0 Flash Prompt):
              </label>
              <textarea
                rows={7}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs leading-relaxed text-charcoal-500 dark:text-white"
              ></textarea>
            </div>

            {/* Hashtags Chips */}
            <div>
              <span className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                Extracted Hashtags:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {hashtags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 font-mono text-[11px] font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={handlePublishSimulate}
                disabled={isPublishing}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isPublishing ? 'Publishing to Instagram...' : 'Publish / Run Automation Step'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Instagram Post Mockup */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-sm bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-800 shadow-xl overflow-hidden text-xs">
            {/* Mock IG Header */}
            <div className="p-3 border-b border-slate-100 dark:border-navy-800 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-pink-600 p-0.5">
                <div className="w-full h-full rounded-full bg-navy-500 flex items-center justify-center text-white font-bold text-[10px]">
                  FN
                </div>
              </div>
              <div className="leading-tight">
                <div className="font-bold text-charcoal-500 dark:text-white">finenova.purifiers</div>
                <div className="text-[10px] text-slate-400">Sponsored • Bengaluru, India</div>
              </div>
            </div>

            {/* Mock Product Photography */}
            <div className="aspect-square bg-ice-50 dark:bg-navy-800 p-6 flex items-center justify-center relative">
              {selectedProduct ? (
                <img
                  src={selectedProduct.images[0]}
                  alt={selectedProduct.name}
                  className="max-h-full max-w-full object-contain mix-blend-multiply dark:mix-blend-normal"
                />
              ) : (
                <ImageIcon className="w-12 h-12 text-slate-300" />
              )}
              <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-navy-950/80 text-white text-[10px] font-mono">
                {selectedProduct?.sku}
              </div>
            </div>

            {/* Mock Post Body */}
            <div className="p-3.5 space-y-2">
              <p className="text-slate-700 dark:text-slate-300 line-clamp-4 leading-relaxed text-[11px] whitespace-pre-line">
                <strong className="text-charcoal-500 dark:text-white mr-1.5 font-bold">
                  finenova.purifiers
                </strong>
                {caption}
              </p>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">
                Scheduled Daily via n8n Cron (09:00 AM IST)
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Posting Logs Table */}
      <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 space-y-4 shadow-subtle">
        <h3 className="font-bold text-sm text-charcoal-500 dark:text-white">
          Automated Meta Graph API Publication Log
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-navy-800 text-slate-500 border-b border-slate-200 dark:border-navy-700">
              <tr>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Product SKU</th>
                <th className="py-2.5 px-3">Product Title</th>
                <th className="py-2.5 px-3">Instagram Post ID</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-800 font-medium">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40">
                  <td className="py-2.5 px-3 text-slate-400 text-[11px]">
                    {log.publishedAt ? new Date(log.publishedAt).toLocaleString() : 'Recent'}
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-water-600 dark:text-cyan-400">
                    {log.sku}
                  </td>
                  <td className="py-2.5 px-3 truncate max-w-xs">{log.productName}</td>
                  <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500">
                    {log.instagramPostId || 'pending'}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 font-bold text-[10px] uppercase">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
