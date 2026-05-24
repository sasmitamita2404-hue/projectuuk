function cariMakanan() {
    let input = document.getElementById("searchInput").value.toLowerCase();

    if (input == "rendang") {
        document.getElementById("rendang").scrollIntoView({
            behavior: "smooth"
        });
    }

    else if (input == "soto ayam") {
        document.getElementById("soto").scrollIntoView({
            behavior: "smooth"
        });
    }

    else if (input == "nasi goreng") {
        document.getElementById("nasigoreng").scrollIntoView({
            behavior: "smooth"
        });
    }

    else {
        alert("Makanan tidak ditemukan");
    }
}
