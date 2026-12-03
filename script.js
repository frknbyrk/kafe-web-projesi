document.addEventListener("DOMContentLoaded", function () {

    const iletisimFormu = document.querySelector(".iletisim-form");
    const formSonuc = document.getElementById("form-sonuc");

    if (iletisimFormu) {
        iletisimFormu.addEventListener("submit", function (olay) {
            olay.preventDefault();

            const ad = document.getElementById("ad").value.trim();
            const eposta = document.getElementById("eposta").value.trim();
            const mesaj = document.getElementById("mesaj").value.trim();

            if (ad === "" || eposta === "" || mesaj === "") {
                formSonuc.textContent = "Lütfen tüm alanları eksiksiz doldurun.";
                formSonuc.style.color = "#b02a37";
            } else {
                formSonuc.textContent = "Teşekkürler " + ad + ", mesajınız bize ulaştı!";
                formSonuc.style.color = "#2e6b3e";
                iletisimFormu.reset();
            }
        });
    }

    const filtreButonlari = document.querySelectorAll(".filtre-btn");
    const tabloSatirlari = document.querySelectorAll(".menu-tablo tr");

    if (filtreButonlari.length > 0) {
        filtreButonlari.forEach(function (buton) {
            buton.addEventListener("click", function () {
                filtreButonlari.forEach(b => b.classList.remove("aktif"));
                buton.classList.add("aktif");

                const secilenKategori = buton.getAttribute("data-kategori");

                tabloSatirlari.forEach(function (satir, index) {
                    if (index === 0) return;

                    const kategoriHucresi = satir.cells[1].textContent;

                    if (secilenKategori === "Tumu" || kategoriHucresi.includes(secilenKategori)) {
                        satir.style.display = "";
                    } else {
                        satir.style.display = "none";
                    }
                });
            });
        });
    }

});