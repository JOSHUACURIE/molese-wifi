const mdns = require('multicast-dns')();
const SERVICE_NAME = 'my-demo-service';

console.log(`Looking for ${SERVICE_NAME}...`);

// Query for the service
mdns.query({
    questions: [{
        name: SERVICE_NAME,
        type: 'A'
    }]
});

// Listen for responses
mdns.on('response', (response) => {
    console.log('Discovered response:', response.answers);
    
    const serviceIP = response.answers.find(a => a.type === 'A')?.data;
    if (serviceIP) {
        console.log(`✅ Service found at IP: ${serviceIP}`);
        console.log(`Open http://${serviceIP}:3000 in your browser`);
    }
});

// Keep querying every 5 seconds
setInterval(() => {
    console.log('Still searching...');
    mdns.query({
        questions: [{
            name: SERVICE_NAME,
            type: 'A'
        }]
    });
}, 5000);