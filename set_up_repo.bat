cd app
call npm install
echo y|npx husky set .husky/pre-commit "npx pretty-quick --staged"