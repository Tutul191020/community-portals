import "./no-network";
import { afterEach, describe, expect, spyOn, test } from "bun:test";
import { join } from "node:path";
import { runDetail } from "../src/commands/detail";

// runDetail takes its fetcher as a parameter, so these tests exercise the real
// command without touching the network.

let restore: (() => void)[] = [];

function silenceOutput() {
  const out = spyOn(process.stdout, "write").mockImplementation(() => true);
  const err = spyOn(process.stderr, "write").mockImplementation(() => true);
  restore.push(() => out.mockRestore(), () => err.mockRestore());
  return { out, err };
}

afterEach(() => {
  for (const fn of restore) fn();
  restore = [];
});

describe("runDetail", () => {
  test("reports NOT_FOUND when a 200 page contains no posting", async () => {
    const { out, err } = silenceOutput();
    const code = await runDetail({ input: "9", format: "json" }, async () => "<html><body><h1>404</h1></body></html>");

    expect(code).toBe(1);
    expect(out).not.toHaveBeenCalled();
    expect(JSON.parse(String(err.mock.calls[0][0])).code).toBe("NOT_FOUND");
  });

  test("reports NOT_FOUND when the page prints a field label where the title belongs", async () => {
    const { out } = silenceOutput();
    const page = `<h2>Position :</h2><h2>No. of Vacancies:</h2>`;
    const code = await runDetail({ input: "1", format: "json" }, async () => page);

    expect(code).toBe(1);
    expect(out).not.toHaveBeenCalled();
  });

  test("returns 0 and renders a real posting", async () => {
    const { out } = silenceOutput();
    const html = await Bun.file(join(import.meta.dir, "fixtures", "detail.html")).text();
    const code = await runDetail({ input: "294233", format: "json" }, async () => html);

    expect(code).toBe(0);
    const rendered = JSON.parse(String(out.mock.calls[0][0]));
    expect(rendered.title).toBe("Technician QC/Quality Controller (QC)");
    expect(rendered.isActive).toBe(true);
  });
});