import github from '../assets/github.svg';

export default function Footer() {
	return (
   <footer className="flex centered">
     <a target="_blank" rel="noopener" href="https://github.com/forkentiney/rrhs-gcmc/">
       <img src={github} className="icon" alt="Github" />
     </a>
   </footer>
	);
};
