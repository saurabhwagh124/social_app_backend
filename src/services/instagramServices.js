const { sample } = require('lodash');
const fs = require('fs').promises;
const config = require('../config/env');
const { sleep } = require('../utils/sleep');

async function login(ig, username, password) {
  await ig.simulate.preLoginFlow();
  const loggedInUser = await ig.account.login(username, password);
  process.nextTick(async () => {
    await ig.simulate.postLoginFlow();
    await sleep(1000); // Avoid rate limits
  });

  // Save session
  const sessionData = await ig.state.serialize();
  await fs.mkdir(config.sessionDir, { recursive: true });
  await fs.writeFile(`${config.sessionDir}/${username}.json`, sessionData);

  return loggedInUser;
}

async function getUserPosts(ig) {
  const loggedInUser = await ig.account.currentUser();
  const userFeed = ig.feed.user(loggedInUser.pk);
  const firstPage = await userFeed.items();
  await sleep(1000); // Rate limit
  const secondPage = await userFeed.items();

  return { firstPage, secondPage };
}

async function likeRandomPost(ig) {
  const loggedInUser = await ig.account.currentUser();
  const userFeed = ig.feed.user(loggedInUser.pk);
  const firstPage = await userFeed.items();
  await sleep(1000);
  const secondPage = await userFeed.items();

  if (firstPage.length === 0 && secondPage.length === 0) {
    throw new Error('No posts found');
  }

  const mediaId = sample([firstPage[0]?.id, secondPage[0]?.id].filter(Boolean));
  await ig.media.like({
    mediaId,
    moduleInfo: {
      module_name: 'profile',
      user_id: loggedInUser.pk,
      username: loggedInUser.username,
    },
    d: sample([0, 1]),
  });

  return { message: `Liked post ${mediaId}` };
}

module.exports = { login, getUserPosts, likeRandomPost };