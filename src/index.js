import { iterateWithAsyncAwait } from "./tasks/task1.js";
import { awaitCall } from "./tasks/task2.js";
import { awaitCallWithErrorHandling } from "./tasks/task3.js";
import { concurrentRequests } from "./tasks/task4.js";

async function main() {
  console.log("---- Tâche 1 ----");
  await iterateWithAsyncAwait([1, 2, 3]);

  console.log("---- Tâche 2 ----");
  await awaitCall();

  console.log("---- Tâche 3 ----");
  await awaitCallWithErrorHandling();

  console.log("---- Tâche 4 ----");
  await concurrentRequests();
}

main();