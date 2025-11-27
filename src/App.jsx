import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import FormSection from './components/FormSection'


function App() {
  const [fullData, setFullData] = useState([]);

  return (
    <div className='d-flex flex-column gap-3'>
    <NavBar count={fullData.length}/>
    <FormSection fullData={fullData} setFullData={setFullData}/>
    </div>
  )
}

export default App
