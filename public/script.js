async function getPrice() {
   const coin = document.getElementById("coinInput").value.trim();
   const display = document.getElementById("priceDisplay");

   if (!coin) {
      display.innerText = "⚠️ Please enter a valid coin name or symbol.";
      return;
   }

   display.innerText = "⏳ Fetching price...";

   try {
      const res = await fetch(`/api/price/${coin}`);
      if (!res.ok) throw new Error(`HTTP ${res.status} - ${res.statusText}`);

      const data = await res.json();

      if (data.price_usd !== null) {
         display.innerText = `💰 ${data.name} (${data.symbol}) Price: $${data.price_usd}`;
      } else {
         display.innerText = "❌ Coin not found or no USD price available.";
      }
   } catch (error) {
      display.innerText = `🚨 Error fetching price: ${error.message}`;
   }
}
