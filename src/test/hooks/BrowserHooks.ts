import { Before, After, BeforeStep, AfterStep, Status, BeforeAll, AfterAll, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, firefox, webkit } from "@playwright/test";
import POManager from "../../../pageobjects/POManager";

// Cucumber's 5s default is too short for launching and driving some browsers on CI.
setDefaultTimeout(60_000);

const browsers = {
    chrome: { type: chromium, channel: "chrome" },
    edge: { type: chromium, channel: "msedge" },
    firefox: { type: firefox, channel: undefined },
    webkit: { type: webkit, channel: undefined }, // Safari engine
};

function launchBrowser() {
    const name = process.env.BROWSER || "chrome";
    if (!(name in browsers)) {
        throw new Error(`Unknown BROWSER "${name}". Use one of: ${Object.keys(browsers).join(", ")}`);
    }
    const { type, channel } = browsers[name as keyof typeof browsers];
    // Visible window locally; headless on CI (GitHub Actions sets CI=true).
    return type.launch({ channel, headless: !!process.env.CI });
}

Before(async function () {
    const browser = await launchBrowser();
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});


After(async function () {
    console.log("Closing browser...");
    try {
        const screenshot = await this.page.screenshot({ path: `Screenshots/after-scenario-${Date.now()}.png` });
        this.attach(screenshot, "image/png");
    } finally {
        await this.page.context().browser().close();
    }
});

BeforeStep(async function () {
    console.log("Before step...");
});

AfterStep(async function ({ result }) {
    console.log("After step...");
    if (result?.status === Status.FAILED) {
        console.log("Step failed!");
        const screenshot = await this.page.screenshot({ path: `Screenshots/step-failed-${Date.now()}.png` });
        this.attach(screenshot, "image/png");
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