import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'public/**/*', '.drive-context/**/*', '.playwright-cli/**/*']
  },
  firebaseRulesPlugin.configs['flat/recommended']
];
