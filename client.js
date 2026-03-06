// client.js
const bonjour = require('bonjour')();
const http = require('http');

const SERVICE_NAME = 'Molese WiFi';
const SERVICE_TYPE = 'http';

console.clear();
console.log('\n' + '='.repeat(50));
console.log(`🔍 LOOKING FOR "${SERVICE_NAME}"`);
console.log('='.repeat(50));

// Find the specific service
const browser = bonjour.find({ type: SERVICE_TYPE });

browser.on('up', (service) => {
    if (service.name === SERVICE_NAME) {
        console.log('\n✅ FOUND YOUR SERVICE!');
        console.log('='.repeat(40));
        console.log(`📌 Service: ${service.name}`);
        console.log(`🌐 Host: ${service.host}`);
        console.log(`📍 IP Addresses: ${service.addresses.join(', ')}`);
        console.log(`🔌 Port: ${service.port}`);
        
        // Try to connect to the service
        const url = `http://${service.addresses[0]}:${service.port}`;
        console.log(`\n📡 Connecting to: ${url}`);
        
        http.get(url, (res) => {
            let data = '';
            
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                console.log(`✅ Connection successful! Status: ${res.statusCode}`);
                console.log(`\n🌐 Service is available at:`);
                console.log(`   ${url}`);
                console.log(`\n📱 Open this URL in your phone's browser!`);
                
                // Extract title from HTML
                const titleMatch = data.match(/<title>(.*?)<\/title>/);
                if (titleMatch) {
                    console.log(`📄 Page title: ${titleMatch[1]}`);
                }
            });
        }).on('error', (err) => {
            console.log(`❌ Connection failed: ${err.message}`);
        });
        
        // Stop browsing once found
        setTimeout(() => {
            browser.stop();
            bonjour.destroy();
        }, 2000);
    }
});

console.log('\n⏳ Searching for Molese WiFi service...');
console.log('Make sure the server is running!');