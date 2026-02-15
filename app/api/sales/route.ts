import { NextRequest, NextResponse } from 'next/server'

// Mock sales data inspired by Kaggle datasets
const generateSalesData = (year: number) => {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ]

  const baseValue = year === 2024 ? 85000 : year === 2023 ? 72000 : 58000

  return months.map((month, index) => {
    const variance = Math.sin(index * 0.5) * 0.3 + (Math.random() - 0.5) * 0.2
    const actual = Math.round(baseValue * (1 + variance) * (1 + index * 0.02))
    // Forecast is slightly optimistic (5-15% higher)
    const forecast = Math.round(actual * (1 + (Math.random() * 0.1 + 0.05)))
    
    return {
      month,
      actual,
      forecast,
      loss: Math.round(actual * 0.15),
    }
  })
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const year = parseInt(searchParams.get('year') || '2024')
    const threshold = parseInt(searchParams.get('threshold') || '0')

    const data = generateSalesData(year)

    // Apply threshold filter
    const filteredData = threshold > 0 
      ? data.filter(item => item.actual >= threshold)
      : data

    // Calculate KPI metrics
    const totalSales = data.reduce((sum, item) => sum + item.actual, 0)
    const totalForecast = data.reduce((sum, item) => sum + item.forecast, 0)
    const totalLoss = data.reduce((sum, item) => sum + item.loss, 0)
    const avgProfit = Math.round((totalSales - totalLoss) / 12)

    const metrics = {
      totalSales,
      totalForecast,
      totalLoss,
      profit: totalSales - totalLoss,
      avgProfit,
      forecastedGrowth: Math.round(((totalForecast - totalSales) / totalSales) * 100),
    }

    return NextResponse.json({
      year,
      data: filteredData,
      metrics,
      fullData: data, // For chart visualization
    })
  } catch (error) {
    console.error('Sales API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch sales data' },
      { status: 500 }
    )
  }
}
