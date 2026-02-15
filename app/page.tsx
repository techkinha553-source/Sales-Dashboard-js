'use client'

import { useState, useEffect } from 'react'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import { Navbar } from '@/components/navbar'
import { KPICard } from '@/components/kpi-card'
import { SalesChart } from '@/components/sales-chart'
import { DashboardControls } from '@/components/dashboard-controls'

interface SalesData {
  month: string
  actual: number
  forecast: number
}

interface Metrics {
  totalSales: number
  totalForecast: number
  totalLoss: number
  profit: number
  avgProfit: number
  forecastedGrowth: number
}

export default function Page() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [currentYear, setCurrentYear] = useState(2024)
  const [currentMode, setCurrentMode] = useState<'actual' | 'forecast' | 'both'>('both')
  const [threshold, setThreshold] = useState(0)
  const [data, setData] = useState<SalesData[]>([])
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentTheme, setCurrentTheme] = useState('dark')

  useEffect(() => {
    fetchSalesData(currentYear, threshold)
  }, [currentYear, threshold])

  const fetchSalesData = async (year: number, thresh: number) => {
    try {
      setLoading(true)
      const response = await fetch(
        `/api/sales?year=${year}&threshold=${thresh}`
      )
      const result = await response.json()
      
      setData(result.fullData || result.data)
      setMetrics(result.metrics)
    } catch (error) {
      console.error('Error fetching sales data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <SidebarProvider defaultOpen={sidebarOpen}>
      <div className="flex h-screen bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
            currentTheme={currentTheme}
            onThemeChange={setCurrentTheme}
          />
          
          {/* Main Content */}
          <main className="flex-1 overflow-auto bg-background">
            <div className="p-4 md:p-6 max-w-7xl mx-auto">
              {/* Page Header */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-foreground mb-2">Sales Analytics</h2>
                <p className="text-muted-foreground">
                  Monitor your sales performance with real-time insights and forecasts
                </p>
              </div>

              {/* Dashboard Controls */}
              <DashboardControls
                currentYear={currentYear}
                currentMode={currentMode}
                onYearChange={setCurrentYear}
                onModeChange={setCurrentMode}
                onThresholdChange={setThreshold}
              />

              {/* KPI Cards */}
              {!loading && metrics && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <KPICard
                    title="Total Sales"
                    value={metrics.totalSales}
                    icon="sales"
                    trend={{
                      value: 12,
                      isPositive: true,
                    }}
                  />
                  <KPICard
                    title="Profit"
                    value={metrics.profit}
                    icon="profit"
                    trend={{
                      value: 8,
                      isPositive: true,
                    }}
                  />
                  <KPICard
                    title="Future Sales (Forecast)"
                    value={metrics.totalForecast}
                    icon="forecast"
                    trend={{
                      value: metrics.forecastedGrowth,
                      isPositive: true,
                    }}
                  />
                  <KPICard
                    title="Total Loss"
                    value={metrics.totalLoss}
                    icon="loss"
                    trend={{
                      value: -3,
                      isPositive: false,
                    }}
                  />
                </div>
              )}

              {/* Charts */}
              {!loading && data.length > 0 && (
                <div className="grid grid-cols-1 gap-6">
                  <SalesChart
                    data={data}
                    year={currentYear}
                    mode={currentMode}
                  />
                </div>
              )}

              {loading && (
                <div className="flex items-center justify-center h-96">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading sales data...</p>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
