import * as React from "react"
import Footer from "../components/Footer"
import Header from "../components/Header"
import Nav from "../components/Nav"

const IndexPage = () => {
  return (
    <main>
      <Header />
      <Nav />
      <div>Latest Updates</div>
      <div>Upcoming Events</div>
      <div>CTA Area</div>
      <div>About Us</div>
      <div>Wanna Help?</div>
      <div>Find out more...</div>
      <Footer />
    </main>
  )
}

export default IndexPage

export const Head = () => <title>Hello World</title>
