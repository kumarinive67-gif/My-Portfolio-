// menu toggle
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

// scroll sections
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            // active navbar links
            navLinks.forEach(links => {
                links.classList.remove('active');
                let targetLink = document.querySelector('header nav a[href*=' + id + ']');
                if (targetLink) {
                    targetLink.classList.add('active');
                }
            });
            //*active sections for animation on scroll*//
            sec.classList.add('show-animate');
        }
        //*if want to use animation that repeats an scroll use this
        else {
            sec.classList.remove('show-animate');
        }
    });

    // sticky header
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);

    //remove toogle icon and navbar when click navbar links (scroll)//
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
}

// Web3Forms submit (replaces EmailJS)
const contactForm = document.getElementById("contact-form");
const result = document.getElementById("result");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const form = this;
        const formData = new FormData(form);

        console.log("Working ✅");
        console.log("NAME:", formData.get("name"));
        console.log("EMAIL:", formData.get("email"));
        console.log("PHONE:", formData.get("phone"));
        console.log("MESSAGE:", formData.get("message"));

        if (result) {
            result.style.display = "block";
            result.innerHTML = "Please wait...";
            result.classList.remove("text-green-500", "text-red-500");
        }

        const object = {};
        formData.forEach((value, key) => {
            object[key] = value;
        });

        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: JSON.stringify(object)
        })
            .then(async (response) => {
                const data = await response.json();
                if (response.status === 200 && data.success) {
                    alert("Message Sent ✅");
                    if (result) {
                        result.innerHTML = data.message || "Message Sent ✅";
                        result.classList.add("text-green-500");
                    }
                    form.reset();
                } else {
                    console.log(data);
                    alert("Error ❌");
                    if (result) {
                        result.innerHTML = data.message || "Failed to send.";
                        result.classList.add("text-red-500");
                    }
                }
            })
            .catch((error) => {
                console.log(error);
                alert("Error ❌");
                if (result) {
                    result.innerHTML = "Something went wrong!";
                    result.classList.add("text-red-500");
                }
            })
            .finally(() => {
                if (result) {
                    setTimeout(() => {
                        result.style.display = "none";
                    }, 5000);
                }
            });
    });
                }
