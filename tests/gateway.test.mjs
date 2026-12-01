import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('entry page requires an explicit visit to the protected handbook', () => {
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert(!/<meta\b[^>]*http-equiv\s*=\s*["']?refresh/i.test(html));
  assert(!/<script\b/i.test(html));
  assert(!/<(?:iframe|form|input)\b/i.test(html));
  const links=[...html.matchAll(/\bhref="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(links.length,1);
  const destination=new URL(links[0]);
  assert.equal(destination.protocol,'https:');
  assert.equal(destination.username,'');
  assert.equal(destination.password,'');
  assert.equal(destination.search,'');
  assert.equal(destination.hash,'');
  assert(html.includes('当前手册地址：'+destination.hostname));
});
