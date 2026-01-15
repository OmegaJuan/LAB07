// TASK B2: Implement POST with fetch (Send Message)
// Requirements:
// 1) Validate input (if empty → show “Please type a message first.”)
// 2) Show status: “Sending…”
// 3) Send POST request to: https://httpbin.org/post
// 4) Include:
//    - method: "POST"
//    - headers: { "Content-Type": "application/json" }
//    - body: JSON.stringify({ message, createdAt })
// 5) Parse response JSON and display what you sent (echoed JSON)
//
// Output requirements:
// - Show “Sent successfully.” on success
// - Show error message on failure
// - Display JSON nicely formatted: JSON.stringify(obj, null, 2)

// 0) Access HTML elements (IDs required: msg, btnSend, status, output)
const inputMessage = document.getElementById("msg");
const sendBtn = document.getElementById("btnSend");
const clearBtn = document.getElementById("btnClear");
const statusDiv = document.getElementById("status");
const resultPre = document.getElementById("output");

// 1) Add click event listener to the Send button
// Hint: sendBtn.addEventListener("click", async () => { ... });
sendBtn.addEventListener("click", async () => {
  // 2) Read and trim the input value
  const message = inputMessage.value.trim();
  

  // 3) Validate input: if empty -> show warning and stop
  if (!message) {
    statusDiv.textContent = "Please type a message first.";
    return;
  }
 

  // 4) UI: show sending state + disable button + clear previous output
  statusDiv.textContent = "Sending…";
  sendBtn.disabled = true;
  resultPre.textContent = "";
  


  try {
    // 5) Send POST request using fetch()
    const res = await fetch("https://httpbin.org/post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        createdAt: new Date().toISOString(),
      }),
    });

    // 6) Check res.ok (HTTP errors do not throw automatically)
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    

    // 7) Parse JSON response
    const data = await res.json();
    

    // 8) Display echoed JSON (what we sent back)
    // Hint: data.json contains the sent body in httpbin
    resultPre.textContent = JSON.stringify(data.json, null, 2);
    

    // 9) Success message
    statusDiv.textContent = "Sent successfully.";
    
    // Clear input after successful send
    inputMessage.value = "";
    
  } catch (err) {
    // 10) Error message
    statusDiv.textContent = `Error: ${err.message}`;
    
  } finally {
    // Optional: re-enable the button
    sendBtn.disabled = false;
  }
});

// Clear button event listener
clearBtn.addEventListener("click", () => {
  inputMessage.value = "";
  statusDiv.textContent = "";
  resultPre.textContent = "";
  sendBtn.disabled = false;
});