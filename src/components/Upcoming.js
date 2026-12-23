import * as React from "react";
import { graphql, useStaticQuery } from 'gatsby';
import DatedList from "./DatedList";

const Upcoming = () => {
  const raw = useStaticQuery(graphql`
    query {
      allMdx (sort: { frontmatter: { date: ASC } }) {
        nodes {
          frontmatter {
            date(formatString: "MM/D/YYYY")
            title
          }
          body
        }
      }
    }
  `);
  const data = raw.allMdx.nodes.map(
    node => {
      return {
        date: node.frontmatter.date,
        url: node.body,
        value: node.frontmatter.title,
      }
    }
  );
  return (
    <DatedList
      data={data}
      emptyMessage="No upcoming events"
      parentClass="upcoming-events"
      listItemClass="upcoming-item"
      anchorName="upcoming-events"
      header="Upcoming Events"
    />
  );
}

export default Upcoming;