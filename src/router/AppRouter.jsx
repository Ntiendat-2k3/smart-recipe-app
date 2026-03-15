import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ROUTES } from './routes'
import { PageWrapper } from '@/components/layout'
import { HomePage } from '@/pages/HomePage'
import { ResultPage } from '@/pages/ResultPage'
import { DetailPage } from '@/pages/DetailPage'
import { SavedPage } from '@/pages/SavedPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <PageWrapper>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.RESULT} element={<ResultPage />} />
          <Route path={ROUTES.DETAIL} element={<DetailPage />} />
          <Route path={ROUTES.SAVED} element={<SavedPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageWrapper>
    </BrowserRouter>
  )
}
