import { Before, After, BeforeStep, AfterStep, Status, BeforeAll, AfterAll } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import POManager from "../../../pageobjects/POManager";

Before(async function () {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});


After(async function () {
    console.log("Closing browser...");
    await this.page.screenshot({ path: `Screenshots/after-scenario-${Date.now()}.png`});
    await this.page.context().browser().close();
});

BeforeStep(async function () {
    console.log("Before step...");
});

AfterStep(async function ({ result }) {
    console.log("After step...");
    if (result?.status === Status.FAILED) {
        console.log("Step failed!");
        await this.page.screenshot({ path: `Screenshots/step-failed-${Date.now()}.png` });
    }
});

// Before({ tags: "@foo" }, async function () {
//     console.log("Before hook for @foo...");
//     const browser = await chromium.launch({ headless: false });
//     const context = await browser.newContext();
//     this.page = await context.newPage();
//     this.poManager = new POManager(this.page);
// });

// Before({ tags: "@bar" }, async function () {
//     console.log("Before hook for @bar...");
//     const browser = await chromium.launch({ headless: false });
//     const context = await browser.newContext();
//     this.page = await context.newPage();
//     this.poManager = new POManager(this.page);
// });

// Before({ tags: "@foo or @bar" }, async function () {
//     console.log("Before hook for @foo or @bar...");
//     const browser = await chromium.launch({ headless: false });
//     const context = await browser.newContext();
//     this.page = await context.newPage();
//     this.poManager = new POManager(this.page);
// });

// Before({ tags: "@foo and @bar" }, async function () {
//     console.log("Before hook for @foo and @bar...");
//     const browser = await chromium.launch({ headless: false });
//     const context = await browser.newContext();
//     this.page = await context.newPage();
//     this.poManager = new POManager(this.page);
// });

// BeforeAll(async function () {
//     console.log("Before all hooks");
// });

// AfterAll(async function () {
//     console.log("After all hooks");
// });     