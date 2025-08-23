import React from 'react'
import {Routes , Route} from 'react-router-dom'
import Home from './pages/home'
import VideoRoom from './pages/videoroom'
function App() {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/room/:roomID' element ={<VideoRoom/>}/>
    </Routes>
  )
}

export default App