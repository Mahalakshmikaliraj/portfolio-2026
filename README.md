# Mahalakshmi K — Portfolio

My personal portfolio website. It shows my work in **Data Analytics**, **AI & RPA Automation**, and **UI/UX & Creative Design**.

Live sections: Landing, About, Expertise, Projects (Case Files), Experience, Education & Certifications, Contact.

## Tech stack

- **React 19** + **Vite 8**
- Plain CSS (`src/styles.css`) with custom properties for themes
- Fonts: **Geist** and **Geist Mono** (Google Fonts)

## Run locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/`.

Build for production:

```bash
npm run build
npm run preview
```

The built files go to `dist/`.

## Features

- Light and dark theme with a saved choice
- Landing, About (typing terminal), Expertise with 15 tool pages, Case Files with project dialogs, Experience, Education, Contact
- Custom cursor: white difference circle with a small tag on links and buttons
- Scroll reveal, role marquee, per-chip colours, reduced-motion support
- Keyboard support in dialogs: `Esc` closes, arrow keys move between files

## Project structure

```
index.html               page shell and theme boot script
src/
  main.jsx               entry point
  App.jsx                page layout, theme, reveal observer
  styles.css             all styles and motion
  data/projects.js       projects, toolkit, experience, education, certifications
  components/
    Header.jsx           fixed header, nav, theme toggle, mobile menu
    Hero.jsx             landing section
    About.jsx            about text and typing terminal
    Expertise.jsx        three expertise panels and tool list
    ToolDialog.jsx       tool file dialog
    Projects.jsx         case file list
    CaseFile.jsx         project dialog
    BgvConsole.jsx       sample console visual (fake data)
    Experience.jsx       experience timeline
    Education.jsx        education and certifications
    Contact.jsx          contact links
    Cursor.jsx           custom cursor
    SiteBackground.jsx   background grid and glow
    MeshCanvas.jsx       animated hero art
```

## Notes

- Project descriptions and tool lines are drafts. Edit them in `src/data/projects.js`.
- Project visuals are placeholders until real images are added. The BGV console visual is redrawn with fake names and numbers. It does not show client data.

## Contact

- Email: mahalakshmikaliraj6@gmail.com
- LinkedIn: https://linkedin.com/in/mahalakshmi-k
- Behance: https://behance.net/mahasri1
