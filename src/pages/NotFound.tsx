import { Link } from "react-router-dom";

export default function NotFound() {
  return <section className="shell not-found">
    <p className="kicker">404</p><h1>Page not found</h1>
    <p>You can find the case studies and their source links in the project index.</p>
    <Link className="button primary" to="/#work">Browse projects</Link>
  </section>;
}
