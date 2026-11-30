import React, { useState, useEffect } from 'react';
import { StorageAdapter } from '../../services/storageAdapter';
import { Product, ProductCategory } from '../../types';
import { 
  Package, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  X, 
  Check, 
  AlertTriangle,
  ArrowUpDown
} from 'lucide-react';

export const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('purifiers');
  const [description, setDescription] = useState('');
  const [retailPrice, setRetailPrice] = useState(9999);
  const [wholesalePrice, setWholesalePrice] = useState(6500);
  const [dealerMoq, setDealerMoq] = useState(5);
  const [stock, setStock] = useState(25);
  const [imageUrl, setImageUrl] = useState('');
  const [featuresText, setFeaturesText] = useState('8-Stage RO, High-flow pump, 1-Year Warranty');

  const fetchProducts = async () => {
    const list = await StorageAdapter.getProducts();
    setProducts(list);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setSku(`FN-SKU-${Math.floor(100 + Math.random() * 900)}`);
    setName('');
    setCategory('purifiers');
    setDescription('');
    setRetailPrice(12999);
    setWholesalePrice(8500);
    setDealerMoq(5);
    setStock(20);
    setImageUrl('https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80');
    setFeaturesText('High Efficiency, 1-Year Warranty, Copper Remineralizer');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setSku(p.sku);
    setName(p.name);
    setCategory(p.category);
    setDescription(p.description);
    setRetailPrice(p.retailPrice);
    setWholesalePrice(p.wholesalePrice);
    setDealerMoq(p.dealerMoq);
    setStock(p.stock);
    setImageUrl(p.images[0] || '');
    setFeaturesText(p.features.join(', '));
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string, prodName: string) => {
    if (confirm(`Are you sure you want to permanently delete "${prodName}"?`)) {
      await StorageAdapter.deleteProduct(id);
      await fetchProducts();
    }
  };

  const handleStockUpdate = async (id: string, delta: number) => {
    await StorageAdapter.updateProductStock(id, delta, true);
    await fetchProducts();
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    const productPayload: Product = {
      id: editingProduct ? editingProduct.id : `fn-custom-${Date.now()}`,
      sku: sku.trim().toUpperCase(),
      name: name.trim(),
      category,
      description: description.trim() || 'Premium Fine Nova water purification unit.',
      features: featuresText.split(',').map((f) => f.trim()).filter(Boolean),
      images: [imageUrl.trim() || 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'],
      retailPrice: Number(retailPrice),
      wholesalePrice: Number(wholesalePrice),
      dealerMoq: Number(dealerMoq),
      stock: Number(stock),
      rating: editingProduct ? editingProduct.rating : 4.8,
      reviewCount: editingProduct ? editingProduct.reviewCount : 12,
      specifications: editingProduct
        ? editingProduct.specifications
        : {
            Technology: 'Reverse Osmosis + Multi-stage',
            Voltage: '24V DC / 220V AC',
            Warranty: '1 Year Manufacturer',
          },
      warranty: editingProduct ? editingProduct.warranty : '1 Year Comprehensive Warranty',
      serviceInfo: editingProduct ? editingProduct.serviceInfo : 'Pan-India 48h doorstep installation support.',
      isFeatured: editingProduct ? editingProduct.isFeatured : false,
      bestSeller: editingProduct ? editingProduct.bestSeller : false,
    };

    await StorageAdapter.saveProduct(productPayload);
    setIsModalOpen(false);
    await fetchProducts();
  };

  const filtered = products.filter((p) => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-purple-600" />
            <span>Product Catalog & Stock Management</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Create, edit, and adjust inventory levels across all 50+ Fine Nova product lines.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product SKU</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search by name, SKU, or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-xs"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>

        <div className="flex gap-1.5 w-full sm:w-auto overflow-x-auto">
          {['all', 'purifiers', 'dispensers', 'pumps', 'filters', 'spares'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition shrink-0 ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white'
                  : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-navy-800 text-slate-500 border-b border-slate-200 dark:border-navy-700">
              <tr>
                <th className="py-3 px-4">Product Details</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 font-mono">Retail (₹)</th>
                <th className="py-3 px-4 font-mono">Wholesale (₹)</th>
                <th className="py-3 px-4 text-center">MOQ</th>
                <th className="py-3 px-4 text-center">Live Stock</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
              {filtered.map((product) => {
                const isLowStock = product.stock < 15;

                return (
                  <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-10 h-10 object-contain rounded bg-white p-1 border border-slate-100 shrink-0"
                        />
                        <div className="min-w-0 max-w-xs">
                          <p className="font-bold text-charcoal-500 dark:text-white truncate">
                            {product.name}
                          </p>
                          <span className="font-mono text-[11px] text-water-600 dark:text-cyan-400 font-semibold">
                            {product.sku}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 capitalize font-medium text-slate-600 dark:text-slate-300">
                      {product.category}
                    </td>

                    <td className="py-3 px-4 font-mono font-bold text-charcoal-500 dark:text-white">
                      ₹{product.retailPrice.toLocaleString('en-IN')}
                    </td>

                    <td className="py-3 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      ₹{product.wholesalePrice.toLocaleString('en-IN')}
                    </td>

                    <td className="py-3 px-4 text-center font-mono font-bold text-charcoal-500 dark:text-white">
                      {product.dealerMoq}
                    </td>

                    <td className="py-3 px-4 text-center">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStockUpdate(product.id, -5)}
                          className="w-5 h-5 rounded bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 flex items-center justify-center font-bold"
                          title="Reduce 5 units"
                        >
                          -
                        </button>
                        <span
                          className={`font-mono font-bold px-2 py-0.5 rounded ${
                            isLowStock
                              ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-400'
                              : 'text-charcoal-500 dark:text-white'
                          }`}
                        >
                          {product.stock}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleStockUpdate(product.id, 5)}
                          className="w-5 h-5 rounded bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 flex items-center justify-center font-bold"
                          title="Add 5 units"
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleOpenEdit(product)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-purple-600 hover:bg-purple-50 transition"
                          title="Edit Product"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id, product.name)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-navy-900 rounded-2xl max-w-2xl w-full border border-slate-200 dark:border-navy-700 shadow-2xl p-6 sm:p-8 space-y-5 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <h3 className="text-base font-bold text-charcoal-500 dark:text-white">
                {editingProduct ? 'Edit Product Details' : 'Add New Water Treatment Product'}
              </h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    SKU Code *
                  </label>
                  <input
                    type="text"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 font-mono uppercase"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 capitalize"
                  >
                    <option value="purifiers">Water Purifiers</option>
                    <option value="dispensers">Water Dispensers</option>
                    <option value="pumps">Booster Pumps</option>
                    <option value="filters">Filter Cartridges</option>
                    <option value="spares">Spares & Fittings</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800"
                    placeholder="e.g. Fine Nova Pro 100 GPD Booster Pump"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Retail MRP Price (₹) *
                  </label>
                  <input
                    type="number"
                    value={retailPrice}
                    onChange={(e) => setRetailPrice(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Dealer Wholesale Price (₹) *
                  </label>
                  <input
                    type="number"
                    value={wholesalePrice}
                    onChange={(e) => setWholesalePrice(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Dealer MOQ (Minimum Order Quantity) *
                  </label>
                  <input
                    type="number"
                    value={dealerMoq}
                    onChange={(e) => setDealerMoq(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Available Stock *
                  </label>
                  <input
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 font-mono"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Image URL (High-res Product Photo) *
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 font-mono"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Key Features (Comma-Separated)
                  </label>
                  <input
                    type="text"
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Full Description
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800"
                  ></textarea>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-navy-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-navy-700 hover:bg-slate-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold transition"
                >
                  Save Product to Firestore
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
