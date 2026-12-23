// Load education and skills from student.json
function fillList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

fetch("student.json")
  .then(response => response.json())
  .then(data => {
    fillList("education-list", data.education);
    fillList("skills-list", data.skills);
  })
  .catch(() => console.log("Open with a local server or GitHub Pages to load student.json"));
