const form = document.querySelector("#tarifFormu");
const mesaj = document.querySelector("#mesaj");

form.addEventListener("submit", function (olay) {
    olay.preventDefault();

    const tarifAdi = document.querySelector("#tarifAdi").value;
    const sure = document.querySelector("#sure").value;
    const zorluk = document.querySelector('input[name="zorluk"]:checked').value;
    const kategori = document.querySelector("#kategori").value;

    mesaj.textContent = tarifAdi + " tarifi eklendi (" + kategori + ", " + zorluk + ", " + sure + " dk)";
    mesaj.classList.add("basarili");
    form.reset();
    
});
mesaj.addEventListener("click", function () {
    mesaj.textContent = "";
    mesaj.classList.remove("basarili");
});

