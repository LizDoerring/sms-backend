document.getElementById("textForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value,
    phone: form.phone.value,
    message: form.message.value
  };

  const res = await fetch("/send-text", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  const responseMsg = document.getElementById("responseMsg");
  const returnBtn = document.getElementById("returnBtn");

  if (result.success) {
    responseMsg.textContent = "Text Sent, We Will Reply Soon";
    responseMsg.style.color = "green";
  } else {
    responseMsg.textContent = "Failed to Send";
    responseMsg.style.color = "red";
  }

  responseMsg.classList.remove("hidden");
  returnBtn.classList.remove("hidden");
});
