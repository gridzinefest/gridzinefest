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

const events = [
  {
    year: 2026,
    artist: {
      name: "Felix",
      url: "https://www.instagram.com/thingfromthesky",
    },
    location: {
      name: "Church & State",
      url: "https://www.cs1893.com/",
    },
  },
  {
    year: 2025,
    artist: {
      name: "Peachy Keen Press",
      url: "https://www.instagram.com/peachykeenpress",
    },
    location: {
      name: "Church & State",
      url: "https://www.cs1893.com/",
    },
  },
  {
    year: 2024,
    artist: {
      name: "Donna Ramone",
      url: "http://www.instagram.com/donnaramone",
    },
    location: {
      name: "Bryant Middle School",
    },
  },
  {
    year: 2023,
    artist: {
      name: "Frances Ngo",
      url: "https://tinyzoologist.com",
    },
    location: {
      name: "Bryant Middle School",
    },
  },
  {
    year: 2022,
    artist: {
      name: "Juli Huddleston",
    },
    location: {
      name: "Salt Lake Arts Academy",
      url: "https://www.slarts.org/",
    },
  },
  {
    year: 2020,
    artist: {
      name: "Erin Doyle",
    },
    details: "Our 2020 festival was sadly postponed by the COVID-19 pandemic. We are grateful for Razorcake, Salt Lake City Arts Council, and the Center for Cartoon Studies for supporting our work!",
  },
  {
    year: 2019,
    artist: {
      name: "Eliza McKinney",
    },
    location: {
      name: "Gallivan Hall",
    },
  },
  {
    year: 2018,
    artist: {
      name: "Maku Mendoza and StencilJam",
    },
    location: {
      name: "PUBLIK SPACE",
      url: "https://publikcoffee.com/publik-space",
    },
  },
  {
    year: 2017,
    artist: {
      name: "Natalie Allsup-Edwards",
    },
    lettering: {
      name: "Time Guthrie",
    },
    details: "Juli Huddleston and Natalie Allsup-Edwards co-founded Grid Zine Fest in 2017.",
    location: {
      name: "Salt Lake Arts Academy",
      url: "https://www.slarts.org/",
    },
  },
];

// ============================================================
// Defines the links in the navigation bar
// ============================================================
const navigationLinks = [
  { text: "Home", path: "/" },
  { text: "About", path: "/about" },
  {
    text: "Events",
    path: "/events",
    // subpaths: [
    //   { text: "2026", path: "/events/2026" },
    //   { text: "2025", path: "/events/2025" },
    //   { text: "2024", path: "/events/2024" },
    // ]
  },
];

export default { events, nextEvent, navigationLinks };
