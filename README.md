# perfect_Navbar
SITE IDEA: Bar / Club type
# part 1
1. Passing props of the brand (string of name), items (the array and their children), and a specific theme hopefully per section of the navbar (individual themes for the objects and their children)
2. Component tree should go as navbar > navitem > submenu > subitem 
3. The component that should own the state that tracks should be the navbar itself. As everything within should be its children, not the submenus or the items themselves.