'use client'

import { useState } from 'react'
import { Menu, Search, Github, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface NavbarProps {
  onMenuClick: () => void
  title?: string
  onThemeChange?: (theme: string) => void
  currentTheme?: string
}

export function Navbar({ onMenuClick, title = 'Sales Dashboard', onThemeChange, currentTheme = 'dark' }: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false)

  const themes = [
    { label: 'Light', value: 'light' },
    { label: 'Dark', value: 'dark' },
    { label: 'Professional Blue', value: 'theme-blue' },
    { label: 'Professional Green', value: 'theme-green' },
  ]

  const handleThemeChange = (theme: string) => {
    document.documentElement.className = theme === 'light' ? '' : theme
    onThemeChange?.(theme)
  }

  return (
    <nav className="bg-sidebar border-b border-sidebar-border sticky top-0 z-50">
      <div className="flex items-center justify-between h-16 px-4 gap-4">
        {/* Left Section - Menu and Title */}
        <div className="flex items-center gap-4 flex-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <Menu className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold text-sidebar-primary hidden sm:block">
            {title}
          </h1>
        </div>

        {/* Right Section - Search, Theme, and GitHub */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative hidden md:block">
            {searchOpen ? (
              <Input
                autoFocus
                placeholder="Search..."
                className="w-48 bg-sidebar-accent text-sidebar-foreground placeholder:text-sidebar-foreground/50"
                onBlur={() => setSearchOpen(false)}
              />
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                className="text-sidebar-foreground hover:bg-sidebar-accent"
              >
                <Search className="w-5 h-5" />
              </Button>
            )}
          </div>

          {/* Theme Toggle */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-sidebar-foreground hover:bg-sidebar-accent"
              >
                {currentTheme === 'light' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-sidebar border-sidebar-border">
              {themes.map((theme) => (
                <DropdownMenuItem
                  key={theme.value}
                  onClick={() => handleThemeChange(theme.value)}
                  className="text-sidebar-foreground cursor-pointer hover:bg-sidebar-accent"
                >
                  {theme.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* GitHub Login */}
          <Button
            variant="ghost"
            size="icon"
            className="text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => window.open('https://github.com', '_blank')}
          >
            <Github className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </nav>
  )
}
