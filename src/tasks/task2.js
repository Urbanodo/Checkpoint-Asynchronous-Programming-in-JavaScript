import { fakeApiCall } from "../services/fakeApi.js";

export async function awaitCall() {
  const data = await fakeApiCall();
  console.log(data);
}