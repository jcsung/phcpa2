import * as React from "react";

const Nav = () => {
  return (
    <nav className="nav">
      <ul>
        <li className="nav-item"><a href="#latest-updates">Latest Update</a></li>
        <li className="nav-item"><a href="#upcoming-events">Upcoming Events</a></li>
        <li className="nav-item"><a href="#about-us">About Us</a></li>
        <li className="nav-item"><a href="#wanna-help">Wanna Help?</a></li>
        <li className="nav-item"><a href="#find-out-more">Find Out More</a></li>
      </ul>
    </nav>
  );
}

export default Nav;