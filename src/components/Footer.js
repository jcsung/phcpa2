import { Link } from "gatsby";
import { DateTime } from "luxon";
import * as React from "react";

const Footer = () => {
  const now = DateTime.fromObject({}, {zone: 'America/Los_Angeles'});
  return (
    <div className="footer">
      <div>Copyright &copy; PHCPA 2026{now.year > 2026 ? `-{now.year}` : ''}.  All rights reserved.</div>
      <div><Link to="/privacy">Privacy Policy</Link></div>
      <div><Link to="/terms">Terms of Use</Link></div>
    </div>
  );
}

export default Footer;