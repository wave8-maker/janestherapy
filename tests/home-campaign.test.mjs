import { test } from "node:test";
import assert from "node:assert/strict";
import { getHomeCampaign } from "../app/lib/home-campaign.ts";

test("new year campaign is visible for January 2027", () => {
  assert.equal(getHomeCampaign(new Date("2027-01-01T08:00:00Z")).year, "2027");
  assert.equal(getHomeCampaign(new Date("2027-02-01T07:59:59Z")).active, true);
});
test("campaign expires at Pacific midnight and does not recur in 2028", () => {
  for (const date of ["2026-12-30T08:00:00Z", "2027-02-01T08:00:00Z", "2028-01-01T08:00:00Z"]) {
    const campaign = getHomeCampaign(new Date(date));
    assert.equal(campaign.active, false);
    assert.equal(campaign.year, null);
    assert.doesNotMatch(campaign.banner + campaign.headline + campaign.description, /2027|new year|Begin the year/i);
  }
});
