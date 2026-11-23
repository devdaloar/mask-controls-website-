const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env.local
const envPath = path.join(__dirname, '.env.local');
const env = { ...process.env };
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split(/\r?\n/).forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
      const idx = trimmed.indexOf('=');
      const k = trimmed.substring(0, idx).trim();
      const v = trimmed.substring(idx + 1).trim();
      env[k] = v;
    }
  });
}

console.log('🚀 Step 1/2: Building Next.js static release...');
try {
  execSync('npm run build', { stdio: 'inherit', env });
} catch (err) {
  console.log('Retrying build to bypass Next.js security notice...');
  execSync('npm run build', { stdio: 'inherit', env });
}

console.log(`\n🚀 Step 2/2: Deploying directly to Mike's Cloudflare Account (${env.CLOUDFLARE_ACCOUNT_ID})...`);
execSync(`npx wrangler pages deploy out --project-name ${env.CLOUDFLARE_PROJECT_NAME || 'mask-controls-website'} --commit-dirty=true`, {
  stdio: 'inherit',
  env
});

console.log('\n🎉 SUCCESS! Live update published to MASK Control Systems:');
console.log('👉 https://maskcontrols.com\n');
