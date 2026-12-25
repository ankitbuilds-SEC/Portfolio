import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const username = 'NdOY6P9yIc';
const endpoint = 'https://leetcode.com/graphql';
const query = `
  query userProfileData($username: String!) {
    matchedUser(username: $username) {
      submitStats { acSubmissionNum { difficulty count } }
      userCalendar { streak totalActiveDays submissionCalendar }
    }
  }
`;

const response = await fetch(endpoint, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Referer: 'https://leetcode.com',
    'User-Agent': 'PortfolioLeetCodeActivity/1.0',
  },
  body: JSON.stringify({ query, variables: { username } }),
  signal: AbortSignal.timeout(15000),
});

if (!response.ok) {
  throw new Error(`LeetCode API returned HTTP ${response.status}`);
}

const payload = await response.json();
if (payload.errors?.length) {
  throw new Error(`LeetCode API error: ${payload.errors.map(error => error.message).join('; ')}`);
}

const profile = payload.data?.matchedUser;
const stats = profile?.submitStats?.acSubmissionNum;
const calendar = profile?.userCalendar;
if (!Array.isArray(stats) || !calendar || typeof calendar.submissionCalendar !== 'string') {
  throw new Error(`LeetCode profile data is incomplete for ${username}`);
}

const countFor = difficulty => {
  const entry = stats.find(item => item.difficulty === difficulty);
  if (!entry || !Number.isInteger(entry.count) || entry.count < 0) {
    throw new Error(`LeetCode ${difficulty} solved count is missing or invalid`);
  }
  return entry.count;
};

let rawCalendar;
try {
  rawCalendar = JSON.parse(calendar.submissionCalendar);
} catch {
  throw new Error('LeetCode submission calendar is not valid JSON');
}
if (!rawCalendar || typeof rawCalendar !== 'object' || Array.isArray(rawCalendar)) {
  throw new Error('LeetCode submission calendar has an invalid shape');
}

const submissionCalendar = {};
for (const [timestamp, count] of Object.entries(rawCalendar)) {
  if (!/^\d+$/.test(timestamp) || !Number.isFinite(Number(count)) || Number(count) < 0) {
    throw new Error('LeetCode submission calendar contains invalid activity data');
  }
  submissionCalendar[timestamp] = Number(count);
}

for (const [name, value] of [['streak', calendar.streak], ['totalActiveDays', calendar.totalActiveDays]]) {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`LeetCode ${name} is missing or invalid`);
  }
}

const snapshot = {
  username,
  updatedAt: new Date().toISOString(),
  totalSolved: countFor('All'),
  easySolved: countFor('Easy'),
  mediumSolved: countFor('Medium'),
  hardSolved: countFor('Hard'),
  streak: calendar.streak,
  totalActiveDays: calendar.totalActiveDays,
  submissionCalendar,
};

const outputPath = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'leetcode.json');
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
console.log(`Updated LeetCode activity for ${username}: ${snapshot.totalSolved} solved.`);
