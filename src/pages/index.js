import * as React from "react"
import Cta from "../components/Cta"
import Footer from "../components/Footer"
import Header from "../components/Header"
import Nav from "../components/Nav"
import News from "../components/News"
import Upcoming from "../components/Upcoming"
import About from "../components/About"
import WannaHelp from "../components/WannaHelp"
import FindOutMore from "../components/FindOutMore"
import WebsiteMetadata from "../components/WebsiteMetadata"

const IndexPage = () => {
  return (
    <main>
      <Header />
      <Nav />
      <News />
      <Upcoming />
      <Cta />
      <About />
      <WannaHelp />
      <FindOutMore />
      <Footer />
    </main>
  )
}

export default IndexPage

export const Head = () => <WebsiteMetadata />
