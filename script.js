let students = [];

const BASEURL = "https://gist.githubusercontent.com/harsh3195/b441881e0020817b84e34d27ba448418/raw/c4fde6f42310987a54ae1bc3d9b8bfbafac15617/demo-json-data.json";

async function fetchData() {
  const res = await fetch(BASEURL);
  students = await res.json();
  renderTable(students);
}

fetchData();

const tbody = document.getElementById("tbody");

// Render main table
function renderTable(data) {
  const container = document.getElementById("tables");
  container.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Gender</th><th>Class</th><th>Marks</th><th>Passing</th><th>Email</th>
        </tr>
      </thead>
      <tbody id="tbody"></tbody>
    </table>
  `;

  const tbodyRef = container.querySelector("#tbody");
  data.forEach(student => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${student.id}</td>
      <td>
        <img src="${student.img_src}" alt="student" width="30" height="30" style="border-radius:50%; margin-right:8px;">
        ${student.first_name} ${student.last_name}
      </td>
      <td>${student.gender}</td>
      <td>${student.class}</td>
      <td>${student.marks}</td>
      <td>${student.passing ? "Passing" : "Failed"}</td>
      <td>${student.email}</td>
    `;
    tbodyRef.appendChild(tr);
  });
}

//  Search functionality
const searchInput = document.getElementById("search");
const searchBTN = document.getElementById("searchBTN");

function handleSearch() {
  const query = searchInput.value.toLowerCase();
  const filtered = students.filter(s =>
    s.first_name.toLowerCase().includes(query) ||
    s.last_name.toLowerCase().includes(query) ||
    s.email.toLowerCase().includes(query)
  );
  renderTable(filtered);
}

searchBTN.addEventListener("click", handleSearch);
searchInput.addEventListener("input", handleSearch);

//  Sort A → Z
document.getElementById("sortaz").addEventListener("click", () => {
  const sorted = [...students].sort((a, b) =>
    (a.first_name + " " + a.last_name).localeCompare(b.first_name + " " + b.last_name)
  );
  renderTable(sorted);
});

// Sort Z → A
document.getElementById("sortza").addEventListener("click", () => {
  const sorted = [...students].sort((a, b) =>
    (b.first_name + " " + b.last_name).localeCompare(a.first_name + " " + a.last_name)
  );
  renderTable(sorted);
});

// Sort by Marks
document.getElementById("sortmarks").addEventListener("click", () => {
  const sorted = [...students].sort((a, b) => a.marks - b.marks);
  renderTable(sorted);
});

// Show Passing students
document.getElementById("sortpass").addEventListener("click", () => {
  const passing = students.filter(s => s.passing);
  renderTable(passing);
});

//  Sort by Class
document.getElementById("sortclass").addEventListener("click", () => {
  const sorted = [...students].sort((a, b) => a.class - b.class);
  renderTable(sorted);
});

//  Sort by Gender (separate tables)
document.getElementById("sortgender").addEventListener("click", () => {
  const males = students.filter(s => s.gender === "Male");
  const females = students.filter(s => s.gender === "Female");

  const container = document.getElementById("tables");
  container.innerHTML = "";

  createGenderTable("Female Students", females, container);
  createGenderTable("Male Students", males, container);
});

function createGenderTable(title, data, parent) {
  const section = document.createElement("section");
  section.innerHTML = `
    <h2 style="text-align:center; margin:10px 0;">${title}</h2>
    <table>
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Gender</th><th>Class</th><th>Marks</th><th>Passing</th><th>Email</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  `;
  parent.appendChild(section);

  const tbody = section.querySelector("tbody");
  data.forEach(student => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${student.id}</td>
      <td>
        <img src="${student.img_src}" alt="student" width="30" height="30" style="border-radius:50%; margin-right:8px;">
        ${student.first_name} ${student.last_name}
      </td>
      <td>${student.gender}</td>
      <td>${student.class}</td>
      <td>${student.marks}</td>
      <td>${student.passing ? "Passing" : "Failed"}</td>
      <td>${student.email}</td>
    `;
    tbody.appendChild(tr);
  });
}
