# Royal Group website context

Reviewed 7 December 2026. Use this file for future Royal Group work and update it as the company confirms information. The live website is a source of claims, not independent verification; all company-specific claims below require confirmation before publication.

## Apparent business and offerings

Royal Group presents itself as a Kabul-based, diversified business concerned with solar energy, power management, agriculture/greenhouses and materials supply. This is an interpretation of its [About](https://royalgroup.af/about/) and [Projects](https://royalgroup.af/projects/) descriptions, not a verified company profile.

The website states or lists the following; exact scope, availability and terminology are unverified:

- Solar systems for homes and businesses, installation, maintenance and support; solar farms and solar water pumps ([Home](https://royalgroup.af/), [About](https://royalgroup.af/about/), [Services](https://royalgroup.af/services/)).
- Power management, including smart grids, energy storage and power quality ([About](https://royalgroup.af/about/)).
- Greenhouse construction, controlled-environment growing, hydroponics and aquaponics; chemical fertilizers ([About](https://royalgroup.af/about/), [Services](https://royalgroup.af/services/)).
- Construction and industrial materials, machinery and equipment, including environmentally friendly materials; well drilling ([About](https://royalgroup.af/about/), [Services](https://royalgroup.af/services/)).
- Batteries: the homepage claims sole Afghan distribution of “Estman Battery” for automotive, industrial and renewable energy uses; Services repeats “Battery Shoping System.” Confirm brand spelling, product range and distribution rights ([Home](https://royalgroup.af/), [Services](https://royalgroup.af/services/)).
- Business solutions, agricultural support, logistics, consultancy and construction are broadly listed on [Services](https://royalgroup.af/services/), without reliable detail. The homepage also mentions real estate and hospitality; their relevance is uncertain.

## Existing website

- [Home](https://royalgroup.af/): hero, service highlights, statistics, battery/solar/greenhouse panels, contact/quote area, news and newsletter. The hero links to localhost and the page displays “Contact form not found.”
- [About](https://royalgroup.af/about/): business areas, brochure link, claimed achievements, values, timeline and testimonials. The brochure link returned to the About page when checked.
- [Services](https://royalgroup.af/services/): business, agricultural and well-drilling groups and detail links. Inspected detail pages such as [greenhouses](https://royalgroup.af/service/making-greenhouses/), [solar pumps](https://royalgroup.af/service/solar-water-pump-system/) and [fertilizers](https://royalgroup.af/service/chemical-fertilizers/) contain generic placeholder text.
- [Projects](https://royalgroup.af/projects/): category filters and portfolio cards; the generic card names and repeated categories do not establish real projects.
- [Updates](https://royalgroup.af/blog/): blog listing, categories and recent news. The older sample posts are unrelated, and the [2024 Royal Group post](https://royalgroup.af/2024/11/05/royal-group/) is incomplete.
- [Contact](https://royalgroup.af/contact/): map link, address, phone, WhatsApp, email and contact prompt. Form functionality was not verified.

## Contact and company information — confirm before publication

- Name shown: Royal Group. Confirm legal name, registration, ownership, location, founding date and approved company description.
- Address: Shahr-e-naw, between Haji Yaqoob and Ansari square, Kabul, Afghanistan; Contact also says Shar-e-naw, Kabul and links a map at G5M8+PPQ, Shahid Rd. Confirm exact address and map pin ([Contact](https://royalgroup.af/contact/)).
- Contact phone: +93(0)799241836; WhatsApp: +93(0)777605740; the footer also shows +93 777 605740. Confirm numbers, international formatting and intended use ([Contact](https://royalgroup.af/contact/)).
- Email: info@royalgroup.af ([Contact](https://royalgroup.af/contact/)). Confirm ownership and monitoring.

## Current project and later work

- `frontend/` is a React/Vite multilingual site with English, Dari/Persian and Pashto configuration, public pages for About, Services, Projects, Products, Blog, Jobs and Contact, and an administrative dashboard. `backend/` is a Laravel API with public content endpoints and authenticated content/settings management; `backend/README.md` documents implementation and deployment. These structures may support the new site, subject to a later requirements review.
- Existing content is not Royal Group evidence: for example `frontend/src/content/aboutPageContent.js` describes Rah-e-Rahnaward Social Welfare Organization. Review and replace unrelated defaults, translations, branding, media, navigation, contact details and stored content only after requirements and approved material are available. Assess whether products, jobs, mission/vision and project status pages are needed, and reconcile their URLs with the existing site.
- Existing dashboard and APIs cover services, projects, products, blogs, vacancies, branding, media and selected page settings; assess actual behavior, contact handling, data migration and deployment before deciding changes. Repository files and `backend/README.md` were inspected; no separate Royal Group-specific planning document was found in the project inventory. Existing unrelated local changes were present and left untouched.

## Questions and unreliable material

- Confirm actual services, product brands, division names and geographic coverage. About's named divisions, specific technologies, large solar plants, smart-city initiatives and partnerships are broad unsupported claims; request evidence and approved descriptions.
- Obtain real project names, locations, dates, photos, permissions and outcomes, plus approved news, testimonials and statistics. The portfolio and much of the blog appear to be demo material; the 2024 post is incomplete.
- The 1922 insurance/banking hero, generic timeline, testimonials, counters, unrelated sample posts, lorem ipsum, and Melbourne/Pennsylvania demo contact details must not be used as Royal Group facts. The About timeline's apparent founding and registration dates also need independent confirmation.
- Confirm the correct contact details, working form destination, brochure, brand assets, language requirements and which pages and functions the company wants. Check the homepage's broken form and localhost link during future implementation.

## Sources reviewed

Live website: [Home](https://royalgroup.af/), [About](https://royalgroup.af/about/), [Services](https://royalgroup.af/services/), [Projects](https://royalgroup.af/projects/), [Updates](https://royalgroup.af/blog/), [Contact](https://royalgroup.af/contact/), selected service detail pages and the 2024 post linked above. Local project: `frontend/src/config/site.js`, `frontend/src/App.jsx`, `frontend/src/content/aboutPageContent.js`, `backend/routes/api.php`, `backend/README.md`, and repository inventory. Review date: 7 December 2026.
