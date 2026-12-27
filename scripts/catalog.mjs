import fs from "node:fs";
import assert from "node:assert/strict";

const dir = "offline-1.5.0";
const read = (path) => fs.readFileSync(path, "utf8");
const labels = JSON.parse(read("catalog/labels.json"));
const escape = (s) => s.replaceAll("&","&amp;").replaceAll("<","&lt;")
  .replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#x27;");
function anchor(link, title) {
  assert(/^index\.html#[\w~-]+$/.test(link), link);
  return '<a href="' + link + '">' + escape(title) + '</a>';
}
const rows = read("catalog/coverage.tsv").trimEnd().split(/\r?\n/).slice(1).map(line => {
  const [id,,kind,family,title,,link,action,status,note,,options] = line.split("\t");
  const [section,label] = labels[id];
  const links = options ? options.split(" | ").map(pair => {
    const at = pair.lastIndexOf(" ");
    return anchor(pair.slice(at+1),pair.slice(0,at));
  }).join(" ") : "";
  const cells = [escape(kind+" / "+family), escape(section+" / "+title),
    link ? anchor(link,label) : "—",escape(action)+"<br>"+links,escape(status+" "+note)];
  return "<tr>"+cells.map(value=>"<td>"+value+"</td>").join("")+"</tr>";
});
assert.equal(rows.length,468);
fs.writeFileSync(dir+"/coverage.html",read("docs/coverage.template.html").replace("<!-- rows -->",()=>rows.join("")));
for (const file of ["coverage","exports","variants","reference-effects","interactions","board-sources","mose-sources","editor-sources"]) {
  fs.copyFileSync("catalog/"+file+".tsv",dir+"/"+file+".tsv");
}
fs.copyFileSync("release-prep/SOURCES.md", dir + "/SOURCES.md");
