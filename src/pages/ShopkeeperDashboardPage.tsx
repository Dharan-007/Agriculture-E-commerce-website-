import React, { useState, useEffect } from 'react';
import { useQuoteStore } from '../store/useQuoteStore';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { api } from '../services/api';
import { Product, QuoteRequest } from '../types';
import { formatINR, formatDate } from '../lib/utils';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { UserAvatar } from '../components/common/UserAvatar';
import {
  Send,
  CheckCircle2,
  Download,
  Building2,
} from 'lucide-react';

export const ShopkeeperDashboardPage: React.FC = () => {
  const { quotes, addMessage, updateStatus, createQuote } = useQuoteStore();
  const { user } = useAuthStore();
  const { addToast } = useToastStore();

  const [activeTab, setActiveTab] = useState<'quotes' | 'catalog' | 'invoices'>('quotes');
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(quotes[0] || null);
  const [replyMessage, setReplyMessage] = useState('');
  const [counterPrice, setCounterPrice] = useState<number>(1250);

  // New RFQ Modal
  const [isRfqModalOpen, setIsRfqModalOpen] = useState(false);
  const [rfqProduct, setRfqProduct] = useState<Product | null>(null);
  const [rfqQty, setRfqQty] = useState(100);
  const [rfqTargetPrice, setRfqTargetPrice] = useState(1200);
  const [rfqNote, setRfqNote] = useState('');

  useEffect(() => {
    async function loadBulkProducts() {
      const all = await api.getProducts({ isOrganic: undefined });
      setProducts(all.filter((p) => p.isBulkEligible));
    }
    loadBulkProducts();
  }, []);

  const handleSendCounter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQuote || !replyMessage.trim()) return;

    addMessage(selectedQuote.id, 'shopkeeper', user.name, counterPrice, replyMessage.trim());
    setReplyMessage('');
    addToast({
      type: 'success',
      title: 'Counter Offer Sent',
      message: `Your revised offer of ₹${counterPrice} has been sent to ${selectedQuote.sellerName}.`,
    });

    const updated: QuoteRequest = {
      ...selectedQuote,
      currentOfferPrice: counterPrice,
      messages: [
        ...selectedQuote.messages,
        {
          id: `msg_${Date.now()}`,
          sender: 'shopkeeper' as const,
          senderName: user.name,
          pricePerUnit: counterPrice,
          message: replyMessage.trim(),
          timestamp: new Date().toISOString(),
        },
      ],
    };
    setSelectedQuote(updated);
  };

  const handleAcceptQuote = (quoteId: string) => {
    updateStatus(quoteId, 'accepted');
    addToast({
      type: 'success',
      title: 'Quote Accepted & Converted to Invoice!',
      message: 'Order has been locked at the negotiated wholesale rate.',
    });
    if (selectedQuote) {
      setSelectedQuote({ ...selectedQuote, status: 'accepted' });
    }
  };

  const handleOpenRfq = (p: Product) => {
    setRfqProduct(p);
    setRfqQty(100);
    setRfqTargetPrice(Math.round(p.price * 0.88));
    setIsRfqModalOpen(true);
  };

  const handleSubmitRfq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqProduct) return;

    const newQ = createQuote({
      productId: rfqProduct.id,
      productName: rfqProduct.name,
      productImage: rfqProduct.images[0],
      sellerId: rfqProduct.sellerId,
      sellerName: rfqProduct.sellerName,
      shopkeeperId: user.id,
      shopkeeperName: user.name,
      shopkeeperPhone: user.phone,
      businessName: user.name,
      requestedQty: rfqQty,
      unit: rfqProduct.unit,
      mrp: rfqProduct.mrp,
      initialOfferedPrice: rfqTargetPrice,
      currentOfferPrice: rfqTargetPrice,
      initialMessage: rfqNote || `Looking for ${rfqQty} ${rfqProduct.unit}s bulk supply for wholesale distribution.`,
    });

    addToast({
      type: 'success',
      title: 'RFQ Quote Submitted!',
      message: `Quote request sent to ${rfqProduct.sellerName}.`,
    });

    setSelectedQuote(newQ);
    setIsRfqModalOpen(false);
    setActiveTab('quotes');
  };

  return (
    <div className="space-y-8 pb-20">
      {/* B2B Header */}
      <div className="bg-forest-950 text-white p-6 rounded-2xl border border-forest-900 shadow-soft-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <UserAvatar name={user.name} role="shopkeeper" size="xl" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                {user.name}
              </h1>
              <Badge variant="harvest">B2B Wholesale Verified</Badge>
            </div>
            <p className="text-xs text-forest-200 mt-0.5">
              GSTIN: <strong>{user.gstin || '33AABCS9821K1Z5'}</strong> • Erode APMC Mandi Complex Road, TN
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="harvest" size="sm" onClick={() => setActiveTab('catalog')}>
            Explore Bulk Wholesale Tier Slabs
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-mist dark:border-dark-border pb-2">
        {[
          { id: 'quotes', label: `Negotiations & Quotes (${quotes.length})` },
          { id: 'catalog', label: 'Wholesale Catalog & Slabs' },
          { id: 'invoices', label: 'B2B Digital Invoices & Credit' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`text-xs font-bold px-4 py-2 rounded-pill transition-colors ${
              activeTab === tab.id
                ? 'bg-forest text-white shadow-sm'
                : 'text-ink-muted dark:text-dark-textMuted hover:bg-mist-light'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: QUOTE NEGOTIATION THREADS */}
      {activeTab === 'quotes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Quotes List */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-dark-textMuted">
              Active Negotiations
            </h3>
            {quotes.map((q) => (
              <Card
                key={q.id}
                onClick={() => {
                  setSelectedQuote(q);
                  setCounterPrice(q.currentOfferPrice);
                }}
                className={`p-4 cursor-pointer transition-all ${
                  selectedQuote?.id === q.id
                    ? 'border-leaf bg-emerald-50/40 dark:bg-emerald-950/40 ring-1 ring-leaf'
                    : 'hover:bg-mist-light'
                }`}
              >
                <div className="flex items-start gap-3">
                  <img src={q.productImage} alt="" className="w-12 h-12 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-soil dark:text-amber-300">
                        {q.status.replace(/_/g, ' ')}
                      </span>
                      <span className="text-[10px] text-ink-light">{formatDate(q.updatedAt)}</span>
                    </div>
                    <h4 className="font-heading font-bold text-xs text-ink dark:text-dark-text truncate mt-0.5">
                      {q.productName}
                    </h4>
                    <p className="text-xs text-forest dark:text-leaf font-bold mt-1">
                      Offer: {formatINR(q.currentOfferPrice)} / {q.unit} ({q.requestedQty} units)
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Active Thread Details & Reply */}
          <div className="lg:col-span-8">
            {selectedQuote ? (
              <Card className="p-6 space-y-6 shadow-soft-md">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-mist dark:border-dark-border">
                  <div>
                    <span className="text-xs text-ink-light">RFQ Thread #{selectedQuote.id}</span>
                    <h2 className="font-heading font-bold text-lg text-ink dark:text-dark-text">
                      {selectedQuote.productName}
                    </h2>
                    <p className="text-xs text-ink-muted dark:text-dark-textMuted mt-0.5">
                      Seller: <strong>{selectedQuote.sellerName}</strong> • Quantity: <strong>{selectedQuote.requestedQty} {selectedQuote.unit}</strong>
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-ink-light block">Current Agreed Rate</span>
                    <span className="text-2xl font-heading font-extrabold text-forest dark:text-leaf">
                      {formatINR(selectedQuote.currentOfferPrice)}
                    </span>
                    <span className="text-xs text-ink-muted block">Total: {formatINR(selectedQuote.currentOfferPrice * selectedQuote.requestedQty)}</span>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="space-y-4 max-h-72 overflow-y-auto p-2">
                  {selectedQuote.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === 'shopkeeper' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] p-3.5 rounded-2xl text-xs space-y-1 ${
                          msg.sender === 'shopkeeper'
                            ? 'bg-forest text-white rounded-br-none'
                            : 'bg-mist-light dark:bg-dark-cardElevated border border-mist dark:border-dark-border text-ink dark:text-dark-text rounded-bl-none'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 text-[10px] opacity-80">
                          <span className="font-bold">{msg.senderName}</span>
                          <span>{formatDate(msg.timestamp)}</span>
                        </div>
                        <p className="leading-relaxed">{msg.message}</p>
                        <p className="font-heading font-bold pt-1 text-harvest">
                          Quoted Price: {formatINR(msg.pricePerUnit)} / unit
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Area */}
                {selectedQuote.status !== 'accepted' ? (
                  <form onSubmit={handleSendCounter} className="pt-4 border-t border-mist dark:border-dark-border space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-ink-muted mb-1">
                          Counter Offer (₹ / unit)
                        </label>
                        <input
                          type="number"
                          value={counterPrice}
                          onChange={(e) => setCounterPrice(Number(e.target.value))}
                          className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2 text-xs font-bold"
                          required
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold uppercase text-ink-muted mb-1">
                          Message / Freight Note
                        </label>
                        <input
                          type="text"
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          placeholder="e.g. We can pay 50% advance for warehouse dispatch..."
                          className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2 text-xs"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        leftIcon={<CheckCircle2 className="w-4 h-4" />}
                        type="button"
                        onClick={() => handleAcceptQuote(selectedQuote.id)}
                      >
                        Accept Seller Offer ({formatINR(selectedQuote.currentOfferPrice)})
                      </Button>

                      <Button
                        variant="harvest"
                        size="sm"
                        rightIcon={<Send className="w-4 h-4" />}
                        type="submit"
                      >
                        Send Counter Offer
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 p-4 rounded-xl flex items-center justify-between text-xs">
                    <span className="font-bold text-leaf flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" /> Quote Accepted & Locked at {formatINR(selectedQuote.currentOfferPrice)}/unit
                    </span>
                    <Button variant="primary" size="sm" leftIcon={<Download className="w-3.5 h-3.5" />}>
                      Download B2B Invoice
                    </Button>
                  </div>
                )}
              </Card>
            ) : (
              <div className="p-12 text-center text-ink-muted">Select a negotiation thread to view messages.</div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: WHOLESALE CATALOG */}
      {activeTab === 'catalog' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <Card key={p.id} className="p-4 flex flex-col justify-between space-y-4">
                <div>
                  <img src={p.images[0]} alt="" className="w-full h-40 object-cover rounded-xl mb-3" />
                  <span className="text-[10px] font-bold text-soil dark:text-amber-300">{p.brand}</span>
                  <h3 className="font-heading font-bold text-sm text-ink dark:text-dark-text line-clamp-1 mt-0.5">
                    {p.name}
                  </h3>
                  <p className="text-xs text-ink-light mt-1">Retail Price: {formatINR(p.price)}/{p.unit}</p>

                  <div className="mt-3 bg-mist-light dark:bg-dark-cardElevated p-2.5 rounded-xl text-xs space-y-1">
                    <span className="text-[10px] font-bold uppercase text-ink-muted block">Bulk Tier Slabs:</span>
                    {p.bulkTiers?.map((t, idx) => (
                      <div key={idx} className="flex justify-between text-[11px]">
                        <span>{t.minQty}+ {p.unit}s:</span>
                        <span className="font-bold text-forest dark:text-leaf">{formatINR(t.unitPrice)} ({t.discountPercent}% Off)</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  variant="harvest"
                  size="sm"
                  className="w-full"
                  onClick={() => handleOpenRfq(p)}
                >
                  Request Custom RFQ Quote
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: INVOICES */}
      {activeTab === 'invoices' && (
        <Card className="p-6 space-y-4">
          <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text">
            B2B Tax Invoices & GST Statements
          </h3>
          <div className="divide-y divide-mist dark:divide-dark-border text-xs">
            {[
              { id: 'INV-2026-0041', date: '12 Mar 2026', items: '100x IFFCO DAP Fertilizer (50kg)', amount: 125000, gst: '₹6,250', status: 'Paid' },
              { id: 'INV-2026-0029', date: '28 Feb 2026', items: '50x Sharbati Wheat Quintals', amount: 134000, gst: '₹6,700', status: 'Paid' },
            ].map((inv) => (
              <div key={inv.id} className="py-3 flex items-center justify-between flex-wrap gap-3">
                <div>
                  <span className="font-bold text-ink dark:text-dark-text block">{inv.id}</span>
                  <span className="text-ink-muted">{inv.items} • {inv.date}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-heading font-bold text-forest dark:text-leaf text-sm">{formatINR(inv.amount)}</span>
                  <Button variant="outline" size="sm" leftIcon={<Download className="w-3.5 h-3.5" />}>
                    PDF
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* RFQ Submission Modal */}
      {rfqProduct && (
        <Modal
          isOpen={isRfqModalOpen}
          onClose={() => setIsRfqModalOpen(false)}
          size="md"
          title={`Request Bulk Quote for ${rfqProduct.name}`}
        >
          <form onSubmit={handleSubmitRfq} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-ink-muted mb-1">
                  Required Quantity ({rfqProduct.unit}s)
                </label>
                <input
                  type="number"
                  min="10"
                  value={rfqQty}
                  onChange={(e) => setRfqQty(Number(e.target.value))}
                  className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark rounded-input p-2.5 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-ink-muted mb-1">
                  Target Price / Unit (₹)
                </label>
                <input
                  type="number"
                  value={rfqTargetPrice}
                  onChange={(e) => setRfqTargetPrice(Number(e.target.value))}
                  className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark rounded-input p-2.5 text-xs font-bold"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-ink-muted mb-1">
                Negotiation Note / Delivery Destination
              </label>
              <textarea
                rows={3}
                value={rfqNote}
                onChange={(e) => setRfqNote(e.target.value)}
                placeholder="Mention warehouse location, unloading logistics, payment terms..."
                className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark rounded-input p-2.5 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" type="button" onClick={() => setIsRfqModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="harvest" size="sm" type="submit">
                Submit RFQ to Farmer
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
