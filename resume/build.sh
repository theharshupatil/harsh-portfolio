#!/usr/bin/env bash
# Builds both résumé PDFs from resume.tex and copies them into public/ for the website.
#   1 page : public/Harshvardhan-Patil-Resume.pdf
#   2 pages: public/Harshvardhan-Patil-CV.pdf
# Needs a TeX distribution with pdflatex (MacTeX / BasicTeX / TeX Live).
set -euo pipefail
cd "$(dirname "$0")"
pdflatex -interaction=nonstopmode -halt-on-error resume.tex > /dev/null
pdflatex -interaction=nonstopmode -halt-on-error -jobname=resume-full "\def\FULLCV{}\input{resume.tex}" > /dev/null
cp resume.pdf ../public/Harshvardhan-Patil-Resume.pdf
cp resume-full.pdf ../public/Harshvardhan-Patil-CV.pdf
rm -f resume.aux resume.log resume.out resume-full.aux resume-full.log resume-full.out
echo "Built: public/Harshvardhan-Patil-Resume.pdf (1 page), public/Harshvardhan-Patil-CV.pdf (2 pages)"
