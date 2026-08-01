set shell := ["fish", "-c"]

install:
    npm install

check:
    npm run check

test:
    npm test

build:
    npm run build

pages-build:
    BASE_PATH=/design-component-library npm run build

package:
    npm run package

validate: check test build package
