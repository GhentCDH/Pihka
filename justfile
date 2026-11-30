

start: 
    npm run dev

test:
    npm test
# Render PAPER.md (+ paper.bib) to paper.pdf; needs pandoc and typst
build-paper:
    pandoc PAPER.md --citeproc --pdf-engine=typst -o paper.pdf
