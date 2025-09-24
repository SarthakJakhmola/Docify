import './App.css'
import { Routes, Route } from 'react-router-dom';
import DashBoard from './Pages/DashBoard'
import Auth from './Pages/Auth'
import Home from './Pages/Home'
import { store } from './store'
import { Provider } from 'react-redux'
function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/auth' element={<Auth/>}/>
        <Route path='/dashboard' element={<DashBoard/>}/>
      </Routes>
    </>
  )
}

export default App
