// ========================================
// File: ecosystem.config.js
// Description: Конфигурация PM2 для atr-arenda
// ========================================

module.exports = {
  apps: [
    {
      name: 'atr-arenda',
      cwd: '/var/www/atr-arenda',
      script: 'npm',
      args: 'start',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        NEXT_PUBLIC_SITE_URL: 'https://avtovishki-arenda.ru',
        NEXT_PUBLIC_PHONE_RAW: '79262097373',
        NEXT_PUBLIC_PHONE_FORMATTED: '+7 (926) 209-73-73',
        NEXT_PUBLIC_ADDRESS: 'г. Москва, Ижорская ул., д. 8, стр. 2',
        NEXT_PUBLIC_WORKING_HOURS: 'Пн–Вс: 08:00–22:00',
        NEXT_PUBLIC_TELEGRAM_LINK: 'https://t.me/ATR7373',
        NEXT_PUBLIC_YANDEX_METRIKA_ID: '109204899',
        // 🔹 Критично для MAX API (НУЦ Минцифры)
        NODE_EXTRA_CA_CERTS: '/etc/ssl/max-ca.pem',
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
        NODE_EXTRA_CA_CERTS: '/etc/ssl/max-ca.pem',
      },
    },
  ],
};