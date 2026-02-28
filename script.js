const chatBox = document.getElementById("chatBox");


const BASE_FARE = 150;

const SCHEDULE = `
Weekdays: 6:00am – 9:00pm
Weekends: 7:00am – 8:00pm
Public Holidays: 7:00am – 6:00pm
`;


const routes = [
    {
        name: "Owerri Central",
        stops: [
            "Control",
            "Wetheral",
            "Fire Service",
            "MCC",
            "World Bank",
            "Douglas"
        ]
    },
    {
        name: "Naze",
        stops: [
            "Naze",
            "Amakohia",
            "Control",
            "Wetheral",
            "IMSU",
            "Ihiagwa",
            "FUTO"
        ]
    },
    {
        name: "Nekede",
        stops: [
            "Relief Market",
            "Irete",
            "Nekede",
            "Umuguma",
            "Avu"
        ]
    },
    {
        name: "Orji",
        stops: [
            "Orji",
            "Tetlow",
            "Ikenegbu",
            "MCC",
            "Douglas"
        ]
    }
];


function appendMessage(text, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.innerText = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const message = input.value.trim();
    if (!message) return;

    appendMessage(message, "user");
    input.value = "";

    const response = processMessage(message.toLowerCase());
    setTimeout(() => appendMessage(response, "bot"), 400);
}


function processMessage(message) {

    const wantsFare = message.includes("fare") || message.includes("price") || message.includes("cost");
    const wantsRoute = message.includes("route");
    const wantsSchedule = message.includes("schedule") || message.includes("time");

    const locations = extractLocations(message);

    let responseParts = [];

    if (wantsFare && locations.length === 2) {
        responseParts.push(getFare(locations[0], locations[1]));
    }

    if (wantsRoute && locations.length === 2) {
        responseParts.push(getRoute(locations[0], locations[1]));
    }

    if (wantsSchedule) {
        responseParts.push("Schedule:\n" + SCHEDULE);
    }

    if (responseParts.length === 0) {
        return "Please ask about Fare, Route, or Schedules about movement within Imo state.. Example: 'Fare from Naze to Control'";
    }

    return responseParts.join("\n\n");
}


function extractLocations(message) {

    let found = [];

    for (let route of routes) {
        for (let stop of route.stops) {

            let stopLower = stop.toLowerCase();

            if (message.includes(stopLower)) {

                found.push({
                    name: stop,
                    index: message.indexOf(stopLower)
                });
            }
        }
    }

    found.sort((a, b) => a.index - b.index);

    return [...new Set(found.map(item => item.name))];
}



function getFare(from, to) {

    for (let route of routes) {

        let stops = route.stops;
        let fromIndex = stops.indexOf(from);
        let toIndex = stops.indexOf(to);

        if (fromIndex !== -1 && toIndex !== -1) {

            let distance = Math.abs(toIndex - fromIndex);
            let fare = distance * BASE_FARE;

            return `Fare from ${from} to ${to} is ₦${fare}`;
        }
    }

    return "No direct route found between those locations.";
}


function getRoute(from, to) {

    for (let route of routes) {

        let stops = route.stops;
        let fromIndex = stops.indexOf(from);
        let toIndex = stops.indexOf(to);

        if (fromIndex !== -1 && toIndex !== -1) {

            let routePath;

            if (fromIndex < toIndex) {
                routePath = stops.slice(fromIndex, toIndex + 1);
            } else {
                routePath = stops.slice(toIndex, fromIndex + 1).reverse();
            }

            return `Route: ${routePath.join(" → ")}`;
        }
    }

    return "No route available between those destinations.";
}
