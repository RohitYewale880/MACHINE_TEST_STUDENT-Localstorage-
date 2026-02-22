let cl = console.log;

let studentcontainer = document.getElementById('studentcontainer');
let stdform = document.getElementById('stdform');
let fname = document.getElementById('fname');
let lname = document.getElementById('lname');
let email = document.getElementById('email');
let contact = document.getElementById('contact');
let btnAddstudent = document.getElementById('btnAddstudent');
let btnUpdatestudent = document.getElementById('btnUpdatestudent');

let stdarr;
if(localStorage.getItem('stdarr')){
    stdarr = JSON.parse(localStorage.getItem('stdarr'))
}
else{
    stdarr = [];
}

function addstdarrtolocalstorage(){
    localStorage.setItem('stdarr', JSON.stringify(stdarr))
}

function snakbar(msg, icon) {
    Swal.fire({
        text: msg,
        icon: icon,
        timer: 3000
    });
}

function createtable(arr){
    let result = ''

    arr.forEach((ele, i) => {
        result += `
            <tr id = "${ele.stdId}">
                <td>${i + 1}</td>
                <td>${ele.fname} ${ele.lname}</td>
                <td>${ele.email}</td>
                <td>${ele.contact}</td>
                <td><i onclick = onEdit(this) class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                <td><i onclick = onRemove(this) class="fa-solid fa-trash fa-2x text-danger"></i></td>
            </tr>
`
    })
    studentcontainer.innerHTML = result;
}

function onstdadd(eve){
    eve.preventDefault();

    let stdobj = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        stdId: Date.now().toString()
    }

    stdform.reset();

    stdarr.push(stdobj);
    addstdarrtolocalstorage();

    let tr = document.createElement('tr');
    tr.id = stdobj.stdId;
    tr.innerHTML = `
                <td>${stdarr.length}</td>
                <td>${stdobj.fname} ${stdobj.lname}</td>
                <td>${stdobj.email}</td>
                <td>${stdobj.contact}</td>
                <td><i onclick = onEdit(this) class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                <td><i onclick = onRemove(this) class="fa-solid fa-trash fa-2x text-danger"></i></td>
    `
    studentcontainer.append(tr);

    snakbar(`The student ${stdobj.fname} ${stdobj.lname} is added successfully...`, 'success');
}

function onRemove(eve){
    let remove_id = eve.closest('tr').id;
    let getconfirm = confirm('Are you sure do you wnat to delete this student...')

    if(getconfirm){
        let getindex = stdarr.findIndex((ele) => ele.stdId === remove_id);
        let std = stdarr.splice(getindex, 1);
        addstdarrtolocalstorage();

        eve.closest('tr').remove()

        let tds = [...document.querySelectorAll('#studentcontainer tr td:first-child')];
        tds.forEach((ele, i) => ele.innerText = i + 1)

        snakbar(`The student ${std[0].fname} ${std[0].lname} is removed successfully...`, 'error');
    }
}

function onEdit(eve){
    let edit_id = eve.closest('tr').id;
    localStorage.setItem('EDIT_ID', edit_id)
    
    let edit_obj = stdarr.find((ele) => ele.stdId === edit_id);

    fname.value = edit_obj.fname;
    lname.value = edit_obj.lname;
    email.value = edit_obj.email;
    contact.value = edit_obj.contact;

    btnAddstudent.classList.add('d-none');
    btnUpdatestudent.classList.remove('d-none');
}

function onupdatestd(eve){
    let update_id = localStorage.getItem('EDIT_ID')
    let updated_obj = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        stdId: update_id
    }

    let getindex = stdarr.findIndex((ele) => ele.stdId === update_id);
    stdarr[getindex] = updated_obj;
    addstdarrtolocalstorage();

    let tr = [...document.getElementById(update_id).children]
    tr[1].innerText = `${updated_obj.fname} ${updated_obj.lname}`;
    tr[2].innerText = updated_obj.email;
    tr[3].innerText =updated_obj.contact;

    btnAddstudent.classList.remove('d-none');
    btnUpdatestudent.classList.add('d-none');

    snakbar(`The student ${updated_obj.fname} ${updated_obj.lname} is updated successfully...`, 'success');
}

createtable(stdarr);
stdform.addEventListener('submit', onstdadd)
btnUpdatestudent.addEventListener('click', onupdatestd);