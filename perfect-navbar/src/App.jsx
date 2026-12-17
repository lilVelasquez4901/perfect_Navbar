import Navbar from './components/Navbar';
import rustedMenu from './dataMimic'

function App() {

  return (
    <>
      <h1>Sunset Rose Bar</h1>
      <Navbar/>
      <Navbar tabs={rustedMenu}/>
    </>
  )
}

export default App
