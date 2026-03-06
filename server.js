// server.js
const express = require('express');
const bonjour = require('bonjour')();
const os = require('os');
const app = express();
const PORT = 3000;

// Get all local IP addresses for display
function getLocalIPs() {
    const interfaces = os.networkInterfaces();
    const ips = [];
    
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            // Skip internal and non-IPv4 addresses
            if (iface.family === 'IPv4' && !iface.internal) {
                ips.push({
                    interface: name,
                    address: iface.address
                });
            }
        }
    }
    return ips;
}
// Create a simple web interface to show we're running
app.get('/', (req, res) => {
    const ips = getLocalIPs();
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Molese WiFi Discovery</title>
            <style>
                body { 
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                    margin: 0; 
                    padding: 20px; 
                    background: white; 
                    min-height: 100vh; 
                }
                .container { 
                    max-width: 700px; 
                    margin: 0 auto; 
                    background: white; 
                    padding: 30px; 
                    border-radius: 15px; 
                    box-shadow: 0 20px 60px rgba(0,0,0,0.1); 
                    border: 1px solid #eaeef2;
                }
                h1 { 
                    color: #1a2639; 
                    margin-top: 0; 
                    border-bottom: 2px solid #eaeef2; 
                    padding-bottom: 15px; 
                }
                h2 { 
                    color: #2c3e50; 
                    font-size: 1.3em; 
                }
                h3 {
                    color: #2c3e50;
                }
                h4 {
                    color: #2c3e50;
                    margin-bottom: 5px;
                }
                .badge { 
                    background: #1a2639; 
                    color: white; 
                    padding: 5px 15px; 
                    border-radius: 20px; 
                    display: inline-block; 
                    font-size: 0.9em; 
                    margin-bottom: 20px; 
                }
                .info { 
                    background: #f8fafc; 
                    padding: 20px; 
                    border-radius: 10px; 
                    margin: 20px 0; 
                    border-left: 4px solid #1a2639; 
                }
                .ip-list { 
                    background: #f8fafc; 
                    padding: 15px; 
                    border-radius: 8px; 
                    border: 1px solid #eaeef2;
                }
                .ip-item { 
                    background: white; 
                    padding: 12px; 
                    margin: 8px 0; 
                    border-radius: 5px; 
                    font-family: monospace; 
                    display: flex; 
                    align-items: center; 
                    box-shadow: 0 2px 4px rgba(0,0,0,0.02); 
                    border: 1px solid #eaeef2;
                }
                .ip-item:before { 
                    content: "📡"; 
                    margin-right: 10px; 
                    font-size: 1.2em; 
                }
                .success { 
                    color: #0b5e42; 
                    font-weight: bold; 
                    background: #e3f7ec; 
                    padding: 10px; 
                    border-radius: 5px; 
                }
                .instructions { 
                    background: #f8fafc; 
                    border-left: 4px solid #fbbf24; 
                    padding: 20px; 
                    margin-top: 25px; 
                    border-radius: 5px; 
                }
                .instructions ol { 
                    margin-bottom: 0; 
                    color: #1e293b;
                }
                .instructions li { 
                    margin: 10px 0; 
                    color: #334155;
                }
                .app-suggestions { 
                    display: grid; 
                    grid-template-columns: 1fr 1fr; 
                    gap: 15px; 
                    margin: 20px 0; 
                }
                .app-card { 
                    background: white; 
                    padding: 15px; 
                    border-radius: 8px; 
                    box-shadow: 0 4px 6px rgba(0,0,0,0.02); 
                    border: 1px solid #eaeef2;
                }
                .app-card.ios { 
                    border-top: 4px solid #000; 
                }
                .app-card.android { 
                    border-top: 4px solid #3ddc84; 
                }
                .app-card h3 { 
                    margin-top: 0; 
                    color: #1e293b;
                }
                .app-card p {
                    color: #475569;
                }
                .app-card ul li {
                    color: #475569;
                }
                .url-display { 
                    background: #1a2639; 
                    color: white; 
                    padding: 15px; 
                    border-radius: 8px; 
                    font-family: monospace; 
                    font-size: 1.2em; 
                    text-align: center; 
                    margin: 15px 0; 
                }
                .footer { 
                    margin-top: 30px; 
                    text-align: center; 
                    color: #64748b; 
                    font-size: 0.9em; 
                }
                code { 
                    background: #f1f5f9; 
                    padding: 3px 8px; 
                    border-radius: 3px; 
                    color: #0f172a; 
                    border: 1px solid #e2e8f0;
                }
                strong {
                    color: #1e293b;
                }
                .quick-test {
                    background: #f1f5f9; 
                    padding: 10px; 
                    border-radius: 5px; 
                    margin-top: 15px;
                    border: 1px solid #e2e8f0;
                    color: #334155;
                }
                .quick-test strong {
                    color: #1e293b;
                }
                .network-badge {
                    background: #e6f0ff;
                    color: #1a2639;
                    padding: 2px 6px;
                    border-radius: 3px;
                    font-weight: 500;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="badge">🟢 MOLESE WIFI v1.0.0</div>
                <h1>🔍 WiFi Discovery Service</h1>
                
                <div class="info">
                    <p class="success">✓ Service is running and broadcasting via mDNS!</p>
                    <p><strong>Service Name:</strong> <code>molese-wifi.local</code></p>
                    <p><strong>Port:</strong> <code>${PORT}</code></p>
                    <p><strong>Status:</strong> <span style="color: #0b5e42;">● Active</span></p>
                </div>
                
                <h2>📡 Network Interfaces</h2>
                <div class="ip-list">
                    ${ips.map(ip => `<div class="ip-item"><strong>${ip.interface}:</strong> ${ip.address}</div>`).join('')}
                </div>

                <div class="url-display">
                    🌐 http://${ips.length > 0 ? ips[0].address : 'localhost'}:${PORT}
                </div>
                
                <div class="instructions">
                    <h3>📱 Connect from Your Phone</h3>
                    
                    <div class="app-suggestions">
                        <div class="app-card ios">
                            <h3>🍎 iPhone</h3>
                            <p>Install one of these:</p>
                            <ul style="margin: 5px 0; padding-left: 20px;">
                                <li>"Discovery - DNS-SD Browser"</li>
                                <li>"Bonjour Browser"</li>
                                <li>"Network Analyzer"</li>
                            </ul>
                        </div>
                        
                        <div class="app-card android">
                            <h3>🤖 Android</h3>
                            <p>Install one of these:</p>
                            <ul style="margin: 5px 0; padding-left: 20px;">
                                <li>"Service Browser"</li>
                                <li>"Network Discovery"</li>
                                <li>"Fing"</li>
                            </ul>
                        </div>
                    </div>
                    
                    <h4>Step-by-Step:</h4>
                    <ol>
                        <li><strong>Connect your phone</strong> to the <span class="network-badge">${ips.length > 0 ? ips[0].interface : 'WiFi'}</span> network</li>
                        <li><strong>Open the mDNS browser app</strong> on your phone</li>
                        <li><strong>Look for</strong> <code>"molese-wifi"</code> or <code>"molese-wifi.local"</code></li>
                        <li><strong>Tap on it</strong> to see the IP address and port</li>
                        <li><strong>Open your phone's browser</strong> and go to the discovered URL</li>
                    </ol>
                    
                    <div class="quick-test">
                        <strong>💡 Quick Test:</strong> If you know your computer's IP, just type:<br>
                        <code style="background: white;">http://${ips.length > 0 ? ips[0].address : '[computer-ip]'}:${PORT}</code> in your phone's browser
                    </div>
                </div>
                
                <div class="footer">
                    Molese WiFi Discovery • Broadcasting via mDNS • ${new Date().toLocaleString()}
                </div>
            </div>
        </body>
        </html>
    `);
}); 
// API endpoint for service info
app.get('/api/info', (req, res) => {
    res.json({
        name: 'Molese WiFi Discovery',
        version: '1.0.0',
        status: 'active',
        ips: getLocalIPs(),
        port: PORT,
        service: 'molese-wifi.local',
        timestamp: new Date().toISOString()
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'healthy', service: 'molese-wifi' });
});

// Start the server
app.listen(PORT, () => {
    console.clear();
    console.log('\n' + '='.repeat(60));
    console.log('🚀 MOLESE WIFI DISCOVERY SERVICE');
    console.log('='.repeat(60));
    
    const ips = getLocalIPs();
    console.log('\n📡 Local IP Addresses:');
    ips.forEach(ip => {
        console.log(`   🔹 ${ip.interface.padEnd(10)}: http://${ip.address}:${PORT}`);
    });
    
    // Publish the service via mDNS using bonjour
    const service = bonjour.publish({
        name: 'Molese WiFi',
        type: 'http',
        port: PORT,
        host: 'molese-wifi.local',
        txt: {
            version: '1.0.0',
            platform: 'nodejs',
            author: 'molese',
            description: 'WiFi Discovery Demo'
        }
    });
    
    console.log('\n📢 Broadcasting via mDNS:');
    console.log(`   📍 Service: Molese WiFi`);
    console.log(`   📍 Type: http`);
    console.log(`   📍 Port: ${PORT}`);
    console.log(`   📍 Hostname: molese-wifi.local`);
    console.log(`   📍 TXT Records: version=1.0.0, platform=nodejs`);
    
    console.log('\n⏳ Waiting for discoveries...');
    console.log('📱 Open your phone\'s mDNS browser app to find this service');
    console.log('='.repeat(60) + '\n');
    
    // Log when someone discovers the service
    service.on('up', () => {
        console.log('✅ Service is up and running');
    });
});

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n\n👋 Shutting down Molese WiFi service...');
    bonjour.unpublishAll(() => {
        bonjour.destroy(() => {
            console.log('✅ Service stopped gracefully');
            process.exit();
        });
    });
});

// Handle errors
process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught Exception:', err);
    bonjour.unpublishAll(() => {
        bonjour.destroy();
        process.exit(1);
    });
});