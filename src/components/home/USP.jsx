import { ClipboardCheck, ShieldCheck, BadgeCheck, CalendarCheck, Wrench, Gauge } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'

const USP_LIST = [
  {
    icon: ClipboardCheck,
    title: 'Báo giá minh bạch trước khi làm',
    desc: 'Liệt kê chi tiết hạng mục & vật tư, chỉ tiến hành khi khách hàng đồng ý.',
  },
  {
    icon: ShieldCheck,
    title: 'Không tự ý phát sinh chi phí',
    desc: 'Mọi phát sinh kỹ thuật đều được kiểm tra, tư vấn và xác nhận trước.',
  },
  {
    icon: BadgeCheck,
    title: 'Phụ tùng chính hãng 100%',
    desc: 'Cam kết linh kiện, dầu nhớt chính hãng có tem mác và xuất xứ rõ ràng.',
  },
  {
    icon: CalendarCheck,
    title: 'Bảo hành đến 24 tháng',
    desc: 'Chế độ bảo hành dài hạn, hỗ trợ kiểm tra định kỳ hoàn toàn miễn phí.',
  },
  {
    icon: Wrench,
    title: 'Thợ 10+ năm kinh nghiệm',
    desc: 'Đội ngũ kỹ thuật viên lành nghề, am hiểu sâu sắc mọi dòng xe.',
  },
  {
    icon: Gauge,
    title: 'Máy chẩn đoán lỗi hiện đại',
    desc: 'Đọc lỗi chuyên sâu bằng thiết bị lập trình máy tính thế hệ mới.',
  },
]

/**
 * USP Section — 6 cam kết cốt lõi của Gara Hùng Dũng.
 */
export default function USP() {
  return (
    <section className="py-16 lg:py-24 bg-neutral-950 relative overflow-hidden" aria-labelledby="usp-heading">
      
      {/* Background Glow Deco */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[150px] rounded-full" />
      </div>

      <div className="container-custom relative z-10">
        <SectionTitle
          eyebrow="Cam kết chất lượng"
          title="Vì sao 5.000+ chủ xe tin tưởng Gara Hùng Dũng"
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {USP_LIST.map(({ icon: Icon, title, desc }, index) => (
            <div
              key={title}
              className="group relative rounded-2xl bg-neutral-900/80 border border-white/10 p-6 lg:p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 flex flex-col justify-between overflow-hidden"
            >
              {/* Background index watermark */}
              <span className="absolute -right-2 -bottom-4 text-7xl font-black text-white/[0.03] group-hover:text-primary/[0.08] transition-colors select-none">
                0{index + 1}
              </span>

              <div>
                {/* Icon Wrapper */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-md shadow-primary/10">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>

                {/* Content */}
                <h3 className="mt-5 text-lg font-bold text-white group-hover:text-primary transition-colors leading-snug">
                  {title}
                </h3>

                <p className="mt-2 text-sm text-gray-400 leading-relaxed font-normal">
                  {desc}
                </p>
              </div>

              {/* Accent Line */}
              <div className="mt-6 w-8 h-0.5 bg-white/10 group-hover:w-full group-hover:bg-primary transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}