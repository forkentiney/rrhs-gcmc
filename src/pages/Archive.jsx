import Nav from '../components/Nav';
import Header from '../components/Header';
import Footer from '../components/Footer';
import downloadIcon from '../assets/download.svg';

function Main() {
	return (
		<main className="flex column">
			<ul>
				<li><a className="flex" href="rrgcmc20261228.zip" download>Fall 2024 - December 2026<img className="icon" src={downloadIcon} alt=""/></a></li>
			</ul>
		</main>
	)
}

export default function Archive() {
	return (
		<div id="main" className="flex column">
			<Header title="Archives" />
			<Nav />
			<Main />
			<Footer />
		</div>
	);
};
