export const manifest = {
  screens: {
    scr_7qju9l: { name: "Dashboard", route: "/", state: { "activeTab": "dashboard" }, position: { "x": 160, "y": 220 } },
    scr_9tzass: { name: "Analytics", route: "/", state: { "activeTab": "analytics" }, position: { "x": 1560, "y": 220 } },
    scr_oxd692: { name: "Customers", route: "/", state: { "activeTab": "customers" }, position: { "x": 2960, "y": 220 } },
    scr_49vu2x: { name: "Orders", route: "/", state: { "activeTab": "orders" }, position: { "x": 4360, "y": 220 } },
    scr_ilpxbw: { name: "Reports", route: "/", state: { "activeTab": "reports" }, position: { "x": 5760, "y": 220 } },
    scr_ox7nfb: { name: "Settings", route: "/", state: { "activeTab": "settings" }, position: { "x": 7160, "y": 220 } }
  },
  sections: {
    sec_ea51q0: { name: "Dashboard Navigation", x: 0, y: 0, width: 8520, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_ea51q0", children: [
    { kind: "screen", id: "scr_7qju9l" },
    { kind: "screen", id: "scr_9tzass" },
    { kind: "screen", id: "scr_oxd692" },
    { kind: "screen", id: "scr_49vu2x" },
    { kind: "screen", id: "scr_ilpxbw" },
    { kind: "screen", id: "scr_ox7nfb" }]
  }]

};