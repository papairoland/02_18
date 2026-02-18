let container = document.getElementById("container")
let sorokSzama = document.getElementById("rows").value
let oszlopokSzama = document.getElementById("columns").value
let keretVastagsag = document.getElementById("border_width")

function AddTable(){
    let ujTablazat = document.createElement("table")
    let ujTablazatKeret = keretVastagsag.value
    let fejlec = document.getElementById("fejlec")

    for (let i = 0; i < sorokSzama; i++) {
        let ujSor = document.createElement("tr")
        let ujAdat
        for (let j = 0; j < oszlopokSzama; j++) {
            if (fejlec.checked && (i==0 || j==0)){
                ujAdat = document.createElement("th")
            }
            else{
                ujAdat = document.createElement("td")
            }
            ujAdat.style.border = `${ujTablazatKeret}px solid black`;
            ujAdat.innerHTML=Math.round(Math.random()*9000+1000)
            ujSor.append(ujAdat)
        }
        ujTablazat.append(ujSor)
    }

    let cellaOsszezaras = document.getElementById("collapse")
    if (cellaOsszezaras.checked){
        ujTablazat.style.borderCollapse="collapse"
    }

    container.appendChild(ujTablazat)
    
    let vonal = document.createElement("hr")
    container.appendChild(vonal)
}

function Torles(){
    container.innerHTML="";
}
