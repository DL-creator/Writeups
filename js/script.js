document.querySelectorAll("pre").forEach((block) => {
    const button = document.createElement("button");

    button.className = "copy-button";
    button.textContent = "⧉";

    button.addEventListener("click", () => {
        const code = block.querySelector("code");

        if (!code) return;

        navigator.clipboard.writeText(code.innerText);

        button.textContent = "✓";

        setTimeout(() => {
            button.textContent = "⧉";
        }, 1500);
    });

    block.appendChild(button);
});