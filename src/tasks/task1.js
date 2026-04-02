export async function iterateWithAsyncAwait(array) {
  for (const value of array) {
    console.log(value);
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}