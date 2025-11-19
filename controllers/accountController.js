const {createAccountSchema, deleteAccountSchema} = require('../models/account');

const createAccount = async (req, res, next) => {
    const { error } = createAccountSchema.validate(req.body);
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

const deleteAccount = async (req, res, next) => {
    const {error } = deleteAccountSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    try {
        const accountsCollection = req.db.collection('accounts');
        const result = await accountsCollection.deleteOne({
            user_id: req.body.user_id,
            name: req.body.name
        });
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'Account not found' });
        }
        res.status(200).json({ message: 'Account deleted successfully' });
    } catch (dbError) {
        console.error('Database Error:', dbError);
        res.status(500).send({ message: "Failed to delete account due to server error." });
    }
}

module.exports = { createAccount };
