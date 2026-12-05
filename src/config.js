/*
  Edit the content of this file for minor updates to the site.
*/

// ============================================================
// Defines the next upcoming event
// Used for
// - "Countdown"
// - "Ticker"
// - "Save the Date"
// ============================================================
const nextEvent = {
  description: "the coolest, queerest zine fest in Salt Lake City, Utah",
  countdown: {
    label: "GRID ZINE FEST COUNTDOWN",
    date: "2027-03-27",
    time: "12:00:00",
  },
  notes: "All 100 spots are full! If you'd like to table at Grid Zine Fest, please join the waitlist. Follow us on Instagram for updates!",
  action: {
    text: "Join the Waitlist",
    link: "https://forms.gle/7QCWUHg49cN7s6P86",
  },
  tickerItems: [
    "March 27-28 2027",
    "50 tablers each day",
    "100 Zine Makers",
    "One weekend",
    "10th anniversary of grid",
  ],
  saveTheDateItems: [
    "SAT & SUN",
    "March 27-28, 2027",
    "12-5pm each day",
  ],
  location: {
    name: "Church & State",
    address: "370 S 300 E, Salt Lake City",
  },
};

// ============================================================
// Defines the links in the navigation bar
// ============================================================
const navigationLinks = [
  { text: "Home", path: "/" },
  { text: "About", path: "/about" },
];

export default { nextEvent, navigationLinks };
