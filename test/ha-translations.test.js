import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { load } from 'js-yaml';

const read = file => readFileSync(new URL('../custom_components/house_control/' + file, import.meta.url), 'utf8');

test('HA config flow and all action fields ship in English and Simplified Chinese', () => {
  const services = load(read('services.yaml'));
  const english = JSON.parse(read('strings.json'));
  assert.deepEqual(JSON.parse(read('translations/en.json')), english);
  assert.doesNotMatch(JSON.stringify(english), /\p{Script=Han}/u);
  for (const lang of ['en', 'zh-Hans']) {
    const labels = JSON.parse(read('translations/' + lang + '.json'));
    const text = value => assert.match(value, lang === 'en' ? /[a-z]/i : /\p{Script=Han}/u);
    assert.equal(labels.config.step.user.title, 'Arvol');
    text(labels.config.step.user.description);
    text(labels.config.abort.single_instance_allowed);
    assert.deepEqual(Object.keys(labels.services).sort(), Object.keys(services).sort());
    for (const [name, service] of Object.entries(services)) {
      const info = labels.services[name];
      assert.deepEqual(Object.keys(info.fields).sort(), Object.keys(service.fields).sort());
      for (const entry of [info, ...Object.values(info.fields)]) {
        text(entry.name);
        text(entry.description);
      }
    }
  }
});
