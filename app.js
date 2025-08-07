async function getUser() {
    const userDiv = document.getElementById("userInfo");
    userDiv.innerHTML = "Loading user data from API ..."

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

        if (!response.ok)
            throw new Error("Connection timed out.");

        const user = await response.json();
        userDiv.innerHTML = `
        <h3>User Info:</h3>
        <p><strong>Name: </strong>${user.name}</p>
        <p><strong>Email: </strong>${user.email}</p>
        <p><strong>Phone: </strong>${user.phone}</p>
        `;
    } catch(error){
        userDiv.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
    }
}