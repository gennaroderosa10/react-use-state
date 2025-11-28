import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import './App.css'
import languages from './assets/languages'
import { useState } from "react";
import Button from './components/Button'


function App() {



  return (
    <>
      <header>
        <nav className="navbar bg-body-tertiary">
          <div className="container">
            <h1 className="navbar-brand mb-0">LEARN WEB DEVELOPMENT</h1>
          </div>
        </nav>

      </header >

      <Button />

    </>
  )
}

export default App
