const twilio = require("twilio");
const  whatsAppReply = async (req, res, reply) => {
    const accountSid = "ACd04c73cc7e5fdcf5e47323cbaea067b8";
    const authToken = "8cff9419f7abd88226e42cf8bace63b9";
    const client = twilio(accountSid, authToken);
    try {
        const response = await client.messages.create({
            from: 'whatsapp:+14155238886',
            body:`${reply}`,
            to: "whatsapp:+919305010570",
        });
        res.status(200).json(response);
    } catch (e) {
        console.log(e);
        res.status(500).json(e);
    }
}
module.exports = whatsAppReply;



