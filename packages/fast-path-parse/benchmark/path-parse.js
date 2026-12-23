import benny from 'benny';
import { match as pathToRegExpMatch } from 'path-to-regexp';
import pathToTree from 'path-to-tree';
import fastPathCompile from '../src/aot/parse.js';
import fastPathParse from '../src/runtime/parse.js';

const path = '/user/:id/edit/:page';

const fastPath = fastPathParse(path);
const fastPath2 = fastPathCompile(path);
const pathMatches = pathToRegExpMatch(path);
const tree = pathToTree();
tree.add(path, 2);

// Suite
benny.suite(
  'Parse',
  benny.add('fast path parse', () => {
    fastPath('/user/1234/edit/weather');
  }),
  benny.add('fast path compile', () => {
    fastPath2('/user/1234/edit/weather');
  }),
  benny.add('path-to-regexp match', () => {
    pathMatches('/user/1234/edit/weather');
  }),
  benny.add('path-to-tree', () => {
    tree.find('/user/1234/edit/weather');
  }),
  benny.cycle(),
  benny.complete()
);
