const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

const currentYear = document.getElementById("currentYear");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
// VERIFICATION BEHAVIOR

if (plateTab && qrTab && platForm && qrForm && verificationMessage) {
const plateTab = document.getElementById("plateTab");
const qrTab = document.getElementById("qrTab");
const plateForm = document.getElementById("plateForm");
const qrForm = document.getElementById("qrForm");
const verificationMessage = document.getElementById("verificationMessage");

function showVerificationMethod(method) {
    const usePlate = method === "plate";

    plateForm.hidden = !usePlate;
    qrForm.hidden = usePlate;

    plateTab.classList.toggle("active", usePlate);
    qrTab.classList.toggle("active", !usePlate);

    plateTab.setAttribute("aria-selected", usePlate);
    qrTab.setAttribute("aria-selected", !usePlate);

    verificationMessage.hidden = true;
    verificationMessage.textContent = "";
}

plateTab.addEventListener("click", () => {
    showVerificationMethod("plate");
});

qrTab.addEventListener("click", () => {
    showVerificationMethod("qr");
});

function showDemoMessage(event) {
    event.preventDefault();

    verificationMessage.textContent =
        "The page is working, but live vehicle records are not connected yet. No vehicle has been verified.";
    verificationMessage.hidden = false;
}

plateForm.addEventListener("submit", showDemoMessage);
qrForm.addEventListener("submit", showDemoMessage);
}

// STAFF LOGIN BEHAVIOR

const staffLoginForm = document.getElementById("staffLoginForm");
const loginNotice = document.getElementById("loginNotice");

if (staffLoginForm && loginNotice) {
    staffLoginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        loginNotice.textContent =
            "This is the frontend prototype. Staff sign-in will work after we connect the backend.";
        loginNotice.hidden = false;
    });
}

// STAFF DASHBOARD BEHAVIOUR

function toggleDashboardMenu() {
    const sidebar = document.getElementById("dashboardSidebar");
    const button = document.getElementById("dashboardMenuToggle");

    if (!sidebar || !button) return;

    const isOpen = sidebar.classList.toggle("open");

    button.setAttribute("aria-expanded", String(isOpen));
}

// MEMBERS PAGE BEHAVIOUR

const memberForm = document.getElementById("memberForm");
const memberTableBody = document.getElementById("memberTableBody");
const memberSearch = document.getElementById("memberSearch");
const memberCount = document.getElementById("memberCount");
const memberFormMessage = document.getElementById("memberFormMessage");

if (memberForm && memberTableBody) {
    memberForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("memberName").value.trim();
        const phone = document.getElementById("memberPhone").value.trim();
        const type = document.getElementById("memberType").value;
        const park = document.getElementById("memberPark").value.trim();

        if (!name,  !phone,  !type || !park) {
            return;
        }

        const row = document.createElement("tr");

        const memberCell = document.createElement("td");
        const nameElement = document.createElement("strong");
        const phoneElement = document.createElement("small");

        nameElement.textContent = name;
        phoneElement.textContent = phone;
        memberCell.append(nameElement, phoneElement);

        const typeCell = document.createElement("td");
        typeCell.textContent = type;

        const parkCell = document.createElement("td");
        parkCell.textContent = park;

        row.append(memberCell, typeCell, parkCell);
        memberTableBody.appendChild(row);

        memberForm.reset();
        memberFormMessage.textContent =
            "Sample member added to this page. It has not been saved to the database.";
        memberFormMessage.hidden = false;

        filterMemberRows();
    });
}

function filterMemberRows() {
    if (!memberTableBody || !memberSearch) {
        return;
    }

    const searchText = memberSearch.value.trim().toLowerCase();
    const rows = Array.from(memberTableBody.querySelectorAll("tr"));
    let visibleCount = 0;

    rows.forEach((row) => {
        const matches = row.textContent.toLowerCase().includes(searchText);
        row.hidden = !matches;

        if (matches) {
            visibleCount++;
        }
    });

    if (memberCount) {
        memberCount.textContent = `${visibleCount} record${visibleCount === 1 ? "" : "s"} shown`;
    }
}

if (memberSearch) {
    memberSearch.addEventListener("input", filterMemberRows);
}

// VEHICLE PAGE BEHAVIOUR

// Vehicles page: demonstration records only
const vehicleForm = document.getElementById("vehicleForm");
const vehicleTableBody = document.getElementById("vehicleTableBody");
const vehicleSearch = document.getElementById("vehicleSearch");
const vehicleCount = document.getElementById("vehicleCount");
const vehicleFormMessage = document.getElementById("vehicleFormMessage");

if (
    vehicleForm &&
    vehicleTableBody &&
    vehicleSearch &&
    vehicleCount &&
    vehicleFormMessage
) {
    function updateVehicleCount() {
        const visibleRows = Array.from(vehicleTableBody.rows).filter(
            row => row.style.display !== "none"
        );
        vehicleCount.textContent = visibleRows.length;
    }

    function filterVehicleRows() {
        const searchText = vehicleSearch.value.trim().toLowerCase();

        Array.from(vehicleTableBody.rows).forEach(row => {
            const rowText = row.textContent.toLowerCase();
            row.style.display = rowText.includes(searchText) ? "" : "none";
        });

        updateVehicleCount();
    }

    vehicleSearch.addEventListener("input", filterVehicleRows);

    vehicleForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const owner = document.getElementById("vehicleOwner").value.trim();
        const plate = document.getElementById("vehiclePlate").value.trim().toUpperCase();
        const make = document.getElementById("vehicleMake").value.trim();
        const type = document.getElementById("vehicleType").value;

        const duplicatePlate = Array.from(vehicleTableBody.rows).some(row => {
            return row.cells[0].textContent.trim().toUpperCase() === plate;
        });

        if (duplicatePlate) {
            vehicleFormMessage.textContent =
                "That plate number is already in the demonstration table.";
            return;
        }

        const newRow = vehicleTableBody.insertRow();
        const values = [plate, owner, make, type, "Demo"];

        values.forEach(value => {
            const cell = newRow.insertCell();
            cell.textContent = value;
        });

        vehicleForm.reset();
        vehicleSearch.value = "";
        vehicleFormMessage.textContent =
            "Demo record added on this page only. It has not been saved to the database.";

        filterVehicleRows();
    });
}


