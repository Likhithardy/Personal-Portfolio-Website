fetch("http://localhost:5000/projects")
  .then(res => res.json())
  .then(data => {
    console.log(data);
  });