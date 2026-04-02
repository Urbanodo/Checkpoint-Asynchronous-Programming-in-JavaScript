import { apiCall1, apiCall2 } from "../services/fakeApi.js";

export async function concurrentRequests() {
  try {
    const results = await Promise.all([apiCall1(), apiCall2()]);
    console.log("Résultats combinés :", results);
  } catch (error) {
    console.error("Erreur :", error);
  }
}