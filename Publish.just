set shell := ["fish", "-c"]

publish:
    git init -b main
    git add .
    git commit -m "Initial Source Component Atlas"
    git remote add origin https://github.com/KDmasterLOL/design-component-library.git
    git push -u origin main
