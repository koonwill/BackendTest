const express = require('express');
const dotenv = require('dotenv');
const { MongoClient } = require('mongodb');
const errorHandler = require('./middleware/errorHandler.js');
dotenv.config();

const app = express();
const port = 3000;

let db;
const connectDb = async () => {
    try {
        const client = new MongoClient(process.env.MONGO_URI);
        await client.connect();
        db = client.db(process.env.DB_NAME);
        console.log('MongoDB connected');
    }
    catch (err) {
        console.log(err);
        process.exit(1);
    }
}

connectDb();

app.use(express.json());
app.use(errorHandler);

app.use((req, res, next) => {
    req.db = db;
    next();
});

app.use('/api', require('./routes/apiRouter'));

app.listen(port, () => console.log(`Server running on port ${port}`));