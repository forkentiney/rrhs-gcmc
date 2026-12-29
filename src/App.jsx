import { useState } from 'react';
import github from '../public/github.svg';
import './styles/App.css';

function Header() {
	return (
		<header className="flex centered">
      <h1>RRHS Game Club Minecraft Server</h1>
		</header>
	);
};

function Footer() {
	return (
   <footer className="flex centered">
     <a target="_blank" rel="noopener" href="https://github.com/forkentiney/rrhs-gcmc/">
       <img src={github} className="icon" alt="Github" />
     </a>
   </footer>
	);
};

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
			</div>
    </main>
	);
};

function App() {
  return (
		<div id="main" className="flex column">
			<Header />
			<Main />
			<Footer />
		</div>
  );
};

export default App
