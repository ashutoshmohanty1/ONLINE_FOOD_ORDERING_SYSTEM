
require('dotenv').config();

const startOrderScheduler = require('./src/utils/orderScheduler')
const connectDB = require('./src/config/db');
const app = require('./src/app');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        // Start automatic order delivery scheduler
        startOrderScheduler();

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server started on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
