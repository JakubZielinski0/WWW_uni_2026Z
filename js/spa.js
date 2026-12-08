const TYTULY = {
    glowna: "Historia lotów kosmicznych",
    usa: "USA - Historia Lotów kosmicznych",
    zsrr: "ZSRR - Historia Lotów kosmicznych",
    "reszta-swiata": "Reszta Świata - Historia Lotów kosmicznych",
    kontakt: "Kontakt - Historia Lotów kosmicznych"
}

addEventListener('DOMContentLoaded', () => {
    zaladujStrone(document.getElementsByClassName("active")[0], "glowna")
})

function zaladujStrone(element, nazwa) {
    let main = document.getElementById("tresc")

    fetch("strony/" + nazwa + ".html")
        .then(response => {
            if (!response.ok) {
                throw new Error('Błąd sieci')
            }
            return response.text()
        })
        .then(data => {
            main.innerHTML = data
            document.title = TYTULY[nazwa]

            const poprzedni = document.getElementsByClassName("active")[0]
            if (poprzedni) {
                poprzedni.classList.remove("active")
                poprzedni.removeAttribute("aria-current")
            }
            element.classList.add("active")
            element.setAttribute("aria-current", "page")

            if (nazwa === "kontakt") {
                loadFormularz()
            }
            if (nazwa === "reszta-swiata") {
                zaladujPanstwa()
            }
            bindLupa()
        })
        .catch(error => {
            console.log(error)
            main.innerHTML = "<h1 style='color: red;'>Błąd ładowania treści</h1>"
        })
}

function bindLupa() {
    $("figcaption").hover(
        function () {
            $(this).animate({ fontSize: "1.15em" }, 300)
        },
        function () {
            $(this).animate({ fontSize: "0.9em" }, 300)
        }
    )
}

let ciekawostkaZaladowana = false

function zaladujCiekawostke() {
    const xhr = new XMLHttpRequest()
    xhr.onload = function () {
        document.getElementById("ciekawostka-tresc").textContent = this.responseText
    }
    xhr.open("GET", "dane/ciekawostka.txt", true)
    xhr.send()
}

$("#ciekawostka-btn").on("click", function () {
    if (!ciekawostkaZaladowana) {
        zaladujCiekawostke()
        ciekawostkaZaladowana = true
    }
    const widoczna = $("#ciekawostka").is(":visible")
    $("#ciekawostka").slideToggle(500)
    $(this).text(widoczna ? "Pokaż ciekawostkę" : "Ukryj ciekawostkę")
})

function zaladujPanstwa() {
    $.ajax({
        url: "dane/panstwa.json",
        dataType: "json",
        success: function (panstwa) {
            let wiersze = ""
            for (const panstwo of panstwa) {
                wiersze += "<tr>"
                wiersze += "<td>" + panstwo["Państwo"] + "</td>"
                wiersze += "<td>" + panstwo["Rok"] + "</td>"
                wiersze += "<td>" + panstwo["Pierwszy satelita"] + "</td>"
                wiersze += "<td>" + panstwo["Rakieta"] + "</td>"
                wiersze += "</tr>"
            }
            document.getElementById("panstwa-tbody").innerHTML = wiersze
        }
    })
}
