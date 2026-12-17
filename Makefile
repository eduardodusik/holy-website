.PHONY: lint test
lint:
	npm run lint

test: lint
	npm test
	npm run build
	npm run test:e2e
