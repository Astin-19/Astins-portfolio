const assert = require("node:assert/strict");

function add(a, b) {
  return a + b;
}

function testAdd() {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-1, 1), 0);
  assert.equal(add(0, 0), 0);
  console.log("testAdd: passed");
}

testAdd();