// RIDERS AND ASSIGNMENT PAGE BEHAVIOUR

// Riders and assignments page: demonstration records only
const riderAssignmentForm = document.getElementById("riderAssignmentForm");
const riderAssignmentTableBody = document.getElementById("riderAssignmentTableBody");
const riderAssignmentSearch = document.getElementById("riderAssignmentSearch");
const riderAssignmentCount = document.getElementById("riderAssignmentCount");
const riderFormMessage = document.getElementById("riderFormMessage");

if (
    riderAssignmentForm &&
    riderAssignmentTableBody &&
    riderAssignmentSearch &&
    riderAssignmentCount &&
    riderFormMessage
) {
    function updateRiderAssignmentCount() {
        const visibleRows = Array.from(riderAssignmentTableBody.rows).filter(
            row => row.style.display !== "none"
        );

        riderAssignmentCount.textContent = visibleRows.length;
    }

    function filterRiderAssignments() {
        const searchText = riderAssignmentSearch.value.trim().toLowerCase();

        Array.from(riderAssignmentTableBody.rows).forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(searchText)
                ? ""
                : "none";
        });

        updateRiderAssignmentCount();
    }

    riderAssignmentSearch.addEventListener("input", filterRiderAssignments);

    riderAssignmentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const rider = document.getElementById("assignmentRider").value.trim();
        const phone = document.getElementById("assignmentPhone").value.trim();
        const plate = document.getElementById("assignmentPlate").value.trim().toUpperCase();
        const shift = document.getElementById("assignmentShift").value;
        const park = document.getElementById("assignmentPark").value.trim() || "Not specified";
        const status = document.getElementById("assignmentStatus").value;

        const newRow = riderAssignmentTableBody.insertRow();
        const values = [rider, phone, plate, shift, park, status];

        values.forEach(value => {
            const cell = newRow.insertCell();
            cell.textContent = value;
        });

        riderAssignmentForm.reset();
        riderAssignmentSearch.value = "";
        riderFormMessage.textContent =
            "Demo assignment added on this page only. It has not been saved to the database.";

        filterRiderAssignments();
    });
}


// Parks and branches page: demonstration records only
const parkForm = document.getElementById("parkForm");
const parkTableBody = document.getElementById("parkTableBody");
const parkSearch = document.getElementById("parkSearch");
const parkCount = document.getElementById("parkCount");
const parkFormMessage = document.getElementById("parkFormMessage");

if (parkForm && parkTableBody && parkSearch && parkCount && parkFormMessage) {
    function updateParkCount() {
        const visibleRows = Array.from(parkTableBody.rows).filter(
            row => row.style.display !== "none"
        );

        parkCount.textContent = visibleRows.length;
    }

    function filterParkRows() {
        const searchText = parkSearch.value.trim().toLowerCase();

        Array.from(parkTableBody.rows).forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(searchText)
                ? ""
                : "none";
        });

        updateParkCount();
    }

    parkSearch.addEventListener("input", filterParkRows);

    parkForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("parkName").value.trim();
        const type = document.getElementById("parkType").value;
        const address = document.getElementById("parkAddress").value.trim();
        const contact = document.getElementById("parkContact").value.trim() || "Not provided";
        const status = document.getElementById("parkStatus").value;

        const newRow = parkTableBody.insertRow();
        [name, type, address, contact, status].forEach(value => {
            const cell = newRow.insertCell();
            cell.textContent = value;
        });

        parkForm.reset();
        parkSearch.value = "";
        parkFormMessage.textContent =
            "Demo location added on this page only. It has not been saved to the database.";

        filterParkRows();
    });
}

// REPORT PAGE
const reportForm = document.getElementById("reportForm");
const reportMessage = document.getElementById("reportMessage");
const reportPreviewDescription = document.getElementById("reportPreviewDescription");
const reportPreviewMessage = document.getElementById("reportPreviewMessage");

if (
    reportForm &&
    reportMessage &&
    reportPreviewDescription &&
    reportPreviewMessage
) {
    reportForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const reportType = document.getElementById("reportType").value;
        const startDate = document.getElementById("reportStartDate").value;
        const endDate = document.getElementById("reportEndDate").value;

        if (endDate < startDate) {
            reportMessage.textContent = "The end date must be the same as or later than the start date.";
            return;
        }

        reportMessage.textContent =
            "Date range accepted. This prototype cannot retrieve report records yet.";

        reportPreviewDescription.textContent =
            `${reportType} report: ${startDate} to ${endDate}`;

        reportPreviewMessage.textContent =
            "Report settings are ready. Connect the page to the BEMOA database to display actual records.";
    });
}