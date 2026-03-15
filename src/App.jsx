import { QueryProvider, ToastProvider, ThemeProvider } from '@/providers'
import { AppRouter } from '@/router'

export default function App() {
  return (
    <ThemeProvider>
      <QueryProvider>
        <ToastProvider>
          <AppRouter />
        </ToastProvider>
      </QueryProvider>
    </ThemeProvider>
  )
}
