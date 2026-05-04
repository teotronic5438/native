import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Productos from './pages/Productos'
import Footer from './components/Footer'

function App({ nombre }) {

  return (
    <>
      <Navbar />
      {/* <Home nombre={nombre} /> */}
      <Productos nombre={nombre} />
      <Footer />
    </>
  )
}

export default App