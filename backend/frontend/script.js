const imageInput = document.getElementById("imageInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const result = document.getElementById("result");
const preview = document.getElementById("preview");
const loading = document.getElementById("loading");

// Image Preview
imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (file) {
        preview.src = URL.createObjectURL(file);
        preview.style.display = "block";
    }

});

// Analyze Button
analyzeBtn.addEventListener("click", async function () {

    const file = imageInput.files[0];

    if (!file) {
        alert("Please select an image.");
        return;
    }

    // Show loading
    loading.style.display = "block";
    result.style.display = "none";

    const formData = new FormData();
    formData.append("image", file);

    try {

        const response = await fetch("http://127.0.0.1:5000/upload", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        // Hide loading
        loading.style.display = "none";
        result.style.display = "block";

        // Convert AI response into cards
        const formatted = data.analysis
            .split("\n\n")
            .map(section => {

                const lines = section.split("\n");

                const title = lines[0];
                const content = lines.slice(1).join("<br>");

                return `
                    <div class="card">
                        <h3>${title}</h3>
                        <p>${content}</p>
                    </div>
                `;

            })
            .join("");

        result.innerHTML = `
            <h2>✨ Fashion Analysis</h2>
            <div class="analysis">
                ${formatted}
            </div>
        `;

    } catch (error) {

        loading.style.display = "none";
        result.style.display = "block";

        result.innerHTML = `
            <h3 style="color:red;">
                Something went wrong. Please make sure Flask is running.
            </h3>
        `;

        console.log(error);

    }

});