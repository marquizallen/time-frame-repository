// 1️⃣ This describes the shape of the data we send to the backend
// Think of it like a Java DTO, but for TypeScript
interface DirectMessageDto {
  recipientId: string; // UUIDs are strings in JS/TS
  message: string;
}

// 2️⃣ Function to send a direct message
async function sendDirectMessage(
  recipientId: string,
  message: string,
): Promise<void> {

  // Build the object that matches your backend DTO
  const payload: DirectMessageDto = {
    recipientId,
    message
  };

  // Call your Spring Boot API
  const csrfToken = document.querySelector('meta[name="_csrf"]')?.getAttribute("content");
  const csrfHeader = document.querySelector('meta[name="_csrf_header"]')?.getAttribute("content");

  const response = await fetch("/api/messages", {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
          [csrfHeader!]: csrfToken! // send CSRF token header
      },
      credentials: "include",
      body: JSON.stringify(payload)
  });

  // Basic error handling
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Not authenticated");
    }
    if (response.status === 403) {
      throw new Error("Not authorized");
    }
    throw new Error("Failed to send message");
  }
}
// DOM + events
window.addEventListener("DOMContentLoaded", () => {
  const recipientInput = document.getElementById("recipientId") as HTMLInputElement;
  const messageInput = document.getElementById("message") as HTMLInputElement;
  const sendBtn = document.getElementById("sendBtn") as HTMLButtonElement;
  const token = localStorage.getItem("jwt");

  sendBtn.addEventListener("click", async (event) => {
	console.log ({recipientInput, messageInput, sendBtn});
	event.preventDefault();
    try {
      await sendDirectMessage(
        recipientInput.value,
        messageInput.value,
      );
      console.log("✅ Message sent");
    } catch (err) {
      console.error("❌ Error:", err);
    } 
  }); 
});
