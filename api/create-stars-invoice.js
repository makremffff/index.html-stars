export default async function handler(req, res) {
  const { price, label, payload } = req.body;

  const BOT_TOKEN = process.env.BOT_TOKEN;

  const url = `https://api.telegram.org/bot${BOT_TOKEN}/createInvoiceLink`;

  const params = {
    title: label,
    description: "Test purchase in Mini App",
    payload: payload,
    currency: "XTR",       // Stars currency
    provider_token: "",    // stars = empty
    prices: [
      {
        label: label,
        amount: price * 100   // Stars use x100 multiplier
      }
    ]
  };

  const telegramResponse = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params)
  });

  const data = await telegramResponse.json();

  if (!data.ok) {
    return res.status(400).json({ error: data.description });
  }

  return res.status(200).json({
    invoiceLink: data.result
  });
}