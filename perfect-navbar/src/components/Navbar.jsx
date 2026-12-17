import { useState, useEffect, useRef } from 'react'
import mainMenu from '../data.js';
import NavItems from '../components/NavItem.jsx'

export default function Navbar ({ tabs = mainMenu }) {
  const [openId, setOpenId] = useState(null)
  const navRef = useRef(null)
  useEffect(() => {
    function handleKeyDown(event) {
      if(event.key === 'Escape'){
        setOpenId(null)
      }
    }

    function handlePointerDown(event){
      const dropdown = event.target.closest('dropdown');
      if (!dropdown || !navRef.current.contains(dropdown)) {
        setOpenId(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerDown', handlePointerDown)
    };
}, []);

  return (
    <nav ref={navRef}>
        <ul>
            {tabs.map((item) => <NavItems key={item.id} item={item} open={openId === item.id} onToggle={() => setOpenId(openId === item.id ? null : item.id)} onSelect={() => setOpenId(null)}/>)}    
        </ul>    
    </nav>
  )
}
