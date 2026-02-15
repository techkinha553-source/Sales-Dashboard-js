'use client'

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

interface SalesChartProps {
  data: Array<{
    month: string
    actual: number
    forecast: number
  }>
  year: number
  mode: 'actual' | 'forecast' | 'both'
}

const COLORS = ['#3b82f6', '#f97316', '#10b981', '#f43f5e', '#8b5cf6']

export function SalesChart({ data, year, mode }: SalesChartProps) {
  const [chartType, setChartType] = useState<'line' | 'bar' | 'pie'>('line')

  const chartConfig = {
    actual: {
      label: 'Actual Sales',
      color: 'hsl(var(--chart-1))',
    },
    forecast: {
      label: 'Forecast Sales',
      color: 'hsl(var(--chart-2))',
    },
  }

  // Prepare data based on mode
  const displayData = data.map((item) => {
    if (mode === 'actual') {
      return { ...item, forecast: undefined }
    } else if (mode === 'forecast') {
      return { ...item, actual: undefined }
    }
    return item
  })

  // Convert CSS variables to actual colors
  const getColors = () => {
    const root = typeof document !== 'undefined' ? document.documentElement : null
    if (!root) return { actual: '#3b82f6', forecast: '#f97316' }
    
    const actualHsl = root.style.getPropertyValue('--chart-1')
    const forecastHsl = root.style.getPropertyValue('--chart-2')
    
    return {
      actual: actualHsl ? `hsl(${actualHsl})` : '#3b82f6',
      forecast: forecastHsl ? `hsl(${forecastHsl})` : '#f97316',
    }
  }

  const colors = getColors()

  const renderChart = () => {
    switch (chartType) {
      case 'bar':
        return (
          <BarChart data={displayData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" stroke="hsl(var(--foreground))" />
            <YAxis stroke="hsl(var(--foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
            />
            <Legend />
            {mode !== 'forecast' && (
              <Bar dataKey="actual" fill={colors.actual} name="Actual Sales" />
            )}
            {mode !== 'actual' && (
              <Bar dataKey="forecast" fill={colors.forecast} name="Forecast Sales" />
            )}
          </BarChart>
        )

      case 'pie':
        const pieData =
          mode === 'actual'
            ? data.map((item) => ({ name: item.month, value: item.actual }))
            : mode === 'forecast'
              ? data.map((item) => ({ name: item.month, value: item.forecast }))
              : data.map((item) => ({
                  name: item.month,
                  value: (item.actual + item.forecast) / 2,
                }))

        return (
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(entry) => `${entry.name}`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
            />
          </PieChart>
        )

      case 'line':
      default:
        return (
          <LineChart data={displayData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" stroke="hsl(var(--foreground))" />
            <YAxis stroke="hsl(var(--foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
            />
            <Legend />
            {mode !== 'forecast' && (
              <Line
                type="monotone"
                dataKey="actual"
                stroke={colors.actual}
                name="Actual Sales"
                dot={{ fill: colors.actual }}
                strokeWidth={2}
              />
            )}
            {mode !== 'actual' && (
              <Line
                type="monotone"
                dataKey="forecast"
                stroke={colors.forecast}
                name="Forecast Sales"
                strokeDasharray="5 5"
                dot={{ fill: colors.forecast }}
                strokeWidth={2}
              />
            )}
          </LineChart>
        )
    }
  }

  return (
    <Card className="col-span-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Sales Overview - {year}</CardTitle>
        <div className="flex gap-2">
          <Button
            variant={chartType === 'line' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('line')}
          >
            Line
          </Button>
          <Button
            variant={chartType === 'bar' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('bar')}
          >
            Bar
          </Button>
          <Button
            variant={chartType === 'pie' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('pie')}
          >
            Pie
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="w-full h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
