import { test as base } from "@playwright/test";

export const customtest = base.extend<{
  testDataForOrder: {
    username: string;
    password: string;
    productName: string;
  };
}>({
  testDataForOrder: {
    username: "vinittyagi09@hotmail.com",
    password: "passpasswordword",
    productName: "ZARA COAT 3",
  },
});