import { create } from 'zustand';
import { QuoteRequest } from '../types';

const mockQuotes: QuoteRequest[] = [
  {
    id: 'quote_01',
    productId: 'fert_02',
    productName: 'FACT Ammonium Phosphate (20-20-0-13) 50kg Bag',
    productImage: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=600&auto=format&fit=crop&q=80',
    sellerId: 'seller_farm_01',
    sellerName: 'Muthuvel Pandian (Delta Uzhavar FPO)',
    shopkeeperId: 'user_shop_01',
    shopkeeperName: 'Sri Murugan Agro Agencies (R. Shanmugasundaram)',
    shopkeeperPhone: '+91 98427 65432',
    businessName: 'Sri Murugan Agro Agencies (Erode APMC Market Road)',
    requestedQty: 100,
    unit: 'bags (50kg)',
    mrp: 1420,
    initialOfferedPrice: 1280,
    currentOfferPrice: 1310,
    status: 'counter_offered',
    createdAt: '2026-09-19T10:30:00Z',
    updatedAt: '2026-09-19T14:15:00Z',
    messages: [
      {
        id: 'msg_1',
        sender: 'shopkeeper',
        senderName: 'Sri Murugan Agro Agencies',
        pricePerUnit: 1280,
        message: 'Looking to purchase 100 bags of FACT 20:20 Sulphur fertilizer for Erode turmeric farmers distribution. Can you supply at ₹1,280/bag farm gate?',
        timestamp: '2026-09-19T10:30:00Z',
      },
      {
        id: 'msg_2',
        sender: 'seller',
        senderName: 'Muthuvel Pandian (Delta FPO)',
        pricePerUnit: 1310,
        message: 'Vanakkam Shanmugasundaram avargale. We can offer ₹1,310/bag including direct lorry freight to your Erode godown for 100+ bags consignment.',
        timestamp: '2026-09-19T14:15:00Z',
      },
    ],
  },
];

interface QuoteState {
  quotes: QuoteRequest[];
  createQuote: (data: Omit<QuoteRequest, 'id' | 'createdAt' | 'updatedAt' | 'messages' | 'status'> & { initialMessage?: string }) => QuoteRequest;
  addMessage: (quoteId: string, sender: 'shopkeeper' | 'seller', senderName: string, price: number, message: string) => void;
  updateStatus: (quoteId: string, status: QuoteRequest['status']) => void;
  getQuoteById: (id: string) => QuoteRequest | undefined;
}

export const useQuoteStore = create<QuoteState>((set, get) => ({
  quotes: JSON.parse(localStorage.getItem('uzhavankart_quotes') || JSON.stringify(mockQuotes)),

  createQuote: (data) => {
    const id = `quote_${Date.now()}`;
    const now = new Date().toISOString();
    const newQuote: QuoteRequest = {
      id,
      productId: data.productId,
      productName: data.productName,
      productImage: data.productImage,
      sellerId: data.sellerId,
      sellerName: data.sellerName,
      shopkeeperId: data.shopkeeperId,
      shopkeeperName: data.shopkeeperName,
      shopkeeperPhone: data.shopkeeperPhone,
      businessName: data.businessName,
      requestedQty: data.requestedQty,
      unit: data.unit,
      mrp: data.mrp,
      initialOfferedPrice: data.initialOfferedPrice,
      currentOfferPrice: data.initialOfferedPrice,
      status: 'submitted',
      createdAt: now,
      updatedAt: now,
      messages: [
        {
          id: `msg_${Date.now()}`,
          sender: 'shopkeeper',
          senderName: data.shopkeeperName,
          pricePerUnit: data.initialOfferedPrice,
          message: data.initialMessage || `Requested direct quote for ${data.requestedQty} ${data.unit} at ₹${data.initialOfferedPrice} per unit.`,
          timestamp: now,
        },
      ],
    };

    const updated = [newQuote, ...get().quotes];
    localStorage.setItem('uzhavankart_quotes', JSON.stringify(updated));
    set({ quotes: updated });
    return newQuote;
  },

  addMessage: (quoteId, sender, senderName, price, message) => {
    const now = new Date().toISOString();
    const updated = get().quotes.map((q) => {
      if (q.id === quoteId) {
        return {
          ...q,
          currentOfferPrice: price,
          status: (sender === 'seller' ? 'counter_offered' : 'submitted') as QuoteRequest['status'],
          updatedAt: now,
          messages: [
            ...q.messages,
            {
              id: `msg_${Date.now()}`,
              sender,
              senderName,
              pricePerUnit: price,
              message,
              timestamp: now,
            },
          ],
        };
      }
      return q;
    });

    localStorage.setItem('uzhavankart_quotes', JSON.stringify(updated));
    set({ quotes: updated });
  },

  updateStatus: (quoteId, status) => {
    const updated = get().quotes.map((q) => (q.id === quoteId ? { ...q, status } : q));
    localStorage.setItem('uzhavankart_quotes', JSON.stringify(updated));
    set({ quotes: updated });
  },

  getQuoteById: (id) => {
    return get().quotes.find((q) => q.id === id);
  },
}));
