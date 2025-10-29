import express from "express"
import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import dotenv from "dotenv"
import cors from "cors";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;
connectDB();
app.use(cors({
    origin:"http://localhost:5173"
    }
));
app.use(express.json());
app.use(rateLimiter);  // middleware
app.use("/api/notes", notesRoutes)


// what is an end point?
// endpoint is the combination of url+http method tht lets the client interact with a specific resource


app.listen(PORT,()=>{
    console.log("server started on port" ,PORT )
});


// mongodb+srv://saqibmalick284522_db_user:FcrBXfYz64HEv05Q@notes.gcxtv0u.mongodb.net/?retryWrites=true&w=majority&appName=Notes