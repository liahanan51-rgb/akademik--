export function displayMahasiswaTable(mahasiswaList) {
  const tbody = document.getElementById("mahasiswaTableBody");
  
  if (!tbody) {
    console.error("Element mahasiswaTableBody not found!");
    return;
  }
  
  tbody.innerHTML = "";

  if (mahasiswaList.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center">Belum ada data mahasiswa. Klik tombol "Tambah Data Mahasiswa" untuk menambahkan data.</td>
      </tr>
    `;
    return;
  }

  mahasiswaList.forEach((mhs, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${mhs.nim}</td>
      <td>${mhs.nama}</td>
      <td>${mhs.mataKuliah}</td>
      <td>${mhs.nilai}</td>
      <td><span class="badge grade-${mhs.grade}">${mhs.grade}</span></td>
      <td>
        <button class="btn-edit" data-id="${mhs.id}">Edit</button>
        <button class="btn-delete" data-id="${mhs.id}">Hapus</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

export function showForm(mode = "add", data = null) {
  const formSection = document.getElementById("formSection");
  const formTitle = document.getElementById("formTitle");
  const submitBtn = document.getElementById("submitBtn");
  
  if (!formSection) {
    console.error("Element formSection not found!");
    return;
  }
  
  formSection.style.display = "block";
  
  if (mode === "add") {
    formTitle.textContent = "Tambah Data Mahasiswa";
    submitBtn.textContent = "Simpan";
    clearForm();
  } else {
    formTitle.textContent = "Edit Data Mahasiswa";
    submitBtn.textContent = "Update";
    fillForm(data);
  }
  
  formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function hideForm() {
  const formSection = document.getElementById("formSection");
  if (formSection) {
    formSection.style.display = "none";
  }
  clearForm();
}

function fillForm(data) {
  document.getElementById("mahasiswaId").value = data.id;
  document.getElementById("nim").value = data.nim;
  document.getElementById("nama").value = data.nama;
  document.getElementById("mataKuliah").value = data.mataKuliah;
  document.getElementById("nilai").value = data.nilai;
}

function clearForm() {
  const form = document.getElementById("mahasiswaForm");
  if (form) {
    form.reset();
  }
  const idField = document.getElementById("mahasiswaId");
  if (idField) {
    idField.value = "";
  }
}

export function showLoading(show = true) {
  const loading = document.getElementById("loading");
  if (loading) {
    loading.style.display = show ? "flex" : "none";
  }
}

export function showMessage(message, type = "success") {
  const messageDiv = document.getElementById("message");
  if (!messageDiv) {
    console.error("Element message not found!");
    return;
  }
  
  messageDiv.textContent = message;
  messageDiv.className = `message ${type}`;
  messageDiv.style.display = "block";
  
  setTimeout(() => {
    messageDiv.style.display = "none";
  }, 3000);
}