function getUser() {
    const userDiv = document.getElementById("userInfo");
    userDiv.innerHTML = "Loading user data from API via Promises...."

    fetch("https://jsonplaceholder.typicode.com/users/1")
        .then((response) => {
            if (!response.ok) {
                throw new Error("Connection timed out")
            }
            return response.json();
        })
        .then((user) => {
            userDiv.innerHTML = `
            <h3>User Info:</h3>
            <p><strong>Name: </strong>${user.name}</p>
            <p><strong>Email: </strong>${user.email}</p>
            <p><strong>Phone: </strong>${user.phone}</p>
            `;
        })
        .catch((error) => {
            userDiv.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
        });
}