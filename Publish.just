set shell := ["fish", "-c"]

publish:
    git add -A
    git commit -m "Replace font carousels with usage workbench"
    git push
