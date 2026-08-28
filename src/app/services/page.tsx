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
  type LucideIcon,
} from 'lucide-react';

import { Card } from '@/components/ui/card';

const iconMap: Record<string, LucideIcon> = {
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
};

interface ServiceCardProps {
  title: string;
  icon: string;
  // ❌ No summary prop
}

export function ServiceCard({ title, icon }: ServiceCardProps) {
  const Icon = iconMap[icon] ?? Wrench;

  return (
    <Card
      data-reveal
      className="group p-8 flex flex-col items-center text-center hover:shadow-elevated hover:-translate-y-1.5 transition-all duration-300"
    >
      <div className="h-14 w-14 rounded-lg bg-brand-blue/10 flex items-center justify-center mb-5 group-hover:bg-brand-blue/20 transition-colors duration-300">
        <Icon className="h-7 w-7 text-brand-blue" />
      </div>
      <h3 className="text-2xl font-bold text-ink leading-tight group-hover:text-brand-blue transition-colors duration-300">
        {title}
      </h3>
    </Card>
  );
}