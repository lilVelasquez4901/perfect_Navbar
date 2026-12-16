const mainMenu = [
  { id: "home", label: "Home", href: "#home" },
  {
    id: "club",
    label: "Club Services",
    children: [
      { id: "drink", label: "Bottomless Drink Offers", href: "#drinks" },
      { id: "hibachi", label: "Hibachi Chef", href: "#hibachi" }
    ]
  },
  { id: "contact", label: "Contact", href: "#contact" },
  { id: "reserve", label: "Reservations", children: [
    { id: "pool", label: "Pool Room w/ cues", href:"#pool" },
    { id: "night", label: "Night (laser) Tag", href:"#night" }
  ]}
];

export default mainMenu