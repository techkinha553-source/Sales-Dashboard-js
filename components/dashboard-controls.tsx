'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface DashboardControlsProps {
  onYearChange: (year: number) => void
  onModeChange: (mode: 'actual' | 'forecast' | 'both') => void
  onThresholdChange: (threshold: number) => void
  currentYear: number
  currentMode: 'actual' | 'forecast' | 'both'
}

export function DashboardControls({
  onYearChange,
  onModeChange,
  onThresholdChange,
  currentYear,
  currentMode,
}: DashboardControlsProps) {
  const [threshold, setThreshold] = useState(0)

  const handleThresholdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0
    setThreshold(value)
    onThresholdChange(value)
  }

  return (
    <div className="w-full bg-card border border-border rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {/* Year Selection */}
        <div className="space-y-2">
          <Label htmlFor="year" className="text-sm font-medium">
            Select Year
          </Label>
          <Select value={currentYear.toString()} onValueChange={(val) => onYearChange(parseInt(val))}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2022">2022</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Mode Selection */}
        <div className="space-y-2">
          <Label htmlFor="mode" className="text-sm font-medium">
            Display Mode
          </Label>
          <Select value={currentMode} onValueChange={(val: any) => onModeChange(val)}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="actual">Actual</SelectItem>
              <SelectItem value="forecast">Forecast</SelectItem>
              <SelectItem value="both">Both</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Threshold Filter */}
        <div className="space-y-2">
          <Label htmlFor="threshold" className="text-sm font-medium">
            Sales Threshold ($)
          </Label>
          <Input
            id="threshold"
            type="number"
            placeholder="Enter threshold"
            value={threshold}
            onChange={handleThresholdChange}
            className="w-full"
          />
        </div>

        {/* Reset Button */}
        <div className="pt-2">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              setThreshold(0)
              onThresholdChange(0)
            }}
          >
            Reset Filters
          </Button>
        </div>
      </div>
    </div>
  )
}
