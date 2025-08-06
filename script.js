function showPopup(id) {
    const popup = document.getElementById(id);
    if (popup) {
        popup.style.display = "block";
    }
}

function closePopup(id) {
    const popup = document.getElementById(id);
    if (popup) {
        popup.style.display = "none";
    }
}

window.addEventListener('load', () => {
    if(typeof imageMapResize == "function") {
        imageMapResize();
    }
});