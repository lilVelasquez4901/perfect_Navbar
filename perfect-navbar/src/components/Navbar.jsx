import mainMenu from '../data.js';
import NavItems from '../components/NavItem.jsx'

function Navbar ({ tabs = mainMenu }) {
  return (
    <nav>
        <ul>
            {tabs.map((item) => <NavItems key={item.id} item={item} />)}    
        </ul>    
    </nav>
  )
}

export default Navbar