const createAccountSchema = require('../models/account');

const createAccount = async (req, res, next) => {
    const { error } = createAccountSchema.createAccountSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    const newAccount = {
        user_id: req.user_id,
        name: req.body.name,
        balance: req.body.balance,
        created_at: new Date(),
        updated_at: new Date(),
    };

    try {
        const accountsCollection = req.db.collection('accounts');
        const result = await accountsCollection.insertOne(newAccount);
        res.status(201).json({ message: 'Account created successfully', account: result });
    } catch (dbError) {
        console.error('Database Error:', dbError);
        res.status(500).send({ message: "Failed to create account due to server error." });
    }
}

module.exports = { createAccount };
