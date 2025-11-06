import express from 'express';
import dotenv from 'dotenv';
import mongodb from 'mongodb';  
import bycrypt from 'bycrypt';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
    cors({
        origin: "https",
        credentials: false,
        allowedHeaders: "*",
        methods: "*",
    })
);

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

app.post("/login", async (req,res) =>{
    if (!username || !password){
        return res 
        . status (400)
        .json({ message: "Username and Password are required."});
     }


})

app.post("/register", async (res, req) => {
    const {username, email, password, first_name, last_name} = req.body;
    if (!username || !username || !email || !password || !first_name || !last_name) {
        return res.status(400).json({
            message: "Missing required fields.",
            details: "username, email, password, first_name, last_name are required."
        });
    }

    const existingUser = await customersCollection.findOne({username});
    if(existingUser) {
        return res.status(409).json({message: "user Already exists."});
    }

    const newUser = {
        username,
        email,
        password: await bcrypt.hash(password, 10),
        first_name,
        last_name,
        created_at: new Date(),
    };

    const result = await customersCollection.insertOne(newUser);
    res
    .status(201)
    .json({
        message: "User registeredd successfuly"
    });

});






connectToDatabase().then(() => { 
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
});