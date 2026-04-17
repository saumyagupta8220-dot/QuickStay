import React from 'react'
import Hero from'../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import Navbar from '../components/NavBar'
import ExclusiveOffers from '../components/ExclusiveOffers'
import Testimonial from '../components/Testimonial'
import NewsLetter from '../components/NewsLetter'


const Home=() => {
  return (
    <>
      <Hero/>
      <Navbar/>
      <FeaturedDestination/>
      <ExclusiveOffers/>
      <Testimonial/>
      <NewsLetter/>
      
      
    </>
  )
}
export default Home


