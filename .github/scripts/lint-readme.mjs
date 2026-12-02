// Lint README.md without requiring a badge or checking repository settings.
// The README omits badges, and a pull request can't change the GitHub
// description or "awesome" topic.
import awesomeLint from 'awesome-lint';
import {createConfig} from 'awesome-lint/config.js';
import {createRules} from 'awesome-lint/rules/index.js';
import badgeRule from 'awesome-lint/rules/badge.js';
import githubRule from 'awesome-lint/rules/github.js';

const rules = createRules().filter(([rule]) => rule !== githubRule && rule !== badgeRule);
await awesomeLint.report({filename: 'README.md', config: createConfig(rules)});
