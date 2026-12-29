import { Link } from 'react-router';

export default function Nav() {
	return (
		<nav className="flex centered wrap">
			<Link to="/">Home</Link>
			<Link to="https://rrgc.brookstock.net/">Map</Link>
			<Link to="https://docs.google.com/forms/d/e/1FAIpQLSfGzxDG8GCxsz4xRrTPk6PMQwGBnVlqTQlhNqsfHuFBiL5TQw/viewform">Whitelist</Link>
			<Link to="/archive">Archives</Link>
		</nav>
	);
};
