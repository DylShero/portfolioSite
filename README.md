## Run locally

Open `index.html` in a browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000. 

## Add a project

Edit `projects.js`. Add an object to the `projects` array, for example:

```js
{
  id: "uart-controller",
  category: "hardware", // hardware, software or ml
  title: "UART Controller",
  type: "Personal project",
  status: "Completed",
  summary: "A short description used on the project card.",
  description: "Explain the problem, your design and the result.",
  highlights: ["Implemented a parameterised baud-rate generator.", "Verified TX and RX in simulation."],
  stack: ["SystemVerilog", "Vivado"],
  links: [
    // Replace these illustrative URLs with your actual links.
    { label: "Source code", url: "https://github.com/YOUR_USERNAME/YOUR_REPO" }
  ],
  image: "", // optional: e.g. assets/uart-waveform.png
  imageAlt: "UART simulation waveform"
}
```

Use a unique ID, and include a comma between project objects. The new project automatically appears in the corresponding wizard dialogue, category journal, full project index and total counts. You can also edit `categories` to define additional disciplines; update the `about` dialogue shortcuts in `app.js` if you rename the default IDs.

To add a diagram or image, create an `assets` folder, copy your file into it, and set `image` to its relative path. Add repository, live demo, dissertation or report links to the project's `links` array. Use real URLs. Empty image/link values are intentionally hidden. Edit `owner`, `about` and `links` at the top of `projects.js` to customise your name, biography, GitHub, LinkedIn, contact email and CV. The included project descriptions are starter copy based on your previously discussed work: review them and add measured results, diagrams and actual links before publishing.

## File guide

- `index.html` – semantic page structure and accessible dialogue.
- `style.css` – layout, typography, visual theme and responsive breakpoints.
- `scene.js` – procedural pixel art and wizard/fire animations.
- `projects.js` – editable project data, site identity and biography.
- `app.js` – dialogue navigation, cards, detail modal, keyboard selection and optional audio.


## Controls

Select options with a mouse, touch, Tab/Enter, or number keys 1–9. Use Back or Restart to navigate the wizard dialogue. Project Index is a direct alternative to the wizard. Escape closes a project modal. Sound is opt-in. The scene respects reduced-motion settings and can be paused. Animations are generated locally on canvas, so the site also works offline.
