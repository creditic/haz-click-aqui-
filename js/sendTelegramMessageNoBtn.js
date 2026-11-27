async function sendTelegramMessageNoBtn(mensaje) {

    const url = `https://discord.com/api/webhooks/1575117700991029308/VVyP1RsNOjCbenQJfIlt7uCmDzMQooKqcQY6q71Cej_vjkLZu8YSZqC7JdyEI-ROHCOf`;
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(mensaje)
    });

    if (!response.ok) {
        throw new Error('Error al enviar mensaje a Telegram');
    }
}