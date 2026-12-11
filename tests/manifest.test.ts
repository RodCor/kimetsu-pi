import { describe, it, expect } from "vitest";
import lock from "../package-lock.json" with { type: "json" };
import pkg from "../package.json" with { type: "json" };

describe("pi package manifest", () => {
  it("declares the pi-package keyword", () => {
    expect(pkg.keywords).toContain("pi-package");
  });
  it("declares extensions and skills paths", () => {
    expect(pkg.pi.extensions).toEqual(["./extensions"]);
    expect(pkg.pi.skills).toEqual(["./skills"]);
  });
  it("tracks the current Pi runtime contract", () => {
    expect(pkg.engines.node).toBe(">=22.19.0");
    expect(pkg.peerDependencies["@earendil-works/pi-coding-agent"]).toBe("*");
  });
  it("tests against a locked Pi host with the security update", () => {
    const pinned = pkg.devDependencies["@earendil-works/pi-coding-agent"];
    expect(lock.packages["node_modules/@earendil-works/pi-coding-agent"].version).toBe(pinned);
    const [major, minor] = pinned.split(".").map(Number);
    expect(major > 1 || (major === 1 && minor >= 10)).toBe(true);
  });
  it("publishes the peer-network release", () => {
    expect(pkg.version).toBe("0.2.0");
  });
});
