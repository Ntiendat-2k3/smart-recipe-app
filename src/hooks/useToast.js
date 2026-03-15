import { useContext } from 'react'
import { ToastContext } from '@/providers/ToastProvider'

/**
 * Hook to show toast notifications
 * @returns {{ showToast: (message: string, type?: 'success'|'error'|'warning'|'info') => void }}
 */
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}
