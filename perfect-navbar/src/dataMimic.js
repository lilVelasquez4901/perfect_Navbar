const rustedMenu = [
  { id: "lobby", label: "Lobby", href: "#lobby" },
  {
    id: "inn",
    label: "Inn Services",
    children: [
      { id: "transport", label: "Transportation Elsewhere", href: "#transport" },
      { id: "supply", label: "Resupply Room Supplies", href: "#resupply" }
    ]
  },
  { id: "request", label: "Request", href: "#request" },
  { id: "dation", label: "Accomodations", children: [
    { id: "sing", label: "Single Bed", href:"#sing" },
    { id: "doub", label: "Double Bed", href:"#doub" }
  ]}
];

export default rustedMenu