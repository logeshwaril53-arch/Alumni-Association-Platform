document.addEventListener("DOMContentLoaded", function () {

    fetch("http://localhost:5000/events")
        .then(response => response.json())
        .then(data => {

            const table = document.getElementById("eventsTable");

            table.innerHTML = "";

            data.forEach(event => {

                const row = `
                    <tr>
                        <td>${event.id}</td>
                        <td>${event.title}</td>
                        <td>${event.description}</td>
                        <td>${new Date(event.event_date).toLocaleDateString("en-GB")}</td>
                        <td>${event.event_time}</td>
                        <td>${event.location}</td>
                        <td>
                            <button onclick="window.location.href='createEvent.html?id=${event.id}'">
                                Edit
                            </button>

                            <button onclick="deleteEvent(${event.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;

                table.innerHTML += row;

            });

        })
        .catch(error => {
            console.log("Error loading events:", error);
        });

});


function deleteEvent(id) {

    if (!confirm("Are you sure you want to delete this event?")) {
        return;
    }

    fetch(`http://localhost:5000/events/${id}`, {
        method: "DELETE"
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);
        location.reload();
    })
    .catch(error => {
        console.log(error);
        alert("Error deleting event.");
    });

}