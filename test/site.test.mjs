import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const pages = new Map(
  ['/', '/privacidade/', '/termos/', '/404.html'].map(path => [
    path, readFileSync(join('dist', path, path.endsWith('/') ? 'index.html' : ''), 'utf8'),
  ])
);
const origin = 'https://site.invalid';
for (const [route, html] of pages) {
  test(route + ' has metadata, working local links and local assets', () => {
    assert.match(html, /<html lang="pt-PT">/);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.equal(html.match(/<h1(?: |>|\n)/g)?.length, 1);
    for (const [, ref] of html.matchAll(/ (?:href|src)="([^"]+)"/g)) {
      const url = new URL(ref, origin + route);
      if (url.origin !== origin) continue;
      const target = pages.get(url.pathname);
      if (target) {
        if (url.hash) assert.ok(target.includes(`id="${url.hash.slice(1)}"`), ref);
      } else {
        assert.ok(existsSync(join('dist',url.pathname)), ref);
      }
    }
    assert.ok(html.includes('href="/privacidade/"') && html.includes('href="/termos/"'));
  });
}

test('install links share one store destination and the right publication state', () => {
  const links = Array.from([...pages.values()].join('').matchAll(/href="(https:\/\/chromewebstore\.google\.com\/[^"]+)"/g), match => match[1]);
  assert.ok(links.length >= pages.size + 2);
  assert.equal(new Set(links).size, 1);
  const prelaunch = links[0].includes('/search/');
  assert.equal(pages.get('/').includes('Em breve na Chrome Web Store'), prelaunch);
  if (prelaunch) assert.ok(links[0].includes('/search/Despacha'));
  else assert.match(links[0], /\/detail\/[a-p]{32}$/);
});

test('the Pro plan, activation instructions and purchase terms show the same price', () => {
  const price = '3,65 €';
  assert.ok(pages.get('/').includes(`class="price">${price}`));
  assert.ok(pages.get('/termos/').includes(`pagamento único de ${price}`));
  for (const route of ['/', '/termos/']) {
    assert.ok(pages.get(route).includes(`Ativar Pro por ${price}`), route);
  }
});

test('the legal pages cover permissions, account access and sale terms', () => {
  const privacy = pages.get('/privacidade/');
  for (const scope of ['scripting','identity','unlimitedStorage','storage','https://*/*','openid','email','profile','gmail.compose']) {
    assert.ok(privacy.includes(`<code>${scope}</code>`), scope);
  }
  for (const subject of ['Supabase','Stripe','Vercel','Limited Use','Para eliminar a conta no servidor']) {
    assert.ok(privacy.includes(subject), subject);
  }
  for (const subject of ['10 créditos', '14 dias', 'reembolso']) {
    assert.ok(pages.get('/termos/').includes(subject), subject);
  }
});

test('support links use a single address or the in-extension contact instructions', () => {
  const links = [...pages.values()].flatMap(html =>
    Array.from(html.matchAll(/href="mailto:([^"]*)"/g), match => match[1])
  );
  if (!links.length) {
    assert.ok(pages.get('/').includes('href="/termos/#apoio"'));
    for (const route of ['/privacidade/', '/termos/']) {
      assert.ok(pages.get(route).includes('«Contacte-nos» no painel da extensão'));
    }
    return;
  }
  const addresses = new Set(links.map(link => link.split('?')[0]));
  assert.equal(addresses.size, 1);
  assert.match([...addresses][0], /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.ok(links.some(link => link.endsWith('?subject=Eliminar%20conta%20Despacha')));
  assert.ok(links.some(link => link.includes('?subject=Livre%20resolu')));
});
