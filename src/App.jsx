import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import './App.css'
import languages from './assets/languages'


function App() {

  return (
    <>
      <header>
        <nav className="navbar bg-body-tertiary">
          <div className="container">
            <h1 className="navbar-brand mb-0">LEARN WEB DEVELOPMENT</h1>
          </div>
        </nav>
      </header>
      <div className="container pt-3 ">
        {languages.map((lenguage, index) => (

          <button key={index} type="button" className="btn btn-outline-primary mx-3">{lenguage.title}</button>
        ))}



      </div>

    </>
  )
}

export default App
