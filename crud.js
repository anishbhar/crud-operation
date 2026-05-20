let frm = document.getElementById("frm")
let tbody = document.getElementById("tbody")
let btn = document.getElementById("btn")
let hd = document.getElementById("hd")

// dataset
let data = [
    { name: "raj", age: 13 },
    { name: "priya", age: 23 }
]

let editIndex = null

// (R) READ
function readdata() {
    tbody.innerHTML = "" // clear table before re-render
    data.forEach((e, i) => {
        let tr = document.createElement("tr")
        tr.innerHTML = `
            <td>${i + 1}</td>
            <td>${e.name}</td>
            <td>${e.age}</td>
            <td><button onclick="editdata(${i})">Edit</button></td>
            <td><button onclick="deletedata(${i})">Delete</button></td>
        `
        tbody.append(tr)
    })
}
readdata()

// (C/U) ADD or UPDATE
frm.addEventListener("submit", (e) => {
    e.preventDefault()
    let i1 = document.getElementById("i1").value.trim()
    let i2 = document.getElementById("i2").value.trim()
    let obj = { name: i1, age: i2 }

    if (editIndex == null) {
        // Add new
        data.push(obj)
    } else {
        // Update existing (replace old entry)
        data[editIndex] = obj
        btn.innerHTML = "Save"
        hd.innerHTML = "CRUD OPERATION"
    }

    readdata()
    frm.reset()
})

// (D) DELETE
function deletedata(i) {
    if (window.confirm("Are you sure?")) {
        data.splice(i, 1)
        readdata()
        frm.reset()
    }
}

// (U) EDIT
function editdata(i) {
    document.getElementById("i1").value = data[i].name
    document.getElementById("i2").value = data[i].age
    btn.innerHTML = "Update"
    hd.innerHTML = "Update Form"
    editIndex = i
}
