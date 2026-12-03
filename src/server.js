require('dotenv').config();
const app = require('./app');
const { connectRedis } = require('./config/redis');
const PORT = process.env.PORT || 4800;

const startServer = async () => {
    try {
        await connectRedis();
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error);
        process.exit(1);
    }
};

startServer();