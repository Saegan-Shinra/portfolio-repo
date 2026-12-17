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

## Visual Design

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

## Accessible Contact Form

The form has four required fields: Name, Email, Subject, and Message.
Each field has its own label, and a fieldset and legend group the contact details.

JavaScript checks all four required fields and the email format. The form shows
written errors and moves focus to the first invalid field. Valid entries get a
confirmation on the same page.

This is a practice form and does not deliver messages.

## WAVE Results From the November Milestone

Checked all three live pages with WAVE on November 29, 2026.

| Page | Errors | Contrast errors | Alerts |
| --- | --- | --- | --- |
| Home (`index.html`) | 0 | 0 | 1 |
| Projects (`projects.html`) | 0 | 0 | 0 |
| About/Contact (`about.html`) | 0 | 0 | 0 |

The Home page has one redundant link alert because the navigation and the "Learn more about me" link both lead to the About/Contact page.
Both links have clear text and serve different places on the page, so I kept them.
WAVE found all four form labels and the fieldset on the updated About/Contact page.

WAVE did not detect any errors or contrast errors; manual checks are still needed to evaluate accessibility fully.
