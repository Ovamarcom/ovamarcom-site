// PM2 process manager — production runtime on Hostinger VPS.
// Cluster mode for zero-downtime reloads + graceful shutdown.
module.exports = {
  apps: [
    {
      name: 'ovamarcom-web',
      cwd: '/var/www/ovamarcom',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000',
      instances: 2,
      exec_mode: 'cluster',
      autorestart: true,
      max_memory_restart: '512M',
      kill_timeout: 5000,
      wait_ready: false,
      env: {
        NODE_ENV: 'production',
        PORT: '3000',
      },
      out_file: '/var/log/ovamarcom/out.log',
      error_file: '/var/log/ovamarcom/err.log',
      merge_logs: true,
      time: true,
    },
  ],
}
