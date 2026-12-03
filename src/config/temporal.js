const { Connection, Client } = require('@temporalio/client');
const { randomUUID } = require('crypto');

let temporalClient;
const connectTemporal = async () => {
    if (temporalClient) {
        return temporalClient;
    }
    const connection = await Connection.connect({ address: process.env.TEMPORAL_ADDRESS || 'localhost:7233' });
    temporalClient = new Client({ connection, namespace: process.env.TEMPORAL_NAMESPACE || 'default' });
    console.log('Temporal client connected successfully');
    return temporalClient;
};

const executeHotelWorkflow = async (payload) => {
    const client = await connectTemporal();
    return client.workflow.execute('hotelWorkflow', {
        workflowId: `hotel-aggregation-${randomUUID()}`,
        taskQueue: process.env.TEMPORAL_TASK_QUEUE || 'hotel-task-queue',
        args: [payload]
    });
};

module.exports = {
    connectTemporal,
    executeHotelWorkflow
};