import { test, expect } from "@playwright/test";
import ExcelJs from "exceljs";
import type { CellValue, Worksheet } from "exceljs";

async function WriteExcelTest(searchText: CellValue, replacedText: CellValue, changeText: { rowChange: number; colChange: number }, filePath: string) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(
        filePath
    );
    const worksheet = workbook.getWorksheet("Sheet1");
    if (!worksheet) {
        throw new Error('Worksheet "Sheet1" was not found');
    }
    const output = await readExcelTest(worksheet, searchText);
    if (output.row === -1 || output.col === -1) {
        throw new Error(`Value "${searchText}" was not found in the worksheet`);
    }
    const text = worksheet.getCell(output.row + changeText.rowChange, output.col + changeText.colChange);
    text.value = replacedText;
    await workbook.xlsx.writeFile(
        filePath
    );
}

async function readExcelTest(worksheet: Worksheet, searchText: CellValue) {
    let output = { row: -1, col: -1 }
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            // console.log(cell.value);
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.col = colNumber;
                // console.log(`Found ${searchText} at Row ${rowNumber}, Column ${colNumber}`);
            }
        });
    });
    return output;
}

// WriteExcelTest("Mango", 350, { rowChange: 0, colChange: 2 }, "/Users/vinit/Desktop/Work/Automation/Playwright/PlayWrightWithTypeScript/download.xlsx");

test("Write and read Excel test", async ({ page }, testInfo) => {
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
    const mangoRow = page.getByRole("row").filter({
        has: page.getByRole("cell", { name: "Mango", exact: true }),
    });
    const price = mangoRow.locator('[data-column-id="4"]');
    await expect(price).not.toHaveText("350");
    const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("button", { name: "Download" }).click(),
    ]);
    const filePath = testInfo.outputPath("download.xlsx");
    await download.saveAs(filePath);
    await WriteExcelTest("Mango", 350, { rowChange: 0, colChange: 2 }, filePath);
    await page.locator('input[type="file"]').setInputFiles(filePath);
    await expect(price).toHaveText("350", { timeout: 10000 });
});