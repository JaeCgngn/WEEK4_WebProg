import express from 'express';
import dotenv from 'dotenv';
import mongodb from 'mongodb';  

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

//MongoDB SETUP
const client = new mongodb.MongoClient(process.env.MONGODB_URI);
const dbName = process.env.MONGODB_NAME || "retail-store";
const db = client.db(dbName);
const customersCollection = db.collection("customers");

async function connectToDatabase(){
    try {
        await client.connect();
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Failed to connect to the database", error);
    }
}

//routes here
app.get("/customers", async (req, res) => {
    try {
        const { username, email } = req.query; // keyvalue pairs
        let filter = {};

        if(username) filter.username = username;
        if(email) filter.email = email;
        const customers = await customerCollections.find(filter).toArray();

        res.status(200).json({ data: customers, message: "Customers retrieved successfully."});

    }catch (error) {
        res.status(500).json({Message: "Internal Server Error.", error: error.mesasage });
    }

});

app.post("/customers", async (req, res) => {
    try{
        const {username, email, password, first_name, last_name, phone, address} = req.body;

        if (!username || !email || !password || !first_name || !last_name) {
            return res.status(400).json({mesage: "Missing required fields.", fields: {username, email, password, first_name, last_name, phone, address}
            });
        }

        const newCustomer = {...req.body, created_at: new Date()};
        const result = await customersCollection.insertOne(newCustomer);

        res.status(201).json({data: result, message: "Customer created successfully."});

    }
    catch (error) {
        res.status(500).json({message: "Internal Server Error.", error: error.message});
    }
});

app.put("/customers/:id", async (req, res) => {
    try{
        const {username, email, password, first_name, last_name, phone, address} = req.body;

        if (!username || !email || !password || !first_name || !last_name) {
            return res.status(400).json({mesage: "Missing required fields.", fields: {username, email, password, first_name, last_name, phone, address}
            });
        }

        const customerID = new mongodb.ObjectId(req.params.id);
        const updatedCustomer = {...req.body, updated_at: new Date()};
        req.status(200).json({data: result, message: "Customer updated successfully."});
    }
    catch (error) {
        res.status(500).json({message: "Internal Server Error.", error: error.message});
    }
});

app.post("/customers", async (req, res) => {
    try{
        const {username, email, password, first_name, last_name, phone, address} = req.body;

        if (!username || !email || !password || !first_name || !last_name) {
            return res.status(400).json({mesage: "Missing required fields.", fields: {username, email, password, first_name, last_name, phone, address}
            });
        }

        const newCustomer = {...req.body, created_at: new Date()};
        const result = await customersCollection.insertOne(newCustomer);

        res.status(201).json({data: result, message: "Customer created successfully."});

    }
    catch (error) {
        res.status(500).json({message: "Internal Server Error.", error: error.message});
    }
});

app.delete("/customers", async (req, res) => {
    try{
        const customerID = new mongodb.ObjectId(req.params.id);
        const result = await customersCollection.deleteOne({_id: customerID});

        req.status(200).json({data: result, message: "Customer deleted successfully."});
    }
    catch (error) {
        res.status(500).json({message: "Internal Server Error.", error: error.message});
    }
});

connectToDatabase().then(() => { 
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
});