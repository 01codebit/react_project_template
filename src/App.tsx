import './App.css'

import MapGL from './components/Map'
import UILayer from './components/layers/UILayer'
import PanelsLayer from './components/layers/PanelsLayer'

function App() {
  return (
    <>
      <MapGL />
      <UILayer />
      <PanelsLayer />
    </>
  )
}

export default App