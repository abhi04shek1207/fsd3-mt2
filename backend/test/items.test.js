import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import app from "../app.js";
test("Report lifecycle and dashboard counts", async (t) => {
  await mongoose.connect("mongodb://127.0.0.1:27017", {
    dbName: "CampusLoopTest_" + new mongoose.Types.ObjectId(),
    serverSelectionTimeoutMS: 3000,
  });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(async () => {
    server.close();
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });
  async function api(path, status = 200, method = "GET", body) {
    const res = await fetch(
      "http://127.0.0.1:" + server.address().port + "/api/" + path,
      {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
    );
    assert.equal(res.status, status);
    if (status !== 204) return res.json();
  }
  const item = {
    itemName: "USB-C cable",
    description: "White",
    reportDate: "2026-12-01",
    reportType: "Found",
    category: "Electronics",
    location: "Library",
    studentName: "Test Student",
    rollNumber: "123",
    contactEmail: "test@example.org",
    status: "Returned",
  };
  for (const bad of [
    { category: "unknown" },
    { contactEmail: "no" },
    { reportDate: "2026-02-30" },
    { description: " " },
    { reportType: "Missing" },
  ])
    await api("items", 400, "POST", { ...item, ...bad });
  const saved = await api("items", 201, "POST", item);
  assert.equal(saved.status, "Open");
  const path = "items/" + saved._id;
  assert.equal((await api(path)).contactEmail, item.contactEmail);
  assert.equal(
    (await api("items?search=usb-c&category=Electronics&reportType=Found"))
      .length,
    1,
  );
  assert.equal((await api("items?reportType=Lost")).length, 0);
  await api(path, 400, "PUT", { status: "Closed" });
  await api(path, 200, "PUT", { status: "Claimed", location: "Desk" });
  assert.equal((await api(path)).location, "Desk");
  await api(path, 200, "PUT", { status: "Returned" });
  assert.deepEqual(await api("dashboard"), {
    totalReports: 1,
    foundItems: 1,
    lostItems: 0,
    openReports: 0,
    returnedItems: 1,
  });
  await api(path, 204, "DELETE");
  await api(path, 404);
  assert.equal((await api("dashboard")).totalReports, 0);
});
