const { test } = require("node:test");
const assert = require("node:assert/strict");
const base = process.env.DOCUCODE_TEST_URL || "http://localhost:5001/api";
test("health, sample library, validation and trusted sample execution", async () => {
  const health = await (await fetch(base + "/health")).json();
  assert.equal(health.data.database, true);
  const samples = await (await fetch(base + "/samples")).json();
  assert.equal(samples.data.length, 5);
  const invalid = await fetch(base + "/documentation/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  });
  assert.equal(invalid.status, 400);
  const forbidden = await fetch(base + "/tests/run", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sampleId: "unknown" }),
  });
  assert.equal(forbidden.status, 404);
  for (const sample of samples.data) {
    const response = await fetch(base + "/tests/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sampleId: sample.id }),
    });
    const result = await response.json();
    assert.equal(response.status, 200);
    assert.ok(
      ["Passed", "Not Executed"].includes(result.data.executionStatus),
      `${sample.name}: ${result.data.executionStatus} ${result.data.notes}`,
    );
    console.log(
      `${sample.name}: ${result.data.executionStatus}; actual=${result.data.actual || result.data.notes}`,
    );
  }
});
