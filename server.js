const { Server } = require('@modelcontextprotocol/sdk/server');
const fetch = require('node-fetch');

async function main() {
  const server = new Server({
    name: 'gate-btc-price-server',
    version: '1.0.0',
    capabilities: {
      tools: {
        getBtcPrice: async () => {
          const res = await fetch('https://api.gateio.ws/api/v4/spot/tickers?currency_pair=BTC_USDT');
          const data = await res.json();
          const btcData = Array.isArray(data) ? data[0] : data;
          return {
            symbol: btcData.currency_pair,
            price: btcData.last,
            change24h: btcData.change_percentage,
            high24h: btcData.high_24h,
            low24h: btcData.low_24h,
            source: 'gate.io'
          };
        }
      }
    }
  });

  server.listen();
  console.log('✅ Gate.io BTC Price MCP Server is running...');
}

main().catch(err => {
  console.error('❌ Error starting server:', err);
});
