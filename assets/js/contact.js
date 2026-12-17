const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");
const requiredFields = contactForm.querySelectorAll("input[required], textarea[required]");

const emptyMessages = {
	"contact-name": "Please enter your name.",
	"contact-email": "Please enter your email address.",
	"contact-subject": "Please enter a subject.",
	"contact-message": "Please enter a message."
};

// Use the messages on the page instead of browser pop-ups.
contactForm.noValidate = true;

function validateField(field) {
	const error = document.querySelector("#" + field.getAttribute("aria-describedby"));
	let message = "";

	if (field.value.trim() === "") {
		message = emptyMessages[field.id];
	} else if (field.type === "email" && field.validity.typeMismatch) {
		message = "Please enter an email address such as name@example.com.";
	}

	error.textContent = message;
	error.classList.toggle("is-visible", message !== "");
	field.setAttribute("aria-invalid", message !== "" ? "true" : "false");
	return message === "";
}

requiredFields.forEach(function (field) {
	field.addEventListener("blur", function () {
		validateField(field);
	});

	field.addEventListener("input", function () {
		contactStatus.textContent = "";
		if (field.hasAttribute("aria-invalid")) {
			validateField(field);
		}
	});
});

contactForm.addEventListener("submit", function (event) {
	event.preventDefault();
	let firstInvalidField = null;

	requiredFields.forEach(function (field) {
		if (!validateField(field) && firstInvalidField === null) {
			firstInvalidField = field;
		}
	});

	if (firstInvalidField !== null) {
		contactStatus.textContent = "";
		firstInvalidField.focus();
		return;
	}

	contactStatus.textContent = "All fields passed validation. This practice form does not send messages.";
});
