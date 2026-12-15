# Project overview

Dipesh Dura's portfolio presents web and mobile development work, education and internship experience. Visitors can browse projects, follow available public links, download a CV when enabled and send a message.

| Route | Visitor experience |
| --- | --- |
| `/` | Introduction, portrait, optional WebGL animation, contact and CV actions, three featured projects |
| `/about` | Background, two education entries, internship, ongoing DURAX work and five skill groups |
| `/projects` | Seven cards with previews, technology tags and available status or links |
| `/contact` | Message form and configured social or email links |

## Project collection

The order comes from [portfolio.js](../frontend/src/portfolio.js). The first three entries are featured on Home.

| Project | Focus | Public actions |
| --- | --- | --- |
| DURAX | Flagship social commerce app in development | Private repository |
| DURAX AI Dashboard | Artificial Intelligence & Automation. Operators review AI-assisted tasks, evidence and manual handoffs. | Deployed, restricted access |
| Personal Portfolio | This site and its contact API | Source and demo |
| Facebook Clone | Sample social feed interface | Source and demo |
| Wallet Expo | Mobile income and expense tracking | Source |
| DuraBootstrap | Multi-page programming site | Source and demo |
| YouTube Clone | Video browsing layout exercise | Source and demo |

The dashboard is distinct from the seller dashboard mentioned on the DURAX card. The signed-out preview is local. The portfolio never connects to the operator service.

## Stack

The [frontend](FRONTEND.md) uses React 19, React Router 7, Vite 6 with SWC, Sass, React Icons and Three.js. The [backend](BACKEND.md) uses Node.js 24, Express 5, Mongoose 9 and MongoDB. Render hosts the static site and API separately. See the [architecture](ARCHITECTURE.md) and [release status](PROJECT_STATUS.md).
