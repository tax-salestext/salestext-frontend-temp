module.exports = {
  apps: [
    {
      name: 'salestext-frontend',
      script: 'npm',
      args: 'start',
      cwd: '/home/ubuntu/salestext-tax-frontend',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: '/home/ubuntu/logs/frontend-error.log',
      out_file: '/home/ubuntu/logs/frontend-out.log',
      log_file: '/home/ubuntu/logs/frontend-combined.log',
      time: true,
    },
  ],
};
