import React from 'react';
import { ShieldCheck, Truck, Users, Scale, Award, Headphones } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const trustPoints = [
    {
      icon: <Users className="w-5 h-5 text-forest dark:text-leaf" />,
      title: '0% Middleman Cut',
      desc: 'Farmers keep 100% of the sale value without APMC dalal commissions.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-leaf" />,
      title: 'Verified Kisan & Suppliers',
      desc: 'Aadhaar, Land Record (Khasra) & GST verified sellers only.',
    },
    {
      icon: <Truck className="w-5 h-5 text-harvest" />,
      title: 'Farm Gate to Doorstep',
      desc: 'GPS-tracked pickup from field straight to your warehouse or doorstep.',
    },
    {
      icon: <Scale className="w-5 h-5 text-soil-light dark:text-harvest" />,
      title: 'Transparent Mandi Rates',
      desc: 'Real-time price comparisons with live APMC mandi benchmarks.',
    },
  ];

  return (
    <div className="bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-2xl p-6 shadow-soft-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-mist dark:divide-dark-border">
        {trustPoints.map((point, index) => (
          <div key={index} className={`flex items-start gap-3.5 ${index > 0 ? 'sm:pl-6 pt-4 sm:pt-0' : ''}`}>
            <div className="w-11 h-11 rounded-xl bg-mist-light dark:bg-dark-cardElevated flex items-center justify-center shrink-0">
              {point.icon}
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm text-ink dark:text-dark-text">
                {point.title}
              </h3>
              <p className="text-xs text-ink-muted dark:text-dark-textMuted mt-1 leading-relaxed">
                {point.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
