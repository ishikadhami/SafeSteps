// =========================
// TRUSTED CONTACT
// =========================


// Get the elements from HTML

// TRUSTED CONTACT

const nameInput =
    document.getElementById("contactName");

const numberInput =
    document.getElementById("contactNumber");

const saveButton =
    document.getElementById("saveContactBtn");

const message =
    document.getElementById("contactMessage");

const savedContact =
    document.getElementById("savedContact");


function displayContact() {

    const name =
        localStorage.getItem("trustedContactName");

    const number =
        localStorage.getItem("trustedContactNumber");


    if (name && number) {

        savedContact.innerHTML = `
            <div class="saved-contact-card">

                <h4>✓ Trusted Contact</h4>

                <p>
                    ${name} — ${number}
                </p>

                <a
                    href="tel:${number}"
                    class="call-contact">

                    📞 Call ${name}

                </a>

            </div>
        `;

    }

}


saveButton.addEventListener("click", function () {

    const name =
        nameInput.value.trim();

    const number =
        numberInput.value.trim();


    if (name === "" || number === "") {

        message.innerText =
            "⚠️ Please enter both name and phone number.";

        message.style.color = "#d64545";

        return;

    }


    localStorage.setItem(
        "trustedContactName",
        name
    );

    localStorage.setItem(
        "trustedContactNumber",
        number
    );


    message.innerText =
        "✓ Contact saved successfully.";

    message.style.color = "#249b67";


    displayContact();

});


// Show saved contact when page opens

displayContact();
// =========================
// FIND NEARBY HELP
// =========================

const locationButton =
    document.getElementById("locationBtn");

const locationMessage =
    document.getElementById("locationMessage");


// Get user's location

locationButton.addEventListener("click", function () {

    if (!navigator.geolocation) {

        locationMessage.innerHTML =
            "❌ Location services are not supported by your browser.";

        return;
    }


    locationMessage.innerHTML =
        "📍 Getting your location...";


    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;


            locationMessage.innerHTML =
                "✓ Location found. Choose a service below.";


            // Save temporarily for this session

            sessionStorage.setItem(
                "userLatitude",
                latitude
            );

            sessionStorage.setItem(
                "userLongitude",
                longitude
            );

        },

        function () {

            locationMessage.innerHTML =
                "❌ Location permission was not provided.";

        }

    );

});


// Find a specific place

function findPlace(place) {

    const latitude =
        sessionStorage.getItem("userLatitude");

    const longitude =
        sessionStorage.getItem("userLongitude");


    if (!latitude || !longitude) {

        locationMessage.innerHTML =
            "⚠️ Please click 'Find Nearby Help' first.";

        return;
    }


    const mapUrl =
        `https://www.google.com/maps/search/${encodeURIComponent(place)}/@${latitude},${longitude},14z`;


    window.open(mapUrl, "_blank");

}
// SAFETY GUIDANCE

function showAdvice(situation) {

    const adviceBox =
        document.getElementById("adviceBox");

    if (situation === "travel") {

        adviceBox.innerHTML = `
            <h3>🚕 If you feel unsafe while travelling</h3>
            <p>
                Stay calm, move towards a busy or public place
                if possible, and contact someone you trust.
                If you are in immediate danger, contact emergency services.
            </p>
        `;

    }

    else if (situation === "home") {

        adviceBox.innerHTML = `
            <h3>🏠 If you feel unsafe at home</h3>
            <p>
                Move to a safer location if possible and contact
                someone you trust. If there is an immediate threat,
                contact emergency services.
            </p>
        `;

    }

    else if (situation === "fire") {

        adviceBox.innerHTML = `
            <h3>🔥 During a fire</h3>
            <p>
                Leave the building using a safe exit if possible.
                Avoid using elevators and contact emergency services.
            </p>
        `;

    }

    else if (situation === "online") {

        adviceBox.innerHTML = `
            <h3>📱 If you face online harassment</h3>
            <p>
                Avoid responding to threats, save relevant evidence,
                block or report the account, and seek help from
                someone you trust or the appropriate authorities.
            </p>
        `;

    }

}
// TRAVEL CHECKLIST

const travelChecks =
    document.querySelectorAll(".travel-check");

const progressText =
    document.getElementById("progressText");

const progressFill =
    document.getElementById("progressFill");


travelChecks.forEach(function (check) {

    check.addEventListener("change", updateProgress);

});


function updateProgress() {

    let completed = 0;

    travelChecks.forEach(function (check) {

        if (check.checked) {
            completed++;
        }

    });


    const percentage =
        Math.round(
            (completed / travelChecks.length) * 100
        );


    progressText.innerText =
        percentage + "%";

    progressFill.style.width =
        percentage + "%";

}
// HOME SAFETY

function showHomeAdvice(situation) {

    const box =
        document.getElementById("homeAdvice");


    if (situation === "fire") {

        box.innerHTML = `
            <h3>🔥 Fire</h3>
            <p>
                Leave the area using a safe exit if possible.
                Avoid elevators and contact emergency services.
            </p>
        `;

    }

    else if (situation === "gas") {

        box.innerHTML = `
            <h3>💨 Suspected Gas Leak</h3>
            <p>
                Move away from the suspected leak and avoid
                flames or electrical switches. Leave the area
                and contact the appropriate emergency service.
            </p>
        `;

    }

    else if (situation === "electric") {

        box.innerHTML = `
            <h3>⚡ Electrical Emergency</h3>
            <p>
                Avoid touching exposed wires or damaged equipment.
                If it can be done safely, switch off the power
                and seek professional help.
            </p>
        `;

    }

    else if (situation === "medical") {

        box.innerHTML = `
            <h3>🏥 Medical Emergency</h3>
            <p>
                Stay calm, seek immediate medical assistance,
                and contact emergency services if the situation
                is serious or life-threatening.
            </p>
        `;

    }

}