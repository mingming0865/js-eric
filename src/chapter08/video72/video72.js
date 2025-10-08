console.log("video 70");

const fetchBlogs = async () => {
    const res = await fetch("http://localhost:8000/blogs")
    const data = await res.json();

    //insert data to html
    const tbody = document.querySelector("#users tbody");

    if (data && data.length) {
        data.forEach((user, index) => {
            tbody.innerHTML += `
             <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
            </tr>
           
    `
        });
    }


}

fetchBlogs()