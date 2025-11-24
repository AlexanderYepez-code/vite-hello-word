import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import './App.css'

function App() {
  const user = "Samuel e Loris"

  return (
    <section>
      <h2 className='text-center'>Ciao {user} benvenuti al primo tentativo di React</h2>
    </section>
  );
}

export default App
