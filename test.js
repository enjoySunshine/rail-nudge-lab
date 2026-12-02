const test = require('node:test');
const assert = require('node:assert');
const { lineOffset } = require('./');

test('a short rail keeps its name and point count', () => {
  const line = {
    type: 'Feature',
    properties: { name: 'a' },
    geometry: { type: 'LineString', coordinates: [[0, 0], [1, 0], [1, 1]] }
  };
  const zero = lineOffset(line, 0, { units: 'kilometers' });
  assert.deepEqual(zero.geometry.coordinates, [[0, 0], [1, 0], [1, 1]]);
  assert.equal(zero.properties.name, 'a');
  const moved = lineOffset(line, 1, { units: 'kilometers' });
  assert.equal(moved.geometry.coordinates.length, 3);
});
