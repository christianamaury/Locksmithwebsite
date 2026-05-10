import logo from './logo.svg';
import './App.css';
//Importing Components
import {Header} from './components/Header'
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import {Gallery} from './components/Gallery';
//Importing Script
import { ScriptComp } from './components/ScriptComp';

function App() {
  return (
    <>
      <Header/>
      <Hero/>
      <About/>
      <Menu/>
      <Gallery/>
      <Contact/>
      <Footer/>
      <ScriptComp/>
    </>
  );
}

export default App;
