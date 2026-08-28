import { useParams } from 'react-router-dom'

export default function BlogDetail() {
  const { slug } = useParams()

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Chi tiết bài viết</h1>
      <p className="text-slate-400 mt-2">Slug hiện tại: {slug}</p>
    </div>
  )
}