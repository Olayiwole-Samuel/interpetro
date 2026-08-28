'use client';

import {
  Fuel,
  Wrench,
  Zap,
  HardHat,
  Building2,
  Truck,
  Warehouse,
  Drill,
  Flame,
  LineChart,
  Network,
  ShieldCheck,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';

// ✅ CHANGED: Updated icon map with new service icons
const iconMap: Record<string, LucideIcon> = {
  Fuel,
  Wrench,
  Zap,
  HardHat,
  Building2,
  Truck,
  Warehouse,

  // Keep old ones for fallback
  Drill,
  Flame,
  LineChart,
  Network,
  ShieldCheck,
};

interface ServiceCardProps {
  title: string;
  summary: string;
  icon: string;
  // ❌ REMOVED: detail prop (subsection explanations removed per MoM)
}

export function ServiceCard({ title, summary, icon }: ServiceCardProps) {
  const Icon = iconMap[icon] ?? Wrench;

  return (
    <Card data-reveal className="group p-8 flex flex-col hover:shadow-elevated hover:-translate-y-1.5 transition-all duration-300">
      {/* ✅ CHANGED: Larger icon container */}
      <div className="h-14 w-14 rounded-lg bg-brand-blue/10 flex items-center justify-center mb-5 group-hover:bg-brand-blue/20 transition-colors duration-300">
        <Icon className="h-7 w-7 text-brand-blue" />
      </div>
      {/* ✅ CHANGED: Larger heading font size (text-2xl) */}
      <h3 className="text-2xl font-bold text-ink leading-tight mb-3 group-hover:text-brand-blue transition-colors duration-300">
        {title}
      </h3>
      <p className="text-ink-muted text-sm leading-relaxed mb-6 flex-1">{summary}</p>
      {/* ❌ REMOVED: Dialog/View details button since subsection explanations are removed */}
    </Card>
  );
}