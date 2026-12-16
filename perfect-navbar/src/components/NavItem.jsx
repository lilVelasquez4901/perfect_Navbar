import { useState } from 'react';
import SubMenu from './SubMenu'

export default function NavItems({ item }) {
    const [open, setOpen ] = useState(false)

    if (!item.children) {
        return <li><a href={item.href}>{item.label}</a></li>
    }

    return (
        <li className="dropdown">
            {item.href ? <a href={item.href}>{item.label}</a> : <span>{item.label}</span>}
            <button type="button" aria-expanded={open} aria-label={`Toggle ${item.label} menu`} onClick={() => setOpen(!open)}>
                {open ? '^' : '˅'}
            </button>
            {open && <SubMenu items={item.children} />}
        </li>
    );
}