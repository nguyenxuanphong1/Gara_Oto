import { useParams } from 'react-router-dom'

export default function ServiceDetail() {
  const { slug } = useParams()

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Chi tiết dịch vụ</h1>
      <p className="text-slate-400 mt-2">Slug hiện tại: {slug}</p>
      <p className="text-slate-400 mt-2">
        Nội dung chi tiết dịch vụ sẽ được lấy từ src/data/services.js ở Phase Data.
      </p>
    </div>
  )
}