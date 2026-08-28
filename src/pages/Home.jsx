import Hero from '../components/home/Hero.jsx'
import USP from '../components/home/USP.jsx'
import ServiceGrid from '../components/home/ServiceGrid.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <USP />
      <ServiceGrid />
      {/* Process, BookingCTA, RescueBanner, ReviewSection,
          FAQSection, BlogPreview... sẽ được thêm ở các Phase tiếp theo */}
    </>
  )
}