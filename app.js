const awakenButton = document.getElementById("awakenButton");
const druidNameInput = document.getElementById("druidNameInput");
const forestResponse = document.getElementById("forestResponse");

awakenButton.addEventListener("click", () => {
    const name = druidNameInput.value.trim();

    if (name === "") {
        forestResponse.textContent = "A floresta espera por seu sussurro...";
        forestResponse.classList.remove("awakened");
        return;
    }

    // Desafio de Bronze: nome especial "Veridian"
    if (name.toLowerCase() === "veridian") {
        forestResponse.textContent =
            "✨ A Árvore-Mãe desperta profundamente! O nome ancestral Veridian ecoa entre as raízes!";
    } else {
        forestResponse.textContent =
            `A floresta ouviu seu chamado, druida ${name}. As folhas sussurram em gratidão.`;
    }

    // Ativar animação
    forestResponse.classList.add("awakened");
});
