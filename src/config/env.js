require('dotenv').config();

const requiredEnvVars = ['IG_USERNAME', 'IG_PASSWORD'];

requiredEnvVars.forEach((varName) => {
  if (!process.env[varName]) {
    throw new Error(`Missing required environment variable: ${varName}`);
  }
});

module.exports = {
  igUsername: process.env.IG_USERNAME,
  igPassword: process.env.IG_PASSWORD,
  igProxy: process.env.IG_PROXY || null,
  port: process.env.PORT || 3000,
  sessionDir: './sessions',
};