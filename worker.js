export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("NYX AI is running!");
    }

    try {
      const update = await request.json();
      const message = update.message;

      if (!message) {
        return new Response("OK");
      }

      const chatId = message.chat.id;
      const text = message.text || "";

      let reply;

      if (text === "/start") {
        reply = "မင်္ဂလာပါ 🌸 NYX AI မှ ကြိုဆိုပါတယ်။";
      } else if (text === "/help") {
        reply = "NYX AI Assistant အသုံးပြုနိုင်ပါပြီ 💗";
      } else {
        reply = "မင်းရဲ့စာကို လက်ခံရရှိပါပြီ 💗";
      }

      await fetch(
        `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            chat_id: chatId,
            text: reply
          })
        }
      );

      return new Response("OK");

    } catch (error) {
      return new Response("Error", { status: 500 });
    }
  }
};
