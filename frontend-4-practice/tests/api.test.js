import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import apiMiddleware from "../server/server.js";
test("Учебный API возвращает дату, разные слоты и ошибки", async () => {
  let handler;
  apiMiddleware().configureServer({
    middlewares: {
      use(fn) {
        handler = fn;
      },
    },
  });
  const server = http.createServer((req, res) =>
    handler(req, res, () => {
      res.statusCode = 404;
      res.end();
    }),
  );
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const base = "http://127.0.0.1:" + server.address().port;
    const today = await (await fetch(base + "/api/booking/today")).json();
    assert.deepEqual(today, { day: 12, month: 11, year: 2026 });
    const even = await (
      await fetch(base + "/api/slots?day=12&month=11&year=2026")
    ).json();
    const odd = await (
      await fetch(base + "/api/slots?day=13&month=11&year=2026")
    ).json();
    assert.notDeepEqual(even.slots, odd.slots);
    assert.equal(even.date.day, 12);
    assert.equal(odd.date.day, 13);
    assert.equal((await fetch(base + "/api/slots")).status, 400);
    assert.equal((await fetch(base + "/api/missing")).status, 404);
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});
