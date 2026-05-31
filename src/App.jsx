import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggestions from './Suggestions'

function App() {
  return (
    <div className= "d-flex bg-secondary">
      <div className= "w-20 bg-white p-3"><Sidebar/></div>
      <div className= "w-50 bg-white p-3"><Feed/></div>
      <div className= "w-30 bg-white p-3"><Suggestions/></div>
    </div>
  )
}

export default App