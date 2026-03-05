import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Lightbox from 'yet-another-react-lightbox'
import './App.css'

function App() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <>
      <h1>Aminita Art</h1>
      <Lightbox
        open={isLightboxOpen}
        close={() => setIsLightboxOpen(false)}
        slides={[
          { src: reactLogo } 
        ]}
      />
      <div className="card">
        <p>
          [Intro / Splash]
        </p>
        <p>
          <button
            onClick={()=>setIsLightboxOpen(true)}
          >
            Open Lightbox
          </button>
        </p>
        <p>
          [Events]
        </p>
        <p>
          [Contact]
        </p>
      </div>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
    </>
  )
}

export default App
