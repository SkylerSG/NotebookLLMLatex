NOTE: Google seems to have fixed this problem, so this repo. is not needed (and will not be updated).
# Notebook LaTeX Extension

A simple browser extension to render LaTeX in NotebookLLM.

## Use
(Given that I only use this personally, I'm not going to sign it and upload it to firefox.)
1.  Clone or download this repository to your local machine.
2.  Open Firefox and navigate to `about:debugging`.
3.  Click on "This Firefox".
4.  Click on "Load Temporary Add-on...".
5.  Navigate to the directory where you cloned or downloaded this repository and select the `manifest.json` file.

The extension should now be loaded and active.

## Usage

The extension will automatically render LaTeX equations found in on NotebookLLM specifically.

## Included Libraries

This extension uses the KaTeX library for rendering LaTeX. Find more in the vendor/katex directory.
