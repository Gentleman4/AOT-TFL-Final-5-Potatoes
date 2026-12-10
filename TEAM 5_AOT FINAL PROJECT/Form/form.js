// PRODUCT RECOMMENDATION QUIZ
const productQuiz = document.getElementById("productQuiz");

if (productQuiz) {
    productQuiz.addEventListener("submit", function(event) {
        event.preventDefault();

        const device = document.querySelector('input[name="device"]:checked').value;
        const priority = document.querySelector('input[name="priority"]:checked').value;
        const accessory = document.querySelector('input[name="accessory"]:checked').value;

        let recommendation = "";
        let description = "";

        if (accessory === "cases") {
            recommendation = device === "laptop" ? "Laptop Cover" : "Phone Case";
            description = "Protect your device while expressing your personal style.";
        } else if (accessory === "audio") {
            recommendation = "Headphones";
            description = "Enjoy your favorite music, videos, and more with quality audio.";
        } else if (accessory === "chargers") {
            recommendation = "Chargers & Cables";
            description = "Keep your devices powered and ready for everyday use.";
        } else {
            recommendation = "Screen Protector";
            description = "Add an extra layer of protection to your device.";
        }

        if (priority === "style") {
            description += " Look for designs that match your personal aesthetic!";
        } else if (priority === "function") {
            description += " Choose an accessory that makes your everyday routine easier.";
        } else {
            description += " Consider durable options for extra everyday protection.";
        }

        document.getElementById("quizResult").innerHTML = `
            <h3>Your Tech Match!</h3>
            <h4>${recommendation}</h4>
            <p>${description}</p>
            <p>Device selected: ${device}</p>
        `;
    });
}


// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const firstName = document.getElementById("firstName").value;
        const lastName = document.getElementById("lastName").value;
        const email = document.getElementById("email").value;
        const reason = document.getElementById("reason").value;
        const message = document.getElementById("message").value;

        const params = new URLSearchParams({
            view: "cm",
            fs: "1",
            to: "bluewire.technologyco@gmail.com",
            su: "Bluewire Tech Customer Inquiry",
            body: `Name: ${firstName} ${lastName}\nEmail: ${email}\nReason: ${reason}\n\nMessage:\n${message}`
        });
                const gmailUrl = new URL("https://google.com");
        gmailUrl.search = params.toString();

        window.open(gmailUrl.href, "_blank", "noopener,noreferrer");


    });
}
