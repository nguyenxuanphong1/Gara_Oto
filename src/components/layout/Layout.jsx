import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import MobileCTA from './MobileCTA.jsx'

// Footer sẽ được xây dựng ở Phase riêng — chưa thuộc Phase này.
export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header />

      {/* pb dự phòng cho MobileCTA (64px + safe-area) trên mobile, bỏ ở desktop vì CTA chỉ hiện < lg */}
      <main className="flex-1 pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <Outlet />
      </main>

      <MobileCTA />

      {/* <Footer /> sẽ thêm ở Phase Footer */}
    </div>
  )
}