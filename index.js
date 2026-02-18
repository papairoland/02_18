let container = document.getElementById("container")
let sorokSzama = document.getElementById("rows")
let oszlopokSzama = document.getElementById("columns")
let cellaOsszezaras = document.getElementById("collapse")
let keretVastagsag = document.getElementById("border_width")
let ujContainer = document.getElementById("container")
let pixel = document.getElementById("px")

function AddTable(){
    let ujTablazat = document.createElement("table")
    let ujTablazatSorok = sorokSzama.value
    let ujTablazatOszlopok = oszlopokSzama.value
    let ujTablazatKeret = keretVastagsag.value
    for (let index = 0; index < ujTablazatSorok.length; index++) {
        document.createElement("tr")
        for (let index = 0; index < ujTablazatOszlopok; index++) {
            document.createElement("td")
        }
    }
}