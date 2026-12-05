function searchCourses() {
    const input = document.getElementById("searchInput");

    if (!input) return;

    const search = input.value.toLowerCase().trim();

    if (search.includes("a1") || search.includes("a2")) {
        window.location.href = "a1-a2.html";
    }
    else if (search.includes("b1") || search.includes("b2")) {
        window.location.href = "b1-b2.html";
    }
    else {
        alert("Please search A1, A2, B1 or B2.");
    }
}

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            searchCourses();
        }
    });
}
