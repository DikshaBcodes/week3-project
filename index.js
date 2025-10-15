
    const tryButton = document.querySelector(".trybutton");
    const nextButton = document.querySelector(".nextbutton");
    const goButton = document.querySelector(".gobutton");
    const greetText = document.querySelector(".greetText");

    const landing = document.getElementById("landingslide");
    const names= document.getElementById("nameslide");
    const greet = document.getElementById("greetslide");
    const input = document.getElementById("Inputname");

    names.style.display = "none";
    greet.style.display = "none";

    
    tryButton.addEventListener("click", () => {
        landing.style.display = "none";
        names.style.display = "block";
    });

    nextButton.addEventListener("click", () => {
        const name = input.value;

        if (name === "") {
            alert("Please enter your name before continuing.");
            return;
        }

        localStorage.setItem("userName", name);
        
        names.style.display = "none";
        greet.style.display = "block";
        greetText.textContent = `Welcome, ${name}! Let's set your goals for today.`;
    });

    goButton.addEventListener("click", () => {
        window.location.href = "tasks.html";
    });

