import { Header } from '../Header'
import { Footer } from '../Footer'
import { ToastContainer } from '@ui'

export default function PageWrapper({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-surface-50 via-white to-primary-50/30 dark:from-[#2e1065] dark:via-[#1e0a44] dark:to-[#170832]">
      <Header />
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>
      <Footer />
      <ToastContainer />
    </div>
  )
}
