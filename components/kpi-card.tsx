import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, TrendingDown, DollarSign, Zap } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  icon: 'profit' | 'sales' | 'forecast' | 'loss'
  trend?: {
    value: number
    isPositive: boolean
  }
  suffix?: string
}

export function KPICard({ title, value, icon, trend, suffix = '' }: KPICardProps) {
  const iconMap = {
    profit: <DollarSign className="w-6 h-6 text-emerald-500" />,
    sales: <Zap className="w-6 h-6 text-blue-500" />,
    forecast: <TrendingUp className="w-6 h-6 text-orange-500" />,
    loss: <TrendingDown className="w-6 h-6 text-red-500" />,
  }

  const bgColorMap = {
    profit: 'bg-emerald-500/10 border-emerald-500/20',
    sales: 'bg-blue-500/10 border-blue-500/20',
    forecast: 'bg-orange-500/10 border-orange-500/20',
    loss: 'bg-red-500/10 border-red-500/20',
  }

  const formatValue = (val: number | string) => {
    if (typeof val === 'string') return val
    if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`
    if (val >= 1000) return `$${(val / 1000).toFixed(1)}K`
    return `$${val.toFixed(0)}`
  }

  return (
    <Card className={`${bgColorMap[icon]} border transition-all hover:shadow-lg`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-foreground/80">
          {title}
        </CardTitle>
        {iconMap[icon]}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">
          {formatValue(value)}
          {suffix && <span className="text-lg ml-1">{suffix}</span>}
        </div>
        {trend && (
          <div className={`text-xs mt-2 flex items-center gap-1 ${
            trend.isPositive ? 'text-emerald-500' : 'text-red-500'
          }`}>
            {trend.isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{trend.isPositive ? '+' : ''}{trend.value}%</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
