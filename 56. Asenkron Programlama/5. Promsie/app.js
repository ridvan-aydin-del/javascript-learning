// Promise
let check = true;

const promise1 = new Promise((resolve, reject) => {
  if (check) {
    resolve("Başarılı");
  } else {
    reject("Başarısız");
  }
});
console.log(promise1);

function createPromise() {
  return new Promise((resolve, reject) => {
    if (check) {
      resolve("Sıkıntı Küçük");
    } else {
      reject("Sıkıntı Büyük");
    }
  });
}
// resolve dönüyorsa then ile yakalar
// reject dönüyorsa catch ile yakalar
// finally her zaman çalışır
createPromise()
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("Her zaman çalışır");
  });

function readStudents(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    try {
      xhr.addEventListener("readystatechange", () => {
        if (xhr.readyState === 4 && xhr.status === 400) {
          resolve(JSON.parse(xhr.responseText));
        }
      });
    } catch (error) {
      reject(error);
    }
    xhr.open("GET", url);
    xhr.send();
  });
}

readStudents("students.json")
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });

function getUsers(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", () => {
      try {
        if (xhr.readyState === 4 && xhr.status === 400) {
          resolve(JSON.parse(xhr.responseText));
        }
      } catch (error) {
        reject(error);
      }
    });
    xhr.open("GET", url);
    xhr.send();
  });
}
getUsers("https://jsonplaceholder.typicode.com/users")
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(() => {
    console.log("Her zaman çalışır");
  });

const p1 = Promise.resolve("Birinci promise başarılı");
const p2 = Promise.resolve("İkinci promise başarılı");
const p3 = new Promise((resolve, reject) => {
  resolve("Üçüncü promise başarılı");
});

Promise.all([p1, p2, p3])
  .then((res) => {
    console.log("Hepsi başarılı olunaca döner");
  })
  .catch((res) => {
    console.log("1 tane bile reject olan varsa bunu döner");
  });
