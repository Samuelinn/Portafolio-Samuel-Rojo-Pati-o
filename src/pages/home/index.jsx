import React from 'react'
import styled from 'styled-components'
import Header from '../../components/Header'
import Hero from './Hero'
import Skills from './Skills'
import Projects from './Projects'
import Contact from './Contact'
import Footer from '../../components/Footer'

const HomeContainer = styled.div`
  min-height: 100vh;
`

const Home = () => {
  return (
    <HomeContainer>
      <Header />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </HomeContainer>
  )
}

export default Home