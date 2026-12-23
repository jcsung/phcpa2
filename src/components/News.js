import * as React from "react";
import { graphql, useStaticQuery } from 'gatsby';
import DatedList from "./DatedList";

const News = () => {
  const raw = useStaticQuery(graphql`
    query {
      allMdx (sort: { frontmatter: { date: DESC } }) {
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
      emptyMessage="No updates at this time"
      parentClass="latest-updates"
      listIemClass="update-item"
      anchorName="latest-updates"
      header="Latest Update"
    />
  );
}

export default News;