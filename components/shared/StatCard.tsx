import { Card, CardContent } from '@/components/ui/card';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color: string; // tailwind bg class mapping inside component if needed
  trend?: { value: number; label: string };
}

export default function StatCard({ title, value, subtitle, icon, color, trend }: StatCardProps) {
  return (
    <Card className="card-hover overflow-hidden border-border/50">
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-x-4">
          <div className="flex flex-col space-y-1">
            <span className="text-sm font-medium text-muted-foreground truncate">
              {title}
            </span>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-heading font-bold text-foreground tracking-tight">
                {value}
              </span>
            </div>
          </div>
          <div className={cn("h-12 w-12 rounded-full flex items-center justify-center flex-shrink-0", color)}>
            {icon}
          </div>
        </div>
        
        {(subtitle || trend) && (
          <div className="mt-4 flex items-center text-sm">
            {trend && (
              <span className={cn("flex items-center font-medium mr-2", trend.value >= 0 ? "text-success" : "text-destructive")}>
                {trend.value >= 0 ? <ArrowUpRight size={16} className="mr-0.5" /> : <ArrowDownRight size={16} className="mr-0.5" />}
                {Math.abs(trend.value)}%
              </span>
            )}
            {subtitle && <span className="text-muted-foreground truncate">{subtitle}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
