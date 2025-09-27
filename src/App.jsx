import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react';
function Navbar() {
  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="bg-blue-900 text-white fixed top-0 w-full z-50 shadow-md sm:text-3xl md:text-4xl">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex justify-center items-center h-16">
        <h2 className="text-4xl font-bold text-orange-400 flex justify-center align-middle ">My Portfolio</h2>
        <ul className="flex ml-5 space-x-6 text-lg items-end">
          <li><button onClick={() => scrollTo('hero')} className="hover:text-blue-400">Hero</button></li>
          <li><button onClick={() => scrollTo('about')} className="hover:text-yellow-400">About</button></li>
          <li><button onClick={() => scrollTo('hobbies')} className="hover:text-red-400">Hobbies</button></li>
        </ul>
      </nav>
    </header>
  );
}
function App() {
 
  const textToRead = `Hi! My name is Mayank Kumar Acharya. 
  I'm a passionate developer learning full-stack development.
  I love solving problems, building UIs , and exploring tech. My main goal is not to beat anyone in the race, but to improve my skill levels, throughout my life, being in any domain of life`;

  const speakText = () => {
    const utterance = new SpeechSynthesisUtterance(textToRead);
    window.speechSynthesis.speak(utterance);
  };
  

  return (
    

    <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col items-center space-y-8 sm:text-3xl md:text-4xl ">
     
      <Navbar/>

      <div className="text-3xl text-amber-500 flex items-center mt-8 font-bold justify-center sm:text-3xl md:text-4xl underline decoration-amber-500 underline-offset-6">HERO SECTION</div>
      <img
        src="https://static1.srcdn.com/wordpress/wp-content/uploads/2023/09/best-anime-of-all-time.jpg"
        alt="My Profile"
        className="w-40 h-40 rounded-full object-cover shadow-lg bg-amber-50 transition-transform duration-300 hover:scale-105"
      />
      
      
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-pink-400 drop-shadow-lg underline decoration-pink-400 underline-offset-6">About Me</h2>
        <p className="max-w-md text-lg leading-relaxed">
          Hii! My name is Mayank Kumar Acharya. <br />
          I'm a passionate developer learning full-stack development. <br />
          I love solving problems, building cool UIs, and exploring tech!
        </p>
        <button
          onClick={speakText}
          className="bg-pink-500 hover:bg-blue-600 px-4 py-2 rounded text-white"
        >
          Click Me For Surprise
        </button>
      </div>

      
      <div className="w-full max-w-xl text-left mt-8 sm:text-3xl md:text-4xl">
        <h2 className="text-2xl font-semibold text-green-400 underline decoration-green-400 underline-offset-6 drop-shadow-lg">Hobbies & Interests :</h2>
        <ul className="list-disc pl-6 mt-4 space-y-0.5 text-white text-lg">
          <li>Coding competitive problems</li>
          <li>Listening to music</li>
          <li>Playing cricket</li>
          <li>Learning new things about everything i like</li>
        </ul>
        <div className="text-xl text-blue-500 items-end sm:text-2xl md:text-3xl underline decoration-blue-400 underline-offset-6 drop-shadow-lg">Contact Details :
          <li className="text-pink-400 font-bold text-xs mt-2 underline decoration-black">Phone N0 : 700-XXX-XXXX</li>
          <li className="text-pink-400 font-bold text-xs mt-2 underline decoration-black">Email Add : mayank@gmail.com</li>
        </div>
      </div>
    </div>
  );

}




export default App; 
