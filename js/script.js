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
        const gorsel = document.querySelector("#gorsel").value.trim();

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
        } else if (gorsel !== "" && !gorsel.startsWith("http")) {
            hata = "Görsel adresi http ile başlamalı.";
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
            yapilisi: yapilisi,
            gorsel: gorsel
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




const ornekTarifler = [
    {
        gorsel: "img/muffin.png",
        ad: "Muffin",
        malzemeler: "2 su bardağı un\n1 su bardağı şeker\n1/2 su bardağı sıvı yağ\n1 su bardağı süt\n2 adet yumurta\n1 paket kabartma tozu\n1 paket vanilya\n1/2 su bardağı damla çikolata",
        yapilisi: "Yumurta ve toz şekeri derin bir kapta iyice çırpın.\nİçine süt ve sıvı yağı ekleyip karıştırmaya devam edin.\nUn, kabartma tozu ve vanilyayı eleyerek karışıma ilave edin.\nSon olarak damla çikolataları ekleyip spatula ile nazikçe harmanlayın.\nMuffin kalıplarına paylaştırıp önceden ısıtılmış 180 derece fırında pişirin.\nAfiyet olsun!",
        zorluk: "Kolay",
        sure: 30
    },
    {
        gorsel: "img/sütlaç.jpg",
        ad: "Sütlaç",
        malzemeler: "1 litre süt\n1 su bardağı pirinç\n1 su bardağı şeker\n1 paket vanilya\n1 çay kaşığı tuz",
        yapilisi: "Sütü bir tencereye koyup kaynatın.\nPirinçleri ekleyip pişirin.\nŞeker, vanilya ve tuzu ekleyip karıştırın.\nİçine süt ekleyip karıştırarak pişirin.\nÇok yoğun olmaması için dikkat edin.\nSoğuduktan sonra servis yapın.",
        zorluk: "Kolay",
        sure: 45
    },
    {
        gorsel: "img/Baklava.png",
        ad: "Baklava",
        malzemeler: "1 paket baklavalık yufka\n250 gr tereyağı\n2 su bardağı antep fıstık\n2 su bardağı şeker\n1 su bardağı su\n1 tatlı kaşığı limon suyu",
        yapilisi: "Yufkaları sırayla dizin.\nHer katın üzerine tereyağını serpin.\nAntep fıstığını ve şekeri karıştırarak üzerine yayın.\nÜzerine su ve limon suyu ekleyin.\n180 derece fırında pişirin.\nSoğuduktan sonra servis yapın.",
        zorluk: "Zor",
        sure: 90
    },
    {
        gorsel: "img/kurabiye.jpg",
        ad: "Kurabiye",
        malzemeler: "125 gr tereyağı\n1 su bardağı toz şeker\n1/2 su bardağı esmer şeker\n1 adet yumurta\n1/2 paket kabartma tozu\n1 paket vanilya\n1,5 su bardağı un\n1/2 su bardağı damla çikolata",
        yapilisi: "Tereyağını eritin ve soğutun.\nŞeker ve yumurta ile çırpın.\nSoğutan tereyağını ekleyin ve karıştırın.\nUn, kabartma tozu ve vanilyayı ekleyin ve karıştırın.\nDamla çikolataları ekleyin ve karıştırın.\nCeviz büyüklüğünde parçaları aralıklı olarak tepsiye dizin\nKurabiye kalıplarına dökün ve 180 derece fırında pişirin.",
        zorluk: "Kolay",
        sure: 30
    },
    {
        gorsel: "img/muhallebi.jpg",
        ad: "Muhallebi",
        malzemeler: "3 yemek kaşığı un\n1/2 su bardağı şeker\n1 litre süt\n1 paket vanilya\n3 yemek kaşığı nişasta",
        yapilisi: "Un ve nişastayı 1 su bardağı soğuk sütte çözdürün.\nKalan sütü şekerle birlikte tencerede ısıtın.\nÇözdürdüğünüz karışımı ekleyin ve karıştırın.\nKıvam alıva vanilyayı ekleyin ve karıştırın.\nKaselere dökün ve soğutun.\nServis etmeden önce üzerini istediğiniz gibi süsleyin.",
        zorluk: "Kolay",
        sure: 45
    }
];


if (localStorage.getItem("tarifler") === null) {
    localStorage.setItem("tarifler", JSON.stringify(ornekTarifler));
}


function hucreEkle(satir, yazi) {
    const hucre = document.createElement("td");
    hucre.textContent = yazi;
    satir.appendChild(hucre);
}


function listeYap(listeTuru, metin) {
    const liste = document.createElement(listeTuru);
    const satirlar = metin.split("\n");

    for (let i = 0; i < satirlar.length; i++) {
        if (satirlar[i].trim() !== "") {
            const madde = document.createElement("li");
            madde.textContent = satirlar[i].trim();
            liste.appendChild(madde);
        }
    }
    return liste;
}


const tabloGovdesi = document.querySelector("#tarif-tablosu");
const aramaKutusu = document.querySelector("#arama");
const zorlukFiltre = document.querySelector("#zorluk-filtre");
const duzenleFormu = document.querySelector("#duzenle-formu");
const duzenleMesaj = document.querySelector("#duzenle-mesaj");


let duzenlenenSira = -1;


function tarifleriKaydet(tarifler) {
    localStorage.setItem("tarifler", JSON.stringify(tarifler));
}


function tabloyuCiz() {
    const tarifler = JSON.parse(localStorage.getItem("tarifler")) || [];
    const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");
    const secilenZorluk = zorlukFiltre.value;

    tabloGovdesi.textContent = "";

    for (let i = 0; i < tarifler.length; i++) {
        const t = tarifler[i];

        
        let goster = true;
        if (secilenZorluk !== "Hepsi" && t.zorluk !== secilenZorluk) {
            goster = false;
        }
        if (!t.ad.toLocaleLowerCase("tr").includes(aranan)) {
            goster = false;
        }

        if (goster) {
            const satir = document.createElement("tr");

            
            const gorselHucre = document.createElement("td");
            const resim = document.createElement("img");
            if (t.gorsel) {
                resim.src = t.gorsel;
            } else {
                resim.src = "img/logo2.png";
            }
            resim.alt = t.ad;
            resim.className = "tarif-resmi";
            gorselHucre.appendChild(resim);
            satir.appendChild(gorselHucre);

            
            hucreEkle(satir, t.ad);

            
            const malzemeHucre = document.createElement("td");
            malzemeHucre.appendChild(listeYap("ul", t.malzemeler));
            satir.appendChild(malzemeHucre);

            
            const yapilisHucre = document.createElement("td");
            yapilisHucre.appendChild(listeYap("ol", t.yapilisi));
            satir.appendChild(yapilisHucre);

            
            hucreEkle(satir, t.zorluk);
            hucreEkle(satir, t.sure + " dakika");

            
            const islemHucre = document.createElement("td");

            const duzenleDugmesi = document.createElement("button");
            duzenleDugmesi.textContent = "✏️ Düzenle";
            duzenleDugmesi.title = "Düzenle";
            duzenleDugmesi.className = "ikon-dugme";
            duzenleDugmesi.addEventListener("click", function () {
                duzenlenenSira = i;
                document.querySelector("#d-ad").value = t.ad;
                document.querySelector("#d-sure").value = t.sure;
                document.querySelector("#d-zorluk").value = t.zorluk;
                document.querySelector("#d-gorsel").value = t.gorsel || "";
                duzenleMesaj.textContent = "";
                duzenleFormu.hidden = false;
                duzenleFormu.scrollIntoView();
            });
            islemHucre.appendChild(duzenleDugmesi);

            const silDugmesi = document.createElement("button");
            silDugmesi.textContent = "🗑️ Sil";
            silDugmesi.title = "Sil";
            silDugmesi.className = "ikon-dugme";
            silDugmesi.addEventListener("click", function () {
                if (confirm(t.ad + " tarifi silinsin mi?")) {
                    tarifler.splice(i, 1);
                    tarifleriKaydet(tarifler);
                    duzenleFormu.hidden = true;
                    tabloyuCiz();
                }
            });
            islemHucre.appendChild(silDugmesi);

            satir.appendChild(islemHucre);
            tabloGovdesi.appendChild(satir);
        }
    }
}


if (tabloGovdesi && aramaKutusu && zorlukFiltre && duzenleFormu) {
    aramaKutusu.addEventListener("input", tabloyuCiz);
    zorlukFiltre.addEventListener("change", tabloyuCiz);

    
    duzenleFormu.addEventListener("submit", function (olay) {
        olay.preventDefault();

        const yeniAd = document.querySelector("#d-ad").value.trim();
        const yeniSure = Number(document.querySelector("#d-sure").value);
        const yeniZorluk = document.querySelector("#d-zorluk").value;
        const yeniGorsel = document.querySelector("#d-gorsel").value.trim();

        let hata = "";

        if (yeniAd.length < 3) {
            hata = "Tarif adı en az 3 karakter olmalı.";
        } else if (yeniSure < 1 || yeniSure > 300) {
            hata = "Hazırlama süresi 1 ile 300 dakika arasında olmalı.";
        } else if (yeniGorsel !== "" && !yeniGorsel.startsWith("http") && !yeniGorsel.startsWith("img/")) {
            hata = "Görsel adresi http ya da img/ ile başlamalı.";
        }

        if (hata !== "") {
            duzenleMesaj.textContent = hata;
            duzenleMesaj.classList.add("hata");
            return;
        }

        const tarifler = JSON.parse(localStorage.getItem("tarifler")) || [];
        tarifler[duzenlenenSira].ad = yeniAd;
        tarifler[duzenlenenSira].sure = yeniSure;
        tarifler[duzenlenenSira].zorluk = yeniZorluk;
        tarifler[duzenlenenSira].gorsel = yeniGorsel;
        tarifleriKaydet(tarifler);

        duzenleFormu.hidden = true;
        tabloyuCiz();
    });

    
    document.querySelector("#d-iptal").addEventListener("click", function () {
        duzenleFormu.hidden = true;
    });

    tabloyuCiz();
}

