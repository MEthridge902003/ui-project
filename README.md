# Matrix AI Interface - v1.0

A "Cyber-Glass" themed dashboard built during my journey through **The Odin Project**. This project connects to the Google Gemini API to create a dual-screen terminal experience.

## 🚀 Features
* **Dual-Pane Display:** Screen I handles the conversation, while Screen II uses a "Magic Sorter" to extract specific data.
* **Magic Sorter Logic:** Uses Regex to find content inside `[[brackets]]` and automatically moves it to the secondary display.
* **Matrix UI:** A high-contrast, frosted-glass interface with a typewriter animation effect.
* **Mobile Responsive:** Built with CSS Flexbox to ensure it looks sharp on all devices.

## 🛠️ How to Use
1. Clone this repo: `git clone https://github.com/YOUR-USERNAME/ui-project.git`
2. Open `script.js` and add your **Gemini API Key** to the `GEMINI_API_KEY` constant.
3. Launch `index.html` using a local server (like the VS Code **Live Server** extension).

## 🧠 Sorter Logic Explained
This project uses a specific regular expression `/\[\[([\s\S]*?)\]\]/g` to scan the AI's response. 
* If the AI sends: `"Hello! Here is the code: [[secret_data]]"`
* The Main Screen shows: `"AI: Hello! Here is the code:"`
* Screen II shows: `"secret_data"`

## 📝 Tech Stack
* **HTML5**
* **CSS3** (Glassmorphism & Flexbox)
* **JavaScript** (ES6+, Async/Await, Regex)
* **Google Gemini API**

---
## 🔑 Setup & Security
To keep this repository secure, no API keys are included. To run this project locally:
1. Obtain an API key from [Google AI Studio](https://aistudio.google.com/).
2. Open `script.js` and locate the `GEMINI_API_KEY` constant.
3. Paste your key between the quotes.
4. Use a local server (like VS Code Live Server) to launch the interface.