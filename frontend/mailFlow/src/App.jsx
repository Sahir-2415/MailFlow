import { useState } from 'react'
import Home from './pages/Home'
import './App.css'
import EmailForm from './components/EmailForm'
import SendButton from './components/SendButton'
function App() {
  return (
    <div className='app'>
          <Home></Home>
          <EmailForm></EmailForm>
          <SendButton></SendButton>
    </div>
  )
}

export default App
