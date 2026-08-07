import "dotenv/config";

import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT =process.env.PORT || 4001;

const startServer = async () => {
    await connectDB();
    
    app.listen(PORT, () => {
        console.log(`🚀 Auth Service started on port ${PORT}`);
    });
}

startServer();