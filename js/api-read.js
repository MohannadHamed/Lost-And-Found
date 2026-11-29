const tablebody = document.getElementById("items-table-body");

async function getItems() {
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

            let category = document.createElement("td");
            category.textContent = item.category;

            let location = document.createElement("td");
            location.textContent = item.location;

            let date = document.createElement("td");
            date.textContent = item.date;

            let contact = document.createElement("td");
            contact.textContent = item.contact;

            let status = document.createElement("td");
            let statusBadge = document.createElement("span");
            statusBadge.textContent = item.status;
            if (item.status === "Open") {
                statusBadge.classList.add("badge-open");
            } else {
                statusBadge.classList.add("badge-claimed");
            }
            status.appendChild(statusBadge);

            let actions = document.createElement("td");
            actions.innerHTML = `<button class="edit-btn" data-id="${item.id}">Edit</button> <button class="delete-btn" data-id="${item.id}">Delete</button>`;

            row.append(title, type, category, location, date, contact, status, actions)
            tablebody.appendChild(row);
        });

    } catch (error) {
        console.log(error);

    }
}

getItems();