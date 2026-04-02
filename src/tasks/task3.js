import { fakeApiCallWithError } from "../services/fakeApi.js";

export async function awaitCallWithErrorHandling() {
  try {
    const data = await fakeApiCallWithError();
    console.log(data);
  } catch (error) {
    console.error("Erreur capturée :", error);
  }
}