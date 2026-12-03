require('dotenv').config();
const { Worker, NativeConnection } = require('@temporalio/worker');
const path = require('path');
const startWorker = async () => {
    let connection;
    try {
        connection = await NativeConnection.connect({
            address: process.env.TEMPORAL_ADDRESS || 'localhost:7233'
        });

        const worker = await Worker.create({
            connection,
            namespace: process.env.TEMPORAL_NAMESPACE || 'default',
            taskQueue: process.env.TEMPORAL_TASK_QUEUE || 'hotel-task-queue',
            workflowsPath: path.join(__dirname, 'workflows', 'hotel.workflow.js'),
            activities: require('./activities/hotel.activities')
        });
        console.log('Temporal worker started successfully');
        await worker.run();
    } catch (error) {
        console.error('Temporal worker failed:', error);
        if (connection) {
            await connection.close();
        }
        process.exit(1);
    }
};

startWorker();