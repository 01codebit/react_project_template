import './App.css'

import MapGL from './components/Map'
import { CardDemo } from './components/CardDemo'
import PostDemo from './components/PostDemo'

function App() {
  return (
    <>
      <PostDemo />
      <MapGL />
      <CardDemo />
    </>
  )
}

export default App