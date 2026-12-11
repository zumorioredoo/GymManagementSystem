let members = [];
let nextID = 1;

const form = document.getElementById("memberForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const id = document.getElementById("memberID").value;
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const age = document.getElementById("age").value.trim();
    const membershipPlan = document.getElementById("membershipPlan").value;
    const gender = getCheckedValue("gender");
    const schedule = getCheckedValue("schedule");
    const services = getCheckedServices();

    if (age === "" || !Number.isInteger(Number(age)) || Number(age) < 1) {
        showMessage("Please enter a valid age.");
        return;
    }

    if (id) {
        const index = members.findIndex(member => member.memberID === Number(id));
        if (index !== -1) {
            members[index].firstName = firstName;
            members[index].lastName = lastName;
            members[index].age = age;
            members[index].membershipPlan = membershipPlan;
            members[index].gender = gender;
            members[index].schedule = schedule;
            members[index].services = services;
            showMessage("Member updated successfully.");
        }
    } else {
        const newMember = new GymMember(nextID, firstName, lastName, age,
            membershipPlan, gender, schedule, services);
        members.push(newMember);
        nextID++;
        showMessage("Member added successfully. ID: " + newMember.memberID);
    }

    displayMembers();
    clearForm();
});

function getCheckedValue(name) {
    const selected = document.querySelector('input[name="' + name + '"]:checked');
    return selected ? selected.value : "";
}

function getCheckedServices() {
    return Array.from(document.querySelectorAll('input[name="services"]:checked'))
        .map(checkbox => checkbox.value);
}

function displayMembers() {
    const table = document.getElementById("memberTable");
    let rows = "";

    members.forEach(member => {
        const details = member.getMemberDetails();
        rows += `
            <tr>
                <td>${details[0]}</td>
                <td>${details[1]}</td>
                <td>${details[2]}</td>
                <td>${details[3]}</td>
                <td>${details[4]}</td>
                <td>${details[5]}</td>
                <td>${details[6]}</td>
                <td>₱${details[7].toLocaleString("en-PH")}</td>
                <td>
                    <button type="button" onclick="editMember(${member.memberID})">Update</button>
                    <button type="button" onclick="deleteMember(${member.memberID})">Delete</button>
                </td>
            </tr>`;
    });

    table.innerHTML = rows;
}

function searchMember() {
    const id = Number(document.getElementById("searchID").value);
    const member = members.find(item => item.memberID === id);

    if (!member) {
        showMessage("Member ID not found.");
        document.getElementById("memberTable").innerHTML = "";
        return;
    }

    document.getElementById("memberTable").innerHTML =
        createMemberRow(member);
    showMessage("Member found.");
}

function createMemberRow(member) {
    return `
        <tr>
            <td>${member.memberID}</td>
            <td>${member.getFullName()}</td>
            <td>${member.age}</td>
            <td>${member.membershipPlan}</td>
            <td>${member.gender}</td>
            <td>${member.schedule}</td>
            <td>${member.services.join(", ") || "None"}</td>
            <td>₱${member.getTotalPayment().toLocaleString("en-PH")}</td>
            <td>
                <button type="button" onclick="editMember(${member.memberID})">Update</button>
                <button type="button" onclick="deleteMember(${member.memberID})">Delete</button>
            </td>
        </tr>`;
}

function editMember(id) {
    const member = members.find(item => item.memberID === id);
    if (!member) return;

    document.getElementById("memberID").value = member.memberID;
    document.getElementById("firstName").value = member.firstName;
    document.getElementById("lastName").value = member.lastName;
    document.getElementById("age").value = member.age;
    document.getElementById("membershipPlan").value = member.membershipPlan;

    document.querySelector('input[name="gender"][value="' + member.gender + '"]').checked = true;
    document.querySelector('input[name="schedule"][value="' + member.schedule + '"]').checked = true;

    document.querySelectorAll('input[name="services"]').forEach(checkbox => {
        checkbox.checked = member.services.includes(checkbox.value);
    });

    document.getElementById("saveButton").textContent = "Update Member";
    showMessage("Editing Member ID " + id + ".");
}

function deleteMember(id) {
    if (!confirm("Delete Member ID " + id + "?")) return;

    members = members.filter(member => member.memberID !== id);
    if (members.length === 0) {
        nextID = 1;
    } else {
        nextID = Math.max(...members.map(member => member.memberID)) + 1;
    }
    displayMembers();
    showMessage("Member deleted successfully.");
}

function showCount() {
    document.getElementById("summary").textContent =
        "Total registered members: " + members.length;
}

function showCollection() {
    let total = 0;
    members.forEach(member => {
        total += member.getTotalPayment();
    });

    document.getElementById("summary").textContent =
        "Total collection: ₱" + total.toLocaleString("en-PH");
}

function clearForm() {
    form.reset();
    document.getElementById("memberID").value = "";
    document.getElementById("saveButton").textContent = "Add Member";
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}

displayMembers();
