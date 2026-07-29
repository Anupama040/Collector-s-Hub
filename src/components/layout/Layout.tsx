import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { ToastStack } from '../common/ToastStack'

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto flex w-full max-w-7xl flex-1 px-3 py-4 sm:px-6 sm:py-6 lg:py-8">
        <div className="w-full">
          <Outlet />
        </div>
      </main>
      <footer className="border-t border-line/70 bg-card/50 py-6 text-center text-xs text-inkSoft">
        Collector's Hub — a catalog for people who keep things.
      </footer>
      <ToastStack />
    </div>
  )
}
