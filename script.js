function disappear(){
    const box = document.getElementById("box");
    box.classList.add("hide");

    setTimeout(() => {
        box.style.display = "none";
    }, 500);
}