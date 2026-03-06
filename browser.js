// browser.js
const bonjour = require('bonjour')();

console.clear();
console.log('\n' + '='.repeat(50));
console.log('🔍 MOLESE WIFI - SERVICE BROWSER');
console.log('='.repeat(50));
console.log('Scanning for HTTP services on your network...');
console.log('Press Ctrl+C to stop\n');

// Browse for all http services
const browser = bonjour.find({ type: 'http' });

browser.on('up', (service) => {
    console.log('\n📱 Found Service!');
    console.log('   📌 Name:', service.name);
    console.log('   🔧 Type:', service.type);
    console.log('   🌐 Host:', service.host);
    console.log('   📍 IPs:', service.addresses.join(', '));
    console.log('   🔌 Port:', service.port);
    if (service.txt && Object.keys(service.txt).length > 0) {
        console.log('   📝 TXT:', service.txt);
    }
    console.log('   🔗 URL: http://' + service.addresses[0] + ':' + service.port);
    console.log('   ' + '-'.repeat(40));
});

browser.on('down', (service) => {
    console.log(`\n❌ Service went offline: ${service.name}`);
});

console.log('Waiting for services to appear...');