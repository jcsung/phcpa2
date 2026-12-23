import * as React from "react";
import { graphql, useStaticQuery } from 'gatsby';

const News = () => {
  const data = useStaticQuery(graphql`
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
  return (
    <div className="latest-updates">
      <h1><a id="latest-updates">Latest Update</a></h1>
      <ul>
        {data.allMdx.nodes.map(
          node => (
            <li className="update-item">
              <span className="date">{node.frontmatter.date}:</span>
              <a className="link" href={node.body} rel="noreferrer" target="_blank">{node.frontmatter.title}</a>
            </li>
          )
        )}
      </ul>
    </div>
  );
}

export default News;