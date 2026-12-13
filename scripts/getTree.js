import fs from 'fs';

const tree = {
  "/home/ceri": { url: "/", children: {
    itg: { noPath: true, children: {
      stamina: { url: "/itg/stamina", children: {
        streams: {url: "/itg/streams"},
        streams2: {url: "/itg/streams2"},
      }},
      mods: { url: "/itg/mods", children: {
        aster: {url: "/itg/aster"},
        misfits: {url: "/itg/misfits"},
        njsrt: {url: "/itg/njsrt"},
      }},
      tech: { url: "/itg/tech", children: {
        odim: {url: "/itg/odim"},
        xronial: {url: "/itg/xronial"},
      }},
    }},
    hobbies: { noPath: true, children: {
      graphics: {},
      webdev: {},
    }},
    misc: { noPath: true, children: {
      about: {},
      bookmarks: {},
      friends: {},
      resume: {},
      support: {},
      tree: {},
    }},
  }}
};

const treeOut = [];
let prefix = [];
let depth = 0;
const buildTree = (key, page, isLast=false) => {
  const i = treeOut.length;
  if (i !== 0) {
    prefix.push(isLast ? "└─" : "├─");
  }

  treeOut[i] = {
    title:  key,
    prefix: prefix.join(" ")
  };

  // add # of files, dir flag, prefix
  let mtimeMax = 0;
  if (page.children) {
    const pageChildren  = Object.keys(page.children);
    treeOut[i].numFiles = pageChildren.length;
    treeOut[i].isDir    = true;
    pageChildren.forEach((subpage, j) => {
      const lastChild = j === pageChildren.length - 1;
      prefix[prefix.length-1] = isLast ? "  " : "│ ";
      buildTree(subpage, page.children[subpage], lastChild);
      mtimeMax = Math.max(mtimeMax, treeOut[treeOut.length-1].mtime);
      prefix.pop();
    });
  } else {
    treeOut[i].numFiles = 1;
    treeOut[i].isDir    = false;

  }

  // add size, last modified time
  if (!page.noPath) {
    const pageDir = page.url ? page.url : `/${key}`;
    const path    = `src/routes${pageDir}/+page.svelte`;
    const stat    = fs.statSync(path);
    treeOut[i].url    = pageDir;
    treeOut[i].mtime  = Math.round(stat.mtimeMs);
    treeOut[i].size   = treeOut[i].isDir ? 4000 : stat.size;
  } else {
    treeOut[i].mtime  = mtimeMax;
    treeOut[i].size   = 4000;
  }

  return treeOut;
};

export const getTree = () => {
  buildTree("/home/ceri", tree["/home/ceri"]);
  fs.writeFileSync('src/lib/generated/tree.ts',
    `export const tree = ${JSON.stringify(treeOut)};\n`
  );
};