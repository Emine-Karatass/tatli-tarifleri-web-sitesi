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

        const tarifAdi = document.querySelector("#tarifAdi").value.trim();
        const sure = Number(document.querySelector("#sure").value);
        const zorluk = document.querySelector('input[name="zorluk"]:checked').value;
        const kategori = document.querySelector("#kategori").value;
        const malzemeler = document.querySelector("#malzemeler").value.trim();
        const yapilisi = document.querySelector("#yapilisi").value.trim();

        let hata = "";

        if (tarifAdi === "") {
            hata = "Tarif adı boş bırakılamaz.";
        } else if (tarifAdi.length < 3) {
            hata = "Tarif adı en az 3 karakter olmalı.";
        } else if (sure < 1 || sure > 300) {
            hata = "Hazırlama süresi 1 ile 300 dakika arasında olmalı.";
        } else if (malzemeler.length < 10) {
            hata = "Malzemeler en az 10 karakter olmalı.";
        } else if (yapilisi.length < 10) {
            hata = "Yapılışı en az 10 karakter olmalı.";
        }

        if (hata !== "") {
            mesaj.textContent = hata;
            mesaj.classList.remove("basarili");
            mesaj.classList.add("hata");
            return;
        }

        const tarif = {
            ad: tarifAdi,
            sure: sure,
            zorluk: zorluk,
            kategori: kategori,
            malzemeler: malzemeler,
            yapilisi: yapilisi
        };

        const kayitli = JSON.parse(localStorage.getItem("tarifler")) || [];
        kayitli.push(tarif);
        localStorage.setItem("tarifler", JSON.stringify(kayitli));

        mesaj.textContent = tarifAdi + " tarifi kaydedildi.";
        mesaj.classList.remove("hata");
        mesaj.classList.add("basarili");
        form.reset();
    });

    mesaj.addEventListener("click", function () {
        mesaj.textContent = "";
        mesaj.classList.remove("basarili");
        mesaj.classList.remove("hata");
    });
}
