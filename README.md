# Terry Bingham Jr. | Web Development Portfolio

[View the portfolio on GitHub Pages](https://saegan-shinra.github.io/portfolio-repo/).

- `index.html` introduces the portfolio and its featured work.
- `projects.html` links to three coursework projects and includes the Project Ideas list.
- `about.html` introduces my background and includes the practice contact form.
- `assets/css/` contains the shared stylesheet.
- `assets/js/` contains the scripts for project ideas, form validation, and GitHub profile activity.
- `assets/wireframes/` contains the original planning images.

## Accessibility Updates

- I set the page language to English on all three pages so screen readers use the correct language.
- I added a Skip to content link on each page so keyboard users can go straight to the main content.
- I used descriptive link text and filled headings so visitors know what each link and section is for.
- I connected each form field to a label so screen readers can identify the field.
- I grouped the name and email fields with a fieldset and legend so their purpose is clear.
- I added visible keyboard focus outlines so users can see which link or form control is selected.
- I added written error messages and red borders so invalid fields are identified by more than color.
- I added a required Subject field with its own label and error message so the form has four fields.
- I made the main content focusable so the skip link moves keyboard focus past the navigation.
- I added descriptive project link text and identified the critique link as a PDF.
- I hid the Project Ideas list until it contains an entry and exposed its list semantics when visible. Adding or removing an idea returns focus to the input, and a live status announces the change.
- I let idea text wrap and the Remove button move to its own row when the layout is narrow.
- I connected each validation message to its input with `aria-describedby`, set `aria-invalid` when a field fails validation, and moved focus to the first invalid field after submission. A live status confirms when all fields pass.

## Responsive Layout

- Below 700 px, the navigation and cards stack.
- At 700 px, the navigation switches to a row and the content grids use two columns.
- At 1050 px, Projects uses three columns and the page grid changes to an unequal two-column layout.

I tested all three deployed pages at 320 px and 1200 px using Chrome DevTools
viewport emulation and checked widths on either side of both breakpoints.
The pages fit their viewports without horizontal scrolling at the tested widths.

## Visual Design

I use Montserrat for headings and Open Sans for body text and controls across
all three pages. The shared stylesheet uses navy for headers, links, and buttons,
amber for accents, and light backgrounds for content.

### Proximity
I keep each project's heading, description, and link together
inside its card so visitors can see which information belongs together.

### Similarity
I use matching card shapes, heading styles, navigation, and colors
across all three pages so related elements look consistent.

## Color Contrast

The text and background pairs below all meet the 4.5:1 WCAG AA requirement for normal text.

| Text | Background | Contrast ratio | AA |
| --- | --- | --- | --- |
| Body text `#243247` | White `#ffffff` | 12.95:1 | Pass |
| Body text `#243247` | Page background `#f2f5f9` | 11.84:1 | Pass |
| Body text `#243247` | Intro card `#fff8eb` | 12.25:1 | Pass |
| Navy links and headings `#153e75` | White `#ffffff` | 10.62:1 | Pass |
| Navy links and headings `#153e75` | Page background `#f2f5f9` | 9.71:1 | Pass |
| Navy links and headings `#153e75` | Intro card `#fff8eb` | 10.05:1 | Pass |
| White text `#ffffff` | Navy header, footer, and button `#153e75` | 10.62:1 | Pass |
| Active navigation text `#102a43` | Amber `#f59e0b` | 6.82:1 | Pass |
| White button text `#ffffff` | Hover background `#102a43` | 14.64:1 | Pass |
| Error text `#a31515` | White `#ffffff` | 7.85:1 | Pass |

## JavaScript Interactions

The Projects page uses `querySelector` and `addEventListener` to change the
visible suggestion and to add or remove items in the DOM. I used Tab to
navigate and Enter or Space to activate the controls at 320 px and 1200 px.

## Accessible Contact Form

The form has four required fields: Name, Email, Subject, and Message.
Each field has its own label, and a fieldset and legend group the contact details.

JavaScript checks all four required fields and the email format. The form shows
written errors and moves focus to the first invalid field. Valid entries get a
confirmation on the same page.

I tested an empty submission, an invalid email, and valid entries using the
keyboard at 320 px and 1200 px. This is a practice form and does not deliver
messages.

## WAVE Results

Checked the deployed pages on December 16, 2026.

| Page | Errors | Contrast errors | Alerts |
| --- | --- | --- | --- |
| [Home](https://wave.webaim.org/report#/https://saegan-shinra.github.io/portfolio-repo/) | 0 | 0 | 1 |
| [Projects](https://wave.webaim.org/report#/https://saegan-shinra.github.io/portfolio-repo/projects.html) | 0 | 0 | 1 |
| [About & Contact](https://wave.webaim.org/report#/https://saegan-shinra.github.io/portfolio-repo/about.html) | 0 | 0 | 0 |

WAVE flagged the Home page’s second link to About & Contact and the Projects
page’s link to a PDF. The Home link is available within the introduction, and
the Projects link identifies the PDF in its text.
