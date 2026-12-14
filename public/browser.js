// console.log("frontEnd JS ishga tushdi");
function updateCount() {
const countLength = document.getElementById("item-count");
if (countLength) {
    countLength.innerText = document.querySelectorAll("#item-list li").length;
    }
}

function itemTemplate(item) {
    return `
        <li class="list-group-item list-group-item-info d-flex align-items-center justify-content-between">

            <span class="item-text">${item.reja}</span>
            <div>
                <button data-id="${item._id}" class="edit-me btn btn-secondary btn-sm me-1">
                    Ozgartirish
                </button>
                <button data-id="${item._id}"  class="delete-me btn btn-danger btn-sm">
                    Ochirish
                </button>
            </div>
        </li>`;
}

let createField = document.getElementById("create-field");

document.getElementById("create-form").addEventListener("submit", function (e) {
   e.preventDefault();
   axios  // ===> modern request
   .post("/create-item",{reja: createField.value})
   .then((response) => {
    document
    .getElementById("item-list")
    .insertAdjacentHTML("beforeend", itemTemplate(response.data));
    updateCount();
    createField.value = "";
    createField.focus();
   })
   .catch((err) => {
        console.log("iltimos qaytadan harakat qling! ");
   });
})

//delete operations
const modal = document.querySelector(".confirmModal");
let targetBtn = null
document.addEventListener("click", function (e) {
    
    console.log(e.target);
    if(e.target.classList.contains("delete-me")) {
        targetBtn = e.target
        modal.showModal();
    }
    if(e.target.classList.contains("cancel-btn")) {
        targetBtn = null;
        modal.close();
    }
    if(e.target.classList.contains("confirm-btn")) {
        modal.close();  
        if (targetBtn) {
            axios
            .post("/delete-item", {id: targetBtn.getAttribute("data-id")})
            .then(response => {
                console.log(response.data);
                const li = targetBtn.closest("li");
                
                li.classList.add("removing");
                setTimeout(() => {
                li.remove();
                },400);
                targetBtn = null;
            })
            .catch(err => {
                console.log("iltimos qaytadan harakat qling! ");
            });  
        }   
    }
})
    
//edit operations
document.addEventListener("click", function (e) {
if (e.target.classList.contains("edit-me")) {
    const li = e.target.closest("li");
    const span = li.querySelector(".item-text");
    const currentText = span.innerHTML;
    const id = e.target.getAttribute("data-id");
//edit inputni chiqars
    
    li.innerHTML = `
        <input type="text" class="inline-edit-input form-control form-control-sm me-2" value="${currentText}" />
        <div class="d-flex">
            <button data-id="${id}" class="save-edit-btn btn btn-success btn-sm me-1">Saqlash</button>
            <button data-id="${id}" data-old="${currentText}" class="cancel-edit-btn btn btn-secondary btn-sm">Bekor</button>
        </div>
        `;
    li.querySelector(".inline-edit-input").focus();
}

//eski holiga qaytish
if (e.target.classList.contains("cancel-edit-btn")) {
    const li = e.target.closest("li");
    const oldText = e.target.getAttribute("data-old");
    const id = e.target.getAttribute("data-id");

    li.innerHTML = `
    <span class="item-text">${oldText}</span>
    <div>
        <button data-id="${id}" class="edit-me btn btn-secondary btn-sm me-1">Ozgartirish</button>
        <button data-id="${id}" class="delete-me btn btn-danger btn-sm">Ochirish</button>
    </div>
    `;
}

// saqlash
if (e.target.classList.contains("save-edit-btn")) {
    const li = e.target.closest("li");
    const newInput = li.querySelector(".inline-edit-input").value.trim();
    const id = e.target.getAttribute("data-id");

    if (newInput) {
    axios
        .post("/edit-item", {
        id: id,
        new_input: newInput,
        })
        .then((response) => {
        console.log(response.data);
        li.innerHTML = `
            <span class="item-text">${newInput}</span>
            <div>
            <button data-id="${id}" class="edit-me btn btn-secondary btn-sm me-1">Ozgartirish</button>
            <button data-id="${id}" class="delete-me btn btn-danger btn-sm">Ochirish</button>
            </div>
        `;
        })
        .catch((err) => {
        console.log("Iltimos qaytadan harakat qiling!");
        });
    }
}
});

    // });

document.getElementById("clean-all").addEventListener("click", function (){
    axios.post("/delete-all", {delete_all: true })
    .then(response => {
        const allItems = document.querySelectorAll("#item-list li");
            allItems.forEach((li) => {
            li.classList.add("removing");
            setTimeout(() => {
            allItems.forEach((li) => li.remove());
            },400);
        })
        console.log(response.data.state);
        // document.location.reload();
    })
})
