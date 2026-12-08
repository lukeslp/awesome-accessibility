// Lint README.md without checking repository settings: a pull request
// can't change the GitHub description or "awesome" topic.
import awesomeLint from 'awesome-lint';
import {createConfig} from 'awesome-lint/config.js';
import {createRules} from 'awesome-lint/rules/index.js';
import githubRule from 'awesome-lint/rules/github.js';

const rules = createRules().filter(([rule]) => rule !== githubRule);
await awesomeLint.report({filename: 'README.md', config: createConfig(rules)});
