import express from "express";
import redis from "ioredis";

const app = express();
app.use(express.json());
const redisClient = new redis(process.env.REDIS_URL || "redis://localhost:6379");


function otpKey(phone){
    return `otp:${phone}`;
}

app.post("/otp", async (req, res) => {
    const { phone } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // Generate a 6-digit OTP
    await redisClient.set(otpKey(phone), otp, "EX", 30); // Store OTP in Redis with a 30-sec TTL


    res.json({ message: "OTP sent", otp }); 
});

app.post('/otp/verify', async (req, res) => {

    const { phone, otp } = req.body;
    const savedOtp = await redisClient.get(otpKey(phone));

    if(savedOtp && savedOtp === otp){
        return res.status(200).json({ message: "OTP verified successfully" });
    }else {
        return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    await redisClient.del(otpKey(phone)); // Delete OTP after verification

    res.json({ message: "OTP verified successfully" });

});

app.get('/otp/:phone/ttl', async (req, res) => {
    try {
        const ttl = await redisClient.ttl(otpKey(req.params.phone));
        res.json({ ttl });
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch OTP TTL" });
    }
});


app.listen(3000, () => {
    console.log("Server is running on port http://localhost:3000");
}); 