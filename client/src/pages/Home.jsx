import ExclusiveOffers from '../components/ExclusiveOffers'
import FeaturedDestination from '../components/FeaturedDestination'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import LifestyleGallery from '../components/LifestyleGallery'
import NewsLetter from '../components/NewsLetter'
import Partners from '../components/Partners'
import Stats from '../components/Stats'
import Testimonial from '../components/Testimonial'

const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedDestination />
      <HowItWorks />
      <Partners />
      <ExclusiveOffers />
      <LifestyleGallery />
      <Testimonial />
      <NewsLetter />
    </>
  )
}

export default Home
