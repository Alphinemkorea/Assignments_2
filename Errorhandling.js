let promise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Task Complete!");
  }, 2000);
});

promise.then((message) => {
  console.log(message);
});