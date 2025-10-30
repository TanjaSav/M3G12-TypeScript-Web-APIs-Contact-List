"use strict";
const $ = (sel) => document.querySelector(sel);
const nameInput = $("#name");
const addressInput = $("#address");
const numberInput = $("#contact-num");
const submitBtn = $("#submit-btn");
const cancelBtn = $("#cancel-btn");
const resetBtn = $("#reset-btn");
const recordContainer = $(".record-container");
const messageSpan = $(".message");
let contacts = JSON.parse(localStorage.getItem("contacts") || "[]");
let editingId = null;
const save = () => localStorage.setItem("contacts", JSON.stringify(contacts));
const clearInputs = () => {
    [nameInput, addressInput, numberInput].forEach(i => {
        i.value = "";
        i.classList.remove("input-error");
    });
    messageSpan.textContent = "";
};
const showMessage = (msg) => {
    messageSpan.textContent = msg;
    setTimeout(() => (messageSpan.textContent = ""), 3000);
};
const render = () => {
    recordContainer.innerHTML = "";
    contacts.forEach(c => {
        const card = document.createElement("div");
        card.className = "record-item";
        card.innerHTML = `
      <div class="record-el"><b>Name:</b> ${c.name}</div>
      <div class="record-el"><b>Address:</b> ${c.address}</div>
      <div class="record-el"><b>Contact Number:</b> ${c.number}</div>
      <button type="button" class="edit-btn"><i class="fas fa-edit"></i> Edit Contact</button>
      <button type="button" class="delete-btn" id="delete-btn"><i class="fas fa-trash"></i> Delete Contact</button>
    `;
        card.querySelector(".edit-btn").onclick = () => {
            nameInput.value = c.name;
            addressInput.value = c.address;
            numberInput.value = c.number;
            editingId = c.id;
            submitBtn.textContent = "Update Contact";
        };
        card.querySelector(".delete-btn").onclick = () => {
            contacts = contacts.filter(x => x.id !== c.id);
            save();
            render();
            showMessage("Contact deleted");
        };
        recordContainer.appendChild(card);
    });
};
submitBtn.addEventListener("click", e => {
    e.preventDefault();
    const inputs = [nameInput, addressInput, numberInput];
    inputs.forEach(i => i.classList.remove("input-error"));
    if (inputs.some(i => !i.value.trim())) {
        inputs.filter(i => !i.value.trim()).forEach(i => i.classList.add("input-error"));
        return showMessage("Please fill in all fields");
    }
    const newContact = {
        id: editingId !== null && editingId !== void 0 ? editingId : Date.now(),
        name: nameInput.value.trim(),
        address: addressInput.value.trim(),
        number: numberInput.value.trim(),
    };
    if (editingId) {
        contacts = contacts.map(c => (c.id === editingId ? newContact : c));
        showMessage("Contact updated");
    }
    else {
        contacts.push(newContact);
        showMessage("Contact added");
    }
    editingId = null;
    submitBtn.textContent = "Add Contact";
    save();
    render();
    clearInputs();
});
cancelBtn.addEventListener("click", () => {
    clearInputs();
    editingId = null;
    submitBtn.textContent = "Add Contact";
});
resetBtn.addEventListener("click", () => {
    contacts = [];
    save();
    render();
    showMessage("All contacts deleted");
});
render();
