import hungry from "../../assets/hungry.jpg";
import meetstride from "../../assets/meetstride.jpg";
import park from "../../assets/park.jpg";
import provenanceGuard from "../../assets/provenance-guard.jpg";
import spaceshipTitanic from "../../assets/spaceship-titanic.jpg";
import wine from "../../assets/wine.jpg";
import { GITHUB } from "./links";

// Each project gets its own page, in this order. To add one, add an entry
// here: the contents page and page numbers update by themselves.
// Leave out `image` to use the map drawing.

export const earlyProjects = [
  {
    title: "Wine Inventory Tracker",
    image: wine,
    text: "Helps restaurants look after their bottles and set fair prices.",
    tools: "React, Django, PostgreSQL, AWS",
    links: [
      { label: "Visit", url: "http://wine-inventory.duckdns.org/" },
      { label: "Code", url: `${GITHUB}/wine_not` },
    ],
  },
  {
    title: "Hungry Rabbit",
    image: hungry,
    text: "Find a restaurant and play at ordering with pretend coins. Made with a Chingu team.",
    tools: "React, Tailwind CSS, Leaflet",
    links: [{ label: "Visit", url: "https://hungry-rabbit.onrender.com" }],
  },
  {
    title: "Park Pro",
    image: park,
    text: "Explore national parks, leave comments and keep trip notes.",
    tools: "React, FastAPI, MongoDB",
    links: [{ label: "Code", url: "https://gitlab.com/parkpro/parkpro" }],
  },
];

export const smallProjects = [
  {
    title: "MeTube",
    text: "a video site of my own",
    url: "https://natkuma01.github.io/MeTube/",
  },
  {
    title: "Hangman",
    text: "the word game",
    url: "https://natkuma01.github.io/Hangman/",
  },
  {
    title: "Stopwatch",
    text: "start, stop, reset",
    url: "https://natkuma01.github.io/mini_project1_stopwatch/",
  },
  {
    title: "Todo List",
    text: "for busy days",
    url: "https://natkuma01.github.io/mini_project2_todoList/",
  },
];

export const laterProjects = [
  {
    title: "Provenance Guard",
    image: provenanceGuard,
    text: "Checks if writing looks human or AI-made, and lets writers appeal.",
    tools: "Python, Flask",
    links: [{ label: "Code", url: `${GITHUB}/ProvenanceGuard` }],
  },
  {
    title: "Spaceship Titanic",
    image: spaceshipTitanic,
    text: "My first machine learning project. It predicts which passengers were transported.",
    tools: "Python, scikit-learn, FastAPI",
    links: [{ label: "Code", url: `${GITHUB}/spaceship-titanic` }],
  },
  {
    title: "Homicide Clearance ML",
    text: "Studying which cases get solved, using public data.",
    tools: "Python, Jupyter",
    links: [{ label: "Code", url: `${GITHUB}/homicide-clearance-ml` }],
    inProgress: true,
  },
  {
    title: "Meetstride",
    image: meetstride,
    text: "A career events calendar for New York, made with UX/UI designer Vasilii Bulkin. We sketch in Figma, plan in Jira and keep our notes in Confluence.",
    tools: "React, Django, PostgreSQL",
    links: [],
    inProgress: true,
  },
];
