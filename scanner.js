// scanner.js
const mdns = require('multicast-dns')();

console.clear();
console.log('\n' + '='.repeat(50));
console.log('🔍 MOLESE WIFI - MDNS SCANNER');
console.log('='.repeat(50));
console.log('Listening for mDNS responses...');
console.log('Press Ctrl+C to stop\n');

// Listen for all mDNS responses
mdns.on('response', (response) => {
    const answers = response.answers || [];
    const additionals = response.additionals || [];
    
    if (answers.length > 0 || additionals.length > 0) {
        console.log('\n📦 mDNS Response Received:');
    }
    
    // Process answers
    answers.forEach(answer => {
        if (answer.type === 'PTR') {
            console.log(`   📍 Service: ${answer.data} (${answer.name})`);
        } else if (answer.type === 'SRV') {
            console.log(`   ⚙️  SRV: ${answer.data.target}:${answer.data.port}`);
        } else if (answer.type === 'TXT') {
            console.log(`   📝 TXT:`, answer.data);
        }
    });
    
    // Process additional records for IPs
    additionals.forEach(additional => {
        if (additional.type === 'A') {
            console.log(`   🌐 IP: ${additional.name} -> ${additional.data}`);
        }
    });
});

// Query for services every 10 seconds
setInterval(() => {
    console.log('\n⏳ Querying for services...');
    mdns.query('_http._tcp.local', 'PTR');
}, 10000);

// Initial query
mdns.query('_http._tcp.local', 'PTR');