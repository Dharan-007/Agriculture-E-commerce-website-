import React from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import {
  ShieldCheck,
  TrendingUp,
  Truck,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-20 max-w-5xl mx-auto">
      {/* Hero Header */}
      <div className="text-center space-y-4">
        <Badge variant="organic" size="md">
          South India Supply Chain Transparency
        </Badge>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-ink dark:text-dark-text leading-tight">
          Why "No Middlemen" Transforms South Indian Agriculture
        </h1>
        <p className="text-sm text-ink-muted dark:text-dark-textMuted max-w-2xl mx-auto leading-relaxed">
          In the traditional APMC & broker system across Tamil Nadu, Karnataka, AP, and Kerala, farmers lose up to 45% to commission agents and dalals. UzhavanKart directly links cultivators to consumers, shopkeepers, and renters.
        </p>
      </div>

      {/* Comparison Infographic Graphic */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* Traditional Supply Chain (Red/Grey Card) */}
        <Card className="p-6 sm:p-8 border-rose-200 dark:border-rose-900 bg-rose-50/30 dark:bg-rose-950/20 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-rose-200 dark:border-rose-900/60">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                <h3 className="font-heading font-bold text-base text-rose-950 dark:text-rose-200">
                  Traditional Regulated Mandi Broker Chain
                </h3>
              </div>
              <span className="text-xs font-bold text-rose-700 bg-rose-100 dark:bg-rose-900/60 px-2 py-0.5 rounded-pill">
                4 Middlemen
              </span>
            </div>

            {/* Stepper Steps */}
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3 p-3 bg-white dark:bg-dark-card rounded-xl border border-rose-100 dark:border-rose-900/40">
                <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-800 font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <span className="font-bold text-ink dark:text-dark-text block">Village Broker / Tharakari (தரகர்)</span>
                  <p className="text-ink-muted text-[11px]">Deducts 8-12% broker fees & uncalibrated weighbridge cuts right at farm gate.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white dark:bg-dark-card rounded-xl border border-rose-100 dark:border-rose-900/40">
                <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-800 font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <span className="font-bold text-ink dark:text-dark-text block">APMC Commission Agent (மண்டி கமிஷன் ஏஜென்ட்)</span>
                  <p className="text-ink-muted text-[11px]">Charges auction cuts, market cess, and delayed settlement vouchers (6-8%).</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white dark:bg-dark-card rounded-xl border border-rose-100 dark:border-rose-900/40">
                <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-800 font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <span className="font-bold text-ink dark:text-dark-text block">State Wholesaler / Stockist (மொத்த வியாபாரி)</span>
                  <p className="text-ink-muted text-[11px]">Holds stock for price speculation; adds heavy holding interest.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white dark:bg-dark-card rounded-xl border border-rose-100 dark:border-rose-900/40">
                <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-800 font-bold flex items-center justify-center shrink-0">
                  4
                </span>
                <div>
                  <span className="font-bold text-ink dark:text-dark-text block">City Retailer / Supermarket (சில்லறை கடை)</span>
                  <p className="text-ink-muted text-[11px]">Marks up final price by 25-35% before reaching end customer.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-rose-200 dark:border-rose-900/60 text-xs space-y-1 text-rose-900 dark:text-rose-300 font-medium">
            <p>⏱️ Total Transit Time: <strong>4 - 6 Days</strong> (Loss of freshness & aroma)</p>
            <p>📉 Farmer Realization: <strong>Only 55% of consumer spend</strong></p>
          </div>
        </Card>

        {/* UzhavanKart Direct Model (Green/Emerald Card) */}
        <Card className="p-6 sm:p-8 border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-6 flex flex-col justify-between shadow-soft-lg">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-200 dark:border-emerald-800/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-leaf" />
                <h3 className="font-heading font-bold text-base text-forest dark:text-leaf">
                  UzhavanKart Digital Uzhavar Sandhai
                </h3>
              </div>
              <span className="text-xs font-bold text-forest-900 bg-emerald-200 dark:bg-emerald-900/80 px-2.5 py-0.5 rounded-pill">
                0% Middlemen Cut
              </span>
            </div>

            {/* Stepper Steps */}
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3 p-4 bg-white dark:bg-dark-card rounded-xl border border-emerald-200 dark:border-emerald-800/50 shadow-sm">
                <span className="w-7 h-7 rounded-full bg-forest text-white font-bold flex items-center justify-center shrink-0">
                  🌴
                </span>
                <div>
                  <span className="font-bold text-ink dark:text-dark-text block text-sm">
                    Verified South Indian Farmer / FPO Producer
                  </span>
                  <p className="text-ink-muted mt-0.5 text-xs">
                    Lists directly with photo proof, moisture specs, and fair farm gate pricing.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center text-leaf font-bold gap-1 text-xs">
                <Truck className="w-4 h-4" /> <span>Direct Uzhavan Express Agri-Logistics</span> <Truck className="w-4 h-4" />
              </div>

              <div className="flex items-start gap-3 p-4 bg-white dark:bg-dark-card rounded-xl border border-emerald-200 dark:border-emerald-800/50 shadow-sm">
                <span className="w-7 h-7 rounded-full bg-leaf text-white font-bold flex items-center justify-center shrink-0">
                  🛒
                </span>
                <div>
                  <span className="font-bold text-ink dark:text-dark-text block text-sm">
                    Direct Customer / Shopkeeper / Machinery Renter
                  </span>
                  <p className="text-ink-muted mt-0.5 text-xs">
                    Receives lab-verified farm-fresh crops & machinery directly at doorstep.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-emerald-200 dark:border-emerald-800/60 text-xs space-y-1 text-emerald-950 dark:text-emerald-300 font-medium">
            <p>⚡ Total Transit Time: <strong>Within 24 Hours (Direct Farm Dispatch)</strong></p>
            <p>📈 Farmer Realization: <strong>+35% Higher Income</strong></p>
            <p>💰 Buyer Savings: <strong>15 - 25% Cheaper than Retail Supermarkets</strong></p>
          </div>
        </Card>
      </div>

      {/* 3 Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <Card className="p-5 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-forest-50 dark:bg-forest-950 flex items-center justify-center text-forest dark:text-leaf">
            <TrendingUp className="w-5 h-5" />
          </div>
          <h4 className="font-heading font-bold text-sm text-ink dark:text-dark-text">Full Farmer Realization</h4>
          <p className="text-xs text-ink-muted dark:text-dark-textMuted leading-relaxed">
            By eliminating local dalals and arhtiyas, South Indian cultivators take home the entire realization of their hard work.
          </p>
        </Card>

        <Card className="p-5 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-harvest/20 flex items-center justify-center text-harvest">
            <Truck className="w-5 h-5" />
          </div>
          <h4 className="font-heading font-bold text-sm text-ink dark:text-dark-text">Equipment Sharing Economy</h4>
          <p className="text-xs text-ink-muted dark:text-dark-textMuted leading-relaxed">
            Tractor, puddler & drone owners monetize idle machinery while smallholder farmers access mechanization at low daily rates.
          </p>
        </Card>

        <Card className="p-5 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-forest-50 dark:bg-forest-950 flex items-center justify-center text-forest dark:text-leaf">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h4 className="font-heading font-bold text-sm text-ink dark:text-dark-text">TNAU & ICAR Verified Quality</h4>
          <p className="text-xs text-ink-muted dark:text-dark-textMuted leading-relaxed">
            Every batch of foundation seed and organic fertilizer is tested for germination percentage and GI authenticity.
          </p>
        </Card>
      </div>
    </div>
  );
};
