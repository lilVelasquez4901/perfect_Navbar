import onSelect from './NavItem'
export default function SubMenu({ items }) {
    return (
            <ul className="submenu" onClick={onSelect}>
                {items.map((child) => (
                    <li key={child.id}><a href={child.href}>{child.label}</a></li>
                ))}
            </ul>
    );
}