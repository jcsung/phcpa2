import * as React from "react";
import { graphql, useStaticQuery } from 'gatsby';
import DatedList from "./DatedList";

const News = () => {
  const raw = useStaticQuery(graphql`
    query {
      allFile(
        filter: {
          sourceInstanceName: { eq: "news" }
          extension: { eq: "mdx" }
        },
        sort: {
          childMdx: {
            frontmatter: {
              date: DESC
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
      emptyMessage="No updates at this time"
      parentClass="latest-updates"
      listIemClass="update-item"
      anchorName="latest-updates"
      header="Latest Update"
    />
  );
}

export default News;