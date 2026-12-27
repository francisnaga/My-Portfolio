/** The heading of the view you are on is the page's h1. */
export default function Heading({ main, ...props }) {
  const Tag = main ? 'h1' : 'h2';
  return <Tag {...props} />;
}
