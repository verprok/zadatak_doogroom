import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import TerminiPregled from './pages/termini/TerminiPregled'
import TerminNovi from './pages/termini/TerminNovi'
import TerminPromjena from './pages/termini/TerminPromjena'
import Home from './pages/Home'

function App() {
  return (
    <Container>
      <Izbornik />
      <Routes>
        <Route path={RouteNames.HOME} element={<Home />} />
        <Route path={RouteNames.TERMINI} element={<TerminiPregled />} />
        <Route path={RouteNames.TERMINI_NOVI} element={<TerminNovi />} />
        <Route path={RouteNames.TERMINI_PROMJENA} element={<TerminPromjena />} />
      </Routes>
      <hr />
      DoGroom | Veronika Prokes Gracek
    </Container>
  )
}

export default App
