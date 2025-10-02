const fs = require('fs').promises;
const { IgApiClient } = require('instagram-private-api');
const config = require('../config/env');

async function initializeInstagramClient(req, res, next) {
  const username = config.igUsername; // In prod, get from auth (e.g., JWT)
  const sessionFile = `${config.sessionDir}/${username}.json`;

  const ig = new IgApiClient();
  ig.state.generateDevice(username); // Deterministic device IDs
  if (config.igProxy) ig.state.proxyUrl = config.igProxy;

  try {
    // Try to load existing session
    const sessionData = await fs.readFile(sessionFile, 'utf8');
    await ig.state.deserialize(sessionData);
    console.log(`Loaded session for ${username}`);
  } catch (err) {
    if (err.code !== 'ENOENT') throw err; // Ignore if session file not found
    console.log(`No session found for ${username}, will require login`);
  }

  req.ig = ig; // Attach client to request
  next();
}

module.exports = { initializeInstagramClient };