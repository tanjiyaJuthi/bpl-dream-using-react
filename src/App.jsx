import { Suspense, useState } from 'react';
import { ToastContainer } from "react-toastify";
import './App.css';
import Banner from './components/Banner/Banner';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import Players from './components/Players/Players';
import Subscription from './components/Subscription/Subscription';

const playersPromise = fetch('/players.json').then(res => res.json());

function App() {
  const [coin, setCoin] = useState(5000000);

  return (
    <>
      <Navbar coin={coin} />

      <Banner />

      <Suspense
        fallback={<span className="loading loading-dots loading-xl"></span>}
      >
        <Players
          playersPromise={playersPromise} 
          coin={coin}
          setCoin={setCoin} 
        />
      </Suspense>

      <div className="relative">
        <div className="absolute inset-x-0 bottom-[85%] md:bottom-[78%] z-10">
          <Subscription />
        </div>

        <Footer />

      </div>

      <ToastContainer />
    </>
  )
}

export default App;
