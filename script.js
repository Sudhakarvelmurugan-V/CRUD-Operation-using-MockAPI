// MockAPI Endpoint URL
const api_url = "https://6b253b9eb0d81f3ce2a0f12f.mockapi.io/api";

// reusable function to handle API requests
async function getMembers() {
    const response = await fetch(`${api_url}/Members`);
    const data = await response.json();
    console.log(data);
}
getMembers();

// GET- Fetch member by id
async function getMember(id) {
    const response = await fetch(`${api_url}/Members/${id}`);
    const data = await response.json();
    console.log(data);
}
getMember(2);

// POST- Create a new member
async function createUser(member) {
    const response = await fetch(`${api_url}/Members`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(member)
    })
    const data = await response.json();
    console.log(data);
}
const newUser = {
    name: "Ram",
    email: "ram123@gamil.com"
}
createUser(newUser);

// UPDATE- Update member data
 async function updateUser (member, id) {
    const response = await fetch(`${api_url}/Members/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(member)
    })
    const data = await response.json();
    console.log(data);
 }
 const updated = {
    name: "Rahul",
    email: "rahul324@gmail.com",
    mobileNumber: "6453728394"
 }
 
 updateUser(updated, 3);

//  DELETE-Delete a member
 async function deleteUser(id) {
    const response = await fetch(`${api_url}/Members/${id}`, {
        method: "DELETE"
    })
    const data = await response.json();
    console.log(data);
    
 }

 deleteUser(13);