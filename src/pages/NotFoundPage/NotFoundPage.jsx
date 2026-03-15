import { useNavigate } from 'react-router-dom'
import { Button } from '@ui'
import { ROUTES } from '@/router/routes'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      <span className="text-8xl mb-6">🍽️</span>
      <h1 className="text-4xl font-extrabold text-surface-800 mb-3">404</h1>
      <p className="text-xl text-surface-500 mb-2">Trang không tồn tại</p>
      <p className="text-surface-400 mb-8">Có vẻ như món bạn tìm không có trong thực đơn...</p>
      <Button variant="primary" size="lg" onClick={() => navigate(ROUTES.HOME)}>
        Về trang chủ
      </Button>
    </div>
  )
}
