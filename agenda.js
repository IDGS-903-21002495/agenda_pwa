// database structure 
const db = new Dexie("Agenda PWA");
db.version(1).stores({ contacts: "++id, name, phone, email" });

const form = document.querySelector("#new-contact-form");
const name_input = document.querySelector("#contact-name");
const phone_input = document.querySelector("#contact-phone");
const email_input = document.querySelector("#contact-email");
const list_contacts = document.querySelector("#table-contacts-body");
const search_input = document.querySelector("#search-input");

// add contact
form.onsubmit = async (event) => {
    event.preventDefault();
    await db.contacts.add({
        name: name_input.value,
        phone: phone_input.value,
        email: email_input.value
    });
    await getContacts();
    form.reset();
    const modal = bootstrap.Modal.getInstance(
        document.getElementById('modal-add-contact')
    );
    modal.hide();
};

// get contacts (with optional filter)
const getContacts = async (filter = '') => {
    let contacts = await db.contacts.reverse().toArray();

    if (filter) {
        const search_contact = filter.toLowerCase();
        contacts = contacts.filter(contact =>
            contact.name.toLowerCase().includes(search_contact) ||
            contact.phone.toLowerCase().includes(search_contact) ||
            contact.email.toLowerCase().includes(search_contact)
        );
    }

    if (list_contacts) {
        list_contacts.innerHTML = contacts
            .map(contact => `
                <tr>
                    <td>${contact.name}</td>
                    <td>${contact.phone}</td>
                    <td>${contact.email}</td>
                    <td>
                        <button class="btn btn-danger btn-sm" onclick="deleteContact(event, ${contact.id})">Eliminar</button>
                    </td>
                </tr>
            `)
            .join('');
    }
};

// delete contact 
const deleteContact = async (event, id) => {
    await db.contacts.delete(id);
    await getContacts(search_input.value); 
};

if (search_input) {
    search_input.addEventListener("input", (e) => {
        const value = e.target.value;
        getContacts(value);
    });
}

window.onload = () => getContacts();
