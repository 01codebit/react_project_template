import './App.css'

import MapGL from './components/Map'
import UILayer from './components/layers/UILayer'
import PanelsLayer from './components/layers/PanelsLayer'
import GetRequestDemo from './components/GetRequestDemo'

function App() {
  return (
    <>
      <MapGL />
      <UILayer />
      <PanelsLayer />
      <GetRequestDemo />
    </>
  )
}

export default App