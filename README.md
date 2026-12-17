# perfect_Navbar
SITE IDEA: Bar / Club type
# part 1
1. Passing props of the brand (string of name), items (the array and their children), and a specific theme hopefully per section of the navbar (individual themes for the objects and their children)
2. Component tree should go as navbar > navitem > submenu > subitem (if it existed)
3. The component that should own the state that tracks should be the navbar itself. As everything within should be its children, not the submenus or the items themselves.
# part 3
1. The prediction was true in the that navbar hosts the state. Though my reasoning to why was far different. As I assumed useState on every item didn't matter if it wasn't selected rather than the many collisions caused if every state is active at once.
# part 4
1. Had to edit Navbar, before the second navbar, it didn't use useRef but rather useEffect. It only accounted for its own dropdown so it wouldn't close a secondary dropdown from the second navbar
also confusing the escape method which navbar to close. However, the only difference made to App.jsx after the changes in Navbar.jsx were the addition of importing secondary data (the mimic) for navbar 2 and
and giving a separate tab to navbar 2 as well. The only changes made to navbar.jsx were the addition of useRef, and altering of handlePointerDown() function to account for both dropdowns.
