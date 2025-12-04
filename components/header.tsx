"use client"

import { useState, useEffect } from "react"
import { Menu, X, Bell, Settings, User, LogOut, AlertCircle, Moon, Sun, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useTheme } from "next-themes"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()
  const notificationCount = 3

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="fixed top-0 w-full z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center shadow-md"></div>
            <span className="font-bold text-xl text-teal-600 dark:text-teal-400">BikeGuard</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition font-medium">
              Accueil
            </Link>
            <Link href="/dashboard" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition font-medium">
              Tableau de bord
            </Link>
            <Link href="/alerts" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition font-medium">
              Alertes
            </Link>
            <Link href="/sms-logs" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition font-medium">
              SMS Logs
            </Link>
            <Link href="#pricing" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition font-medium">
              Tarifs
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:bg-teal-50 dark:hover:bg-slate-800" 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              title={mounted && theme === "dark" ? "Mode clair" : "Mode sombre"}
            >
              {mounted && theme === "dark" ? (
                <Sun size={20} className="text-slate-700 dark:text-slate-300" />
              ) : (
                <Moon size={20} className="text-slate-700 dark:text-slate-300" />
              )}
            </Button>

            <Button variant="ghost" size="icon" className="relative hover:bg-teal-50 dark:hover:bg-slate-800" asChild>
              <Link href="/alerts">
                <Bell size={20} className="text-slate-700 dark:text-slate-300" />
                {notificationCount > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md">
                    {notificationCount}
                  </span>
                )}
              </Link>
            </Button>

            <Button variant="ghost" size="icon" className="hover:bg-slate-100 dark:hover:bg-slate-800" asChild>
              <Link href="/settings">
                <Settings size={20} className="text-slate-700 dark:text-slate-300" />
              </Link>
            </Button>

            <Button variant="ghost" size="icon" className="hover:bg-teal-50 dark:hover:bg-slate-800" asChild>
              <Link href="/sms-logs">
                <MessageSquare size={20} className="text-slate-700 dark:text-slate-300" />
              </Link>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                  <User size={20} className="text-slate-700 dark:text-slate-300" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Jean Dupont</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">jean.dupont@example.com</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard">
                    <User className="mr-2 h-4 w-4" />
                    Tableau de bord
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/alerts">
                    <AlertCircle className="mr-2 h-4 w-4" />
                    Alertes
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    Paramètres
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/sms-logs">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    SMS Logs
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600 dark:text-red-400">
                  <LogOut className="mr-2 h-4 w-4" />
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button className="bg-teal-500 text-white hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 shadow-md" asChild>
              <Link href="/dashboard">Commencer</Link>
            </Button>
          </div>

          <button className="md:hidden text-slate-700 dark:text-slate-300" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Button 
              variant="ghost" 
              className="w-full justify-start hover:bg-teal-50 dark:hover:bg-slate-800" 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {mounted && theme === "dark" ? (
                <>
                  <Sun className="mr-2 h-4 w-4" />
                  Mode clair
                </>
              ) : (
                <>
                  <Moon className="mr-2 h-4 w-4" />
                  Mode sombre
                </>
              )}
            </Button>
            <Link
              href="/dashboard"
              className="block px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-slate-800 rounded"
            >
              Tableau de bord
            </Link>
            <Link
              href="/alerts"
              className="block px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-slate-800 rounded"
            >
              Alertes
            </Link>
            <Link href="/" className="block px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-slate-800 rounded">
              Accueil
            </Link>
            <Link
              href="#pricing"
              className="block px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-slate-800 rounded"
            >
              Tarifs
            </Link>
            <Button className="w-full mt-2 bg-teal-500 text-white hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700" asChild>
              <Link href="/dashboard">Commencer</Link>
            </Button>
            <Link href="/sms-logs" className="block px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-slate-800 rounded">
              SMS Logs
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
