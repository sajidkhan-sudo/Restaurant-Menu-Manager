const menuForm = document.getElementById('menuForm');
const foodName = document.getElementById('foodName');
const foodImg = document.getElementById('foodImg');
const category = document.getElementById('category');
const price = document.getElementById('price');
const availability = document.getElementById('availability');
const foodContainer = document.getElementById('foodContainer');
const btnAdd = document.getElementById('btnAdd');
const btnUpdate = document.getElementById('btnUpdate');


let MenusArr = [];               //   In Memory DB    //

if(localStorage.getItem("MenusArr")){
    MenusArr = JSON.parse(localStorage.getItem('MenusArr'))
}


// ========================================================== DELETE ========================================================================================//


function foodDelete (menu) {
    let Delete_ID =  menu.closest('tr').id;


     Swal.fire({
               title: "Are you sure?",
               text: "You won't be able to revert this!",
               icon: "warning",
               showCancelButton: true,
               confirmButtonColor: "#3085d6",
               cancelButtonColor: "#d33",
               confirmButtonText: "Yes, delete it!"
         }).then((result) => {
                 if (result.isConfirmed){
                     let Delete_OBJ = MenusArr.findIndex(m => m.MenuId == Delete_ID);
                     MenusArr.splice(Delete_OBJ,1);
                     localStorage.setItem('MenusArr', JSON.stringify(MenusArr));
                     menu.closest('tr').remove();
                     if(localStorage.getItem('edit-id') === Delete_ID){
                     menuForm.reset();
                     localStorage.removeItem('edit-id');
                     btnAdd.classList.remove('d-none');
                     btnUpdate.classList.add('d-none');

                    }
                  Swal.fire({
                            title: "Deleted!",
                            text: "Your file has been deleted.",
                            icon: "success"
                  });
                }
            });

    }






// ================================================ UPDATE ====================================================================// 

function updateMenu () {
    let update_ID = localStorage.getItem('edit-id');
    let update_OBJ = {
        foodName : foodName.value,
        foodImg : foodImg.value,
        category : category.value,
        price : price.value,
        availability : availability.value,
        MenuId : update_ID
    }

    let updateIndex = MenusArr.findIndex(i => i.MenuId == update_ID);

    MenusArr[updateIndex] = update_OBJ;

    console.log('after updating array:')

    localStorage.setItem('MenusArr', JSON.stringify(MenusArr))

    onfoodRender(MenusArr);

    btnUpdate.classList.add('d-none');
    btnAdd.classList.remove('d-none');
    menuForm.reset();
}





// ================================================ EDIT =======================================================================//


function foodEdit (food) {
    let Edit_id = food.closest('tr').id;
    localStorage.setItem('edit-id', Edit_id);
    let Edit_Obj = MenusArr.find(f => f.MenuId == Edit_id)
    foodName.value = Edit_Obj.foodName;
    foodImg.value = Edit_Obj.foodImg;
    category.value = Edit_Obj.category;
    price.value = Edit_Obj.price;
    availability.value = Edit_Obj.availability;
    btnAdd.classList.add('d-none');
    btnUpdate.classList.remove('d-none');
}







// ================================================ READ ========================================================================//

function onfoodRender (arr) {
    let foods = ``;
    arr.forEach((element,index) => {
        foods +=` <tr id="${element.MenuId}">
                                <td>${index + 1 }</td>
                                <td>${element.foodName}</td>
                                <td><img src="${element.foodImg}" alt="${element.foodName}"></td>
                                <td>${element.category}</td>
                                <td>${element.price}</td>
                                <td>${element.availability}</td>
                                <td>
                                    <button class="btn btn-sm btn-primary" onclick="foodEdit(this)">Edit</button>
                                    <button class="btn btn-sm btn-danger" onclick="foodDelete(this)">Delete</button>
                                </td>
                            </tr>`
    });
    foodContainer.innerHTML = foods;
}

onfoodRender(MenusArr)




// ================================= CREATE ==============================================================================//

function onMenuAdd (eve) {
    eve.preventDefault();
    let MenuObj = {
        foodName : foodName.value,
        foodImg : foodImg.value,
        category: category.value,
        price : price.value,
        availability : availability.value,
        MenuId : Date.now()
    }

    MenusArr.push(MenuObj);
    localStorage.setItem('MenusArr', JSON.stringify(MenusArr));
    menuForm.reset();
    let tr = document.createElement('tr');
    tr.id = MenuObj.MenuId;
    tr.innerHTML = `<td>${MenusArr.length}</td>  
                    <td>${MenuObj.foodName}</td>
                    <td><img src="${MenuObj.foodImg}" alt="${MenuObj.foodName}"></td>
                    <td>${MenuObj.category}</td>
                    <td>${MenuObj.price}</td>
                    <td class="${checkStatus(MenuObj.availability.value)}">${MenuObj.availability}</td>
                    <td>
                            <button class="btn btn-sm btn-primary" onclick="foodEdit(this)">Edit</button>
                            <button class="btn btn-sm btn-danger" onclick="foodDelete(this)">Delete</button>
                    </td>`
    foodContainer.append(tr)

}



menuForm.addEventListener('submit', onMenuAdd);
btnUpdate.addEventListener('click', updateMenu);