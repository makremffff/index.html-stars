// Initialize Mini App
const tg = window.Telegram.WebApp;
tg.expand();

async function testBuy() {
  // request invoice from backend
  const res = await fetch("/api/create-stars-invoice", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      price: 10,               // 10 Stars
      label: "Test Product",
      payload: "test_123"
    })
  });

  const data = await res.json();

  if (data.invoiceLink) {
    tg.openInvoice(data.invoiceLink);
  } else {
    alert("Error: " + data.error);
  }
}

document.getElementById("buyButton").onclick = testBuy;