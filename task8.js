let contact = {

    name: "Arun",
    phone: "9876543210",
    status: "Online"
};

for (let key in contact) {

    console.log(key + ": " + contact[key]);
}