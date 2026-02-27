// Scroll to contact
function scrollToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

// Scroll reveal animation
const faders = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
    faders.forEach(fade => {
        const rect = fade.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            fade.classList.add("show");
        }
    });
});
function showSkill(skill) {

    const description = document.getElementById("skill-description");

    let text = "";

    if (skill === "html") {
        text = "Saya memahami struktur dasar HTML untuk membangun kerangka website, termasuk semantic tag, form, tabel, dan layout dasar.";
    }

    else if (skill === "css") {
        text = "Saya menggunakan CSS untuk membuat tampilan modern, responsive, serta mengatur layout menggunakan Flexbox dan Grid.";
    }

    else if (skill === "js") {
        text = "Saya menggunakan JavaScript untuk membuat website interaktif seperti animasi, event handling, dan manipulasi DOM.";
    }

    else if (skill === "ui") {
        text = "Saya memahami prinsip UI Design seperti konsistensi warna, spacing, tipografi, dan pengalaman pengguna yang baik.";
    }

    description.innerText = text;

    description.classList.add("show");
}