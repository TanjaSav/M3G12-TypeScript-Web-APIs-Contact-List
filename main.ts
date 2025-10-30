// Contact data structure definition
interface Contact {
  id: number;
  name: string;
  address: string;
  number: string;
}

// Utility function to select DOM elements
const $ = (sel: string) => document.querySelector(sel) as HTMLElement;
// References to input fields and buttons
const nameInput = $("#name") as HTMLInputElement;
const addressInput = $("#address") as HTMLInputElement;
const numberInput = $("#contact-num") as HTMLInputElement;
const submitBtn = $("#submit-btn") as HTMLButtonElement;
const cancelBtn = $("#cancel-btn") as HTMLButtonElement;
const resetBtn = $("#reset-btn") as HTMLButtonElement;
const recordContainer = $(".record-container");
const messageSpan = $(".message");

// Load contacts from localStorage or create empty array
let contacts: Contact[] = JSON.parse(localStorage.getItem("contacts") || "[]");
// Holds ID of contact being edited (null when adding new one)
let editingId: number | null = null;

// Save all contacts to localStorage
const save = () => localStorage.setItem("contacts", JSON.stringify(contacts));
// Clear input fields and remove error styles
const clearInputs = () => {
  [nameInput, addressInput, numberInput].forEach(i => {
    i.value = "";
    i.classList.remove("input-error");
  });
  messageSpan.textContent = "";
};

// Display temporary message to user
const showMessage = (msg: string) => {
  messageSpan.textContent = msg;
  setTimeout(() => (messageSpan.textContent = ""), 3000);
};

// Render all contact cards to the page
const render = () => {
  recordContainer.innerHTML = "";
  contacts.forEach(c => {
    const card = document.createElement("div");
    card.className = "record-item";
    
  // Populate card with contact details and action buttons
    card.innerHTML = `
      <div class="record-el"><b>Name:</b> ${c.name}</div>
      <div class="record-el"><b>Address:</b> ${c.address}</div>
      <div class="record-el"><b>Contact Number:</b> ${c.number}</div>
      <button type="button" class="edit-btn"><i class="fas fa-edit"></i> Edit Contact</button>
      <button type="button" class="delete-btn" id="delete-btn"><i class="fas fa-trash"></i> Delete Contact</button>
    `;
    // Edit button: populate form with contact data
    (card.querySelector(".edit-btn") as HTMLButtonElement).onclick = () => {
      nameInput.value = c.name;
      addressInput.value = c.address;
      numberInput.value = c.number;
      editingId = c.id;
      submitBtn.textContent = "Update Contact";
    };
    // Delete button: remove contact and re-render
    (card.querySelector(".delete-btn") as HTMLButtonElement).onclick = () => {
      contacts = contacts.filter(x => x.id !== c.id);
      save();
      render();
      showMessage("Contact deleted");
    };
    recordContainer.appendChild(card);
  });
};

//Handle form submission (add or update contact)
submitBtn.addEventListener("click", e => {
  e.preventDefault();
  const inputs = [nameInput, addressInput, numberInput];
  inputs.forEach(i => i.classList.remove("input-error"));

  // Validate inputs
  if (inputs.some(i => !i.value.trim())) {
    inputs.filter(i => !i.value.trim()).forEach(i => i.classList.add("input-error"));
    return showMessage("Please fill in all fields");
  }

  // Create new contact object
  const newContact: Contact = {
    id: editingId ?? Date.now(),
    name: nameInput.value.trim(),
    address: addressInput.value.trim(),
    number: numberInput.value.trim(),
  };

  // Update existing contact or add new one
  if (editingId) {
    contacts = contacts.map(c => (c.id === editingId ? newContact : c));
    showMessage("Contact updated");
  } else {
    contacts.push(newContact);
    showMessage("Contact added");
  }

  // Reset form state and re-render
  editingId = null;
  submitBtn.textContent = "Add Contact";
  save();
  render();
  clearInputs();
});

// Cancel button: reset form without saving
cancelBtn.addEventListener("click", () => {
  clearInputs();
  editingId = null;
  submitBtn.textContent = "Add Contact";
});

// Reset button: delete all contacts
resetBtn.addEventListener("click", () => {
  contacts = [];
  save();
  render();
  showMessage("All contacts deleted");
});

// Initial render on page load
render();
