

function formsubmit() {
    let table = Number(document.getElementById("tablenum").value)
    let range = Number(document.getElementById("tablerange").value)

    for (let loop = 1; loop <= range; loop++) {

        let syntax = `${table} + ${loop} = ${table * loop}`
        document.getElementById("result").innerHTML += `<p><i>${syntax}</i></p>`

    }

    alert("Table printed successfully")

} 
