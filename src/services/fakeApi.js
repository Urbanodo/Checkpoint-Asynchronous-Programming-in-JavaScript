export function fakeApiCall() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Données récupérées depuis l'API");
    }, 2000);
  });
}

export function fakeApiCallWithError() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = false;

      if (success) {
        resolve("Succès !");
      } else {
        reject("Erreur lors de l'appel API");
      }
    }, 2000);
  });
}

export function apiCall1() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Résultat API 1"), 2000);
  });
}

export function apiCall2() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Résultat API 2"), 3000);
  });
}