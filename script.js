// 1. Put your key inside double quotes
const GEMINI_API_KEY = "paste-key-here"; 

// 2. Wrap this entire URL in BACKTICKS ( ` )
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${GEMINI_API_KEY}`;

async function sendToScreen() {
    const input = document.getElementById('user-input');
    const display1 = document.getElementById('chat-history'); 
    const display2 = document.getElementById('screen-2');

    // Basic check to make sure input exists and isn't empty
    if (input && input.value !== "") {
        const userText = input.value;
        input.value = ""; // Clear input immediately
        
         typeWriter(`User: ${userText}`, display1, 20);

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: userText }] }]
                })
            });

            if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

            const data = await response.json();
            const aiResponse = data.candidates[0].content.parts[0].text;

            processAIResponse(aiResponse, display1, display2);

        } catch (error) {
            typeWriter(`System Error: ${error.message}`, display1, 20);
            console.error(error);
        }
        input.focus();
    }
}

function processAIResponse(rawText, display1, display2) {
    const bracketRegex = /\[\[([\s\S]*?)\]\]/g;
    let matches = [...rawText.matchAll(bracketRegex)];

    if (matches.length > 0) {
        // Correcting the newline character here
        const screen2Content = matches.map(m => m[1]).join('\n');
        const screen1Content = rawText.replace(bracketRegex, "").trim();

        display2.innerHTML = ""; 
        typeWriter(screen2Content, display2, 30);
        
        if (screen1Content) {
            typeWriter(`AI: ${screen1Content}`, display1, 30);
        }
    } else {
        typeWriter(`AI: ${rawText}`, display1, 30);
    }

    // Keep the main screen from getting overloaded
    setTimeout(() => {
        while (display1.getElementsByTagName('br').length > 8) {
            display1.removeChild(display1.firstChild);
        }
    }, 500);
}

function typeWriter(text, element, speed) {
    if (!element) return;
    let i = 0;
    const interval = setInterval(() => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(interval);
            element.innerHTML += '<br>';
        }
    }, speed);
}

function clearData() {
    const display2 = document.getElementById('screen-2');
    if (display2) display2.innerHTML = "";
}

// Ensure the listener is set up only after the DOM loads
document.addEventListener("DOMContentLoaded", () => {
    const inputField = document.getElementById('user-input');
    if (inputField) {
        inputField.addEventListener("keypress", function(event) {
            if (event.key === "Enter") {
                event.preventDefault();
                sendToScreen();
            }
        });
    }
});