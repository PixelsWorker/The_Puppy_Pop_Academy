import test from "node:test";
import assert from "node:assert/strict";
import { getNavMatch, normalizeRoutePath } from "./nav-active";

test("normalizeRoutePath strips trailing slashes and query strings while keeping root", () => {
  assert.equal(normalizeRoutePath("/"), "/");
  assert.equal(normalizeRoutePath("/how-it-works/"), "/how-it-works");
  assert.equal(normalizeRoutePath("/training/recall/?ref=1"), "/training/recall");
  assert.equal(normalizeRoutePath(""), "/");
});

test("getNavMatch detects exact matches across trailing-slash variations", () => {
  assert.deepEqual(getNavMatch("/how-it-works/", "/how-it-works"), {
    isActive: true,
    isExact: true,
  });
  assert.deepEqual(getNavMatch("/faqs", "/faqs/"), {
    isActive: true,
    isExact: true,
  });
});

test("getNavMatch marks nested child routes active without marking them exact", () => {
  assert.deepEqual(getNavMatch("/training/recall/", "/training"), {
    isActive: true,
    isExact: false,
  });
  assert.deepEqual(getNavMatch("/features/lux-ai-coach/", "/features"), {
    isActive: true,
    isExact: false,
  });
});

test("getNavMatch does not match partial prefixes without segment boundary", () => {
  assert.deepEqual(getNavMatch("/training-tips/", "/training"), {
    isActive: false,
    isExact: false,
  });
  assert.deepEqual(getNavMatch("/about/", "/"), {
    isActive: false,
    isExact: false,
  });
});
