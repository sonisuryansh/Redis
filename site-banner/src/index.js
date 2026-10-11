import express from 'express';
import Redis from 'ioredis';


const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

const BANNER_KEY = "app:banner";

app.post('/banner', async (req, res) => {
  try {
    const { message } = req.body;

    if (typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    await redis.set(BANNER_KEY, message);
    res.json({ message: 'Banner updated' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update banner' });
  }
});



app.get("/banner", async (req, res) => {

    const message = await redis.get(BANNER_KEY);
    if (message) {
        res.send({ message });
    } else {
        res.status(404).send({ message: "No banner set" });
    }

});


app.delete("/banner", async (req, res) => {

    await redis.del(BANNER_KEY);
    res.send({ message: "Banner deleted" });

});


app.get("/banner/exists", async (req, res) => {

    const exists = await redis.exists(BANNER_KEY);
    res.send({ exists: Boolean(exists) });

});


app.listen(3001, () => {
    console.log("Server is running on port 3001");
});

