const tablebody = document.getElementById("items-table-body");

async function getItems() { //method used to get items from the api and adds then to the dashboard table
    try {
        const response = await fetch("https://6b0b1df9ad1cde8121149651.mockapi.io/items");
        const items = await response.json();

        items.forEach(item => {
            let row = document.createElement("tr");
            row.dataset.id = item.id;
            let title = document.createElement("td");
            title.textContent = item.title;

            let type = document.createElement("td");
            let typeBadge = document.createElement("span");
            typeBadge.textContent = item.type;
            if (item.type === "Lost") {
                typeBadge.classList.add("badge-lost");
            } else {
                typeBadge.classList.add("badge-found");
            }
            type.appendChild(typeBadge);

            let category = document.createElement("td"); //table column holding the category
            category.textContent = item.category;

            let location = document.createElement("td"); //table column holding the location
            location.textContent = item.location;

            let date = document.createElement("td"); //table column holding date
            date.textContent = item.date;

            let contact = document.createElement("td"); //table column holding contact
            contact.textContent = item.contact;

            let status = document.createElement("td"); //table column status

            let statusBadge = document.createElement("span"); //for the status of the item open/claimed
            statusBadge.textContent = item.status;
            if (item.status === "Open") {
                statusBadge.classList.add("badge-open");
            } else {
                statusBadge.classList.add("badge-claimed");
            }
            status.appendChild(statusBadge);

            let actions = document.createElement("td"); //table column holding the buttons

            let editBtn = document.createElement("button"); //generating the edit button
            editBtn.textContent = "Edit";
            editBtn.classList.add("edit-btn");

            let deleteBtn = document.createElement("button"); //generating the delete button
            deleteBtn.textContent = "Delete";
            deleteBtn.classList.add("delete-btn");

            actions.append(deleteBtn,editBtn); //adding the delete/edit buttons

            row.append(title, type, category, location, date, contact, status, actions) //adding every item detail to the row
            tablebody.appendChild(row); //adding the row to the main table

            deleteBtn.addEventListener("click", () =>{ //the delete button event listener 
                deleteTask(item.id,row);
            })
        });

    } catch (error) {
        console.log(error);

    }
}

//Delete method
async function deleteTask(id,row) {
    if (!confirm("Are you sure you want to delete this item?")) { //asks for confirmation before row gets deleted
        return;
    }
    try{
        const response = await fetch(`https://6b0b1df9ad1cde8121149651.mockapi.io/items/${id}`,
            {
                method: "DELETE"
            }
        );
    if(response.ok){ //validated that the deletion happens
        row.remove();
    }

    }catch(error){
        console.log(error);
        
    }
}

getItems();