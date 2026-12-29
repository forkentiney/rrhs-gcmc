import { useState } from 'react';
import { Link } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import './styles/App.css';

function Main() {
	return (
		<main className="flex centered column">
      <p className="text-centered">Here is the official unofficial Game Club Minecraft Server Website!</p>
      <p className="text-centered">Server IP: mc.rrgc.brookstock.net</p>
      <p className="text-centered">Version: Java 26.3</p>
			<div className="flex centered wrap">
				<a className="button" target="_blank" rel="noopener" href="https://rrgc.brookstock.net">
      	  <button>Server Map</button>
      	</a>
      	<a className="button" target="_blank" rel="noopener" href="https://docs.google.com/forms/d/e/1FAIpQLSfGzxDG8GCxsz4xRrTPk6PMQwGBnVlqTQlhNqsfHuFBiL5TQw/viewform">
      	  <button>Whitelist Application</button>
      	</a>
				<Link to="/archive"><button>Archives</button></Link>
			</div>
    </main>
	);
};

function App() {
  return (
		<div id="main" className="flex column">
			<Header title="RRHS Game Club Minecraft Server"/>
			<Main />
			<Footer />
		</div>
  );
};

export default App
