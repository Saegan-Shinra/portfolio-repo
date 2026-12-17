const suggestionButton = document.querySelector("#suggestion-button");
const projectSuggestion = document.querySelector("#project-suggestion");
const ideaForm = document.querySelector("#idea-form");
const ideaInput = document.querySelector("#idea-input");
const ideaList = document.querySelector("#idea-list");
const ideaStatus = document.querySelector("#idea-status");

const projectIdeas = [
	"Build a basketball score tracker.",
	"Make a weekly homework planner.",
	"Create a page for your favorite games."
];
let ideaIndex = 0;

// Show a different suggestion when the button is clicked.
suggestionButton.addEventListener("click", function () {
	projectSuggestion.textContent = projectIdeas[ideaIndex];
	ideaIndex = (ideaIndex + 1) % projectIdeas.length;
});

// Highlight the input while the user types.
ideaInput.addEventListener("input", function () {
	ideaInput.classList.toggle("typing", ideaInput.value.length > 0);
	ideaInput.removeAttribute("aria-invalid");
});

// Add the user's idea to the list.
ideaForm.addEventListener("submit", function (event) {
	event.preventDefault();
	const ideaText = ideaInput.value.trim();

	if (ideaText === "") {
		ideaStatus.textContent = "Enter a project idea first.";
		ideaInput.setAttribute("aria-invalid", "true");
		ideaInput.focus();
		return;
	}

	const listItem = document.createElement("li");
	const ideaLabel = document.createElement("span");
	ideaLabel.textContent = ideaText;

	const removeButton = document.createElement("button");
	removeButton.type = "button";
	removeButton.textContent = "Remove";
	removeButton.setAttribute("aria-label", "Remove " + ideaText);

	removeButton.addEventListener("click", function () {
		listItem.remove();
		ideaStatus.textContent = "Removed: " + ideaText;
		if (ideaList.children.length === 0) {
			ideaList.hidden = true;
			ideaStatus.textContent += " Your idea list is empty.";
		}
		ideaInput.focus();
	});

	listItem.appendChild(ideaLabel);
	listItem.appendChild(removeButton);
	ideaList.appendChild(listItem);
	ideaList.hidden = false;

	ideaStatus.textContent = "Added: " + ideaText;
	ideaForm.reset();
	ideaInput.classList.remove("typing");
	ideaInput.removeAttribute("aria-invalid");
	ideaInput.focus();
});
