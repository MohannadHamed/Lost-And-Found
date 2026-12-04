  const API_URL = "https://6b0b1df9ad1cde8121149651.mockapi.io/items";
    const form = document.getElementById("item-form");

    const params = new URLSearchParams(window.location.search);
    const editingId = params.get("id");


    async function LoadItemsFromEdit() {
      if(!editingId) return;

      document.getElementById("form-heading").textContent = "Edit Report";
      document.getElementById("submit-btn").textContent = "Save Changes";

      try{
        const res = await fetch(`${API_URL}/${editingId}`);

        if(!res.ok){
          window.location.href= "404.html";
          return;
        }
        
        const item = await res.json();
        document.getElementById("item-type").value = item.type;
        document.getElementById("item-title").value = item.title;
        document.getElementById("item-category").value = item.category;
        document.getElementById("item-location").value = item.location;
        document.getElementById("item-date").value = item.date;
        document.getElementById("status").value = item.status;
        document.getElementById("item-contact").value = item.contact;

      }catch(error){
        console.log(error);
        
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const data = {
        type: document.getElementById("item-type").value.trim(),
        title: document.getElementById("item-title").value.trim(),
        category: document.getElementById("item-category").value.trim(),
        location: document.getElementById("item-location").value.trim(),
        date: document.getElementById("item-date").value.trim(),
        status: document.getElementById("status").value.trim(),
        contact: document.getElementById("item-contact").value.trim(),
      };
      
      if (!data.type ||!data.title || !data.category || !data.location || !data.date || !data.status || !data.contact) {
    alert("Please fill in all fields before submitting.");
    return;
  }

      try{
        if (editingId) {
        await fetch(`${API_URL}/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        });
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        });
      }

      window.location.href = "dashboard.html";


      }catch(error){
        console.log(error); 
      }
    });



    LoadItemsFromEdit();