const NOT_AVAILABLE = "No disponible";

function showContact(contact) {
  const name = contact?.name ?? NOT_AVAILABLE;
  const email = contact?.email ?? NOT_AVAILABLE;
  const city = contact?.address?.city ?? NOT_AVAILABLE;

  console.log(`Nombre: ${name} | Correo: ${email} | Ciudad: ${city}`);
}

const completeContact = {
  name: "Marta",
  email: "marta@example.com",
  address: {
    city: "Castellón",
    postalCode: "12001",
  },
};

const contactWithoutAddress = {
  name: "Pablo",
  email: "pablo@example.com",
};

const contactWithEmptyAddress = {
  name: "Lucía",
  address: {},
};

showContact(completeContact);
showContact(contactWithoutAddress);
showContact(contactWithEmptyAddress);
showContact(null);