/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: `phcpa2`,
    siteUrl: `https://www.yourdomain.tld`,
  },
  plugins: [
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: `news`,
        path: `${__dirname}/data/news`,
      }
    },
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: `upcoming`,
        path: `${__dirname}/data/upcoming`,
      }
    },
    "gatsby-plugin-mdx"
  ],
}
