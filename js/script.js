const temaDugmesi = document.querySelector("#tema"); 

if (temaDugmesi) {
    temaDugmesi.addEventListener("click", function () {
        document.body.classList.toggle("karanlik");

        if (document.body.classList.contains("karanlik")) {
            temaDugmesi.textContent = "Aydınlık";
        } else {
            temaDugmesi.textContent = "Karanlık";
        }
    });
}

 
let begeni = 12;
let begenildi = false;

const begenDugmesi = document.querySelector("#begen");
const begeniYazisi = document.querySelector("#begeniSayisi");

if (begenDugmesi && begeniYazisi) {
    begenDugmesi.addEventListener("click", function () {
        if (begenildi === false) {
            begeni = begeni + 1;
            begenildi = true;
            begenDugmesi.textContent = "♥ Beğendin";
        } else {
            begeni = begeni - 1;
            begenildi = false;
            begenDugmesi.textContent = "♡ Beğen";
        }
        begeniYazisi.textContent = begeni + " beğeni";
    });
}

const form = document.querySelector("#tarifFormu");
const mesaj = document.querySelector("#mesaj");

if (form && mesaj) {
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
}