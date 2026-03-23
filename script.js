function goToCourses() {
    document.getElementById("courses").scrollIntoView({
        behavior: "smooth"
    });
}

// Load courses from XML
fetch("data.xml")
.then(response => response.text())
.then(str => new window.DOMParser().parseFromString(str, "text/xml"))
.then(data => {
    let courses = data.getElementsByTagName("course");
    let container = document.getElementById("courseContainer");

    for (let i = 0; i < courses.length; i++) {
        let title = courses[i].getElementsByTagName("title")[0].textContent;
        let instructor = courses[i].getElementsByTagName("instructor")[0].textContent;
        let price = courses[i].getElementsByTagName("price")[0].textContent;
        let rating = courses[i].getElementsByTagName("rating")[0].textContent;

        let stars = "⭐".repeat(rating);

        let card = `
            <div class="card">
                <h3>${title}</h3>
                <p>Instructor: ${instructor}</p>
                <p>$${price}</p>
                <p>${stars}</p>
            </div>
        `;

        container.innerHTML += card;
    }
});

// validation
document.getElementById("registerForm").addEventListener("submit", function(e) {
    let pass = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;
    let email = document.getElementById("email").value;

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        alert("Invalid email");
        e.preventDefault();
    }

    if (pass !== confirm) {
        alert("Passwords do not match");
        e.preventDefault();
    }
});