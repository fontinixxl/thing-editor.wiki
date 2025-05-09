// eslint-disable-next-line no-undef
let fs = require("fs");
// eslint-disable-next-line no-undef
let path = require("path");

let files = fs.readFileSync(path.join(__dirname, "pages-order.txt"), "utf8");
files = files.split("\n").filter((f) => f);
let i = 0;

let duplicates = {};

let replacerNextPage = /\[Next page ->\]\(.*\)/gm;
let replacerPrevPage = /\[<- Previous page\]\(.*\)/gm;

let linksFinder = /\[([^\]]*)\]\(([^\)]*)\)/gm;
const links = {};

for (let f of files) {
  let content = fs.readFileSync(path.join(__dirname, f), "utf8");

  let m;
  linksFinder.lastIndex = 0;
  while ((m = linksFinder.exec(content)) !== null) {
    // This is necessary to avoid infinite loops with zero-width matches
    if (m.index === linksFinder.lastIndex) {
      linksFinder.lastIndex++;
    }

    let text = m[1].toLowerCase();
    let link = m[2];

    if (!links[text]) {
      links[text] = link;
    }
  }
}

for (let f of files) {
  let filePath = path.join(__dirname, f); // Normalize the file path
  let srcContent = fs.readFileSync(filePath, "utf8");
  let content = srcContent;
  let nextFileName = files[i + 1];
  let prevFileName = files[i - 1];

  if (duplicates[f]) {
    throw new Error("pages-order.txt has duplicate entry: " + f);
  }
  duplicates[f] = true;

  if (content.indexOf("Related topics") < 0) {
    console.warn("no related link for: " + f);
  }

  content = replaceLink(f, replacerNextPage, content, "Next page ->", nextFileName);
  content = replaceLink(f, replacerPrevPage, content, "<- Previous page", prevFileName);

  if (content !== srcContent) {
    fs.writeFileSync(filePath, content, "utf8");
  }
  i++;
}

function replaceLink(f, replacer, content, linkText, filename) {
  if (filename) {
    // Normalize the file path
    filename = path.join(path.dirname(f), filename + ".md");
    if (!content.match(replacer)) {
      console.warn("no next page for " + f);
    } else if (content.match(replacer).length > 1) {
      console.warn("next page defined twice in " + f);
    } else {
      content = content.replace(replacer, "[" + linkText + "](" + filename + ")");
    }
  }
  return content;
}

console.log("done");
