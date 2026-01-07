import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './components/Login/Login'
import Signup from './components/Signup/Signup'
import Dashboard from './components/Dashboard/Dashboard'

function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element = {<Dashboard/>}/>
        <Route path='/signup' element={<Signup/>} />
        <Route path='/login' element ={ <Login/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
