import * as React from "react";
import { graphql, useStaticQuery } from 'gatsby';
import DatedList from "./DatedList";

const Upcoming = () => {
  const raw = useStaticQuery(graphql`
    query {
      allFile(
        filter: {
          sourceInstanceName: { eq: "upcoming" }
          extension: { eq: "mdx" }
        },
        sort: {
          childMdx: {
            frontmatter: {
              date: ASC
            }
          }
        }
      ) {
        nodes {
          childMdx {
            frontmatter {
              date(formatString: "MM/D/YYYY")
              title
            }
            body
          }
        }
      }
    }
  `);
  const data = raw.allFile.nodes.map(
    node => {
      return {
        date: node.childMdx.frontmatter.date,
        url: node.childMdx.body,
        value: node.childMdx.frontmatter.title,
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