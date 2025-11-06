import { 
  addMahasiswa, 
  getAllMahasiswa, 
  updateMahasiswa, 
  deleteMahasiswa 
} from './grade-model.js';

import { 
  displayMahasiswaTable, 
  showForm, 
  hideForm, 
  showLoading, 
  showMessage 
} from './grade-view.js';

let currentMahasiswaList = [];

export async function initApp() {
  console.log("Initializing app...");
  await loadMahasiswaData();
  setupEventListeners();
}

async function loadMahasiswaData() {
  showLoading(true);
  const result = await getAllMahasiswa();
  showLoading(false);
  
  if (result.success) {
    currentMahasiswaList = result.data;
    displayMahasiswaTable(currentMahasiswaList);
  } else {
    showMessage("Error loading data: " + result.error, "error");
  }
}

function setupEventListeners() {
  console.log("Setting up event listeners...");
  
  const btnTambah = document.getElementById("btnTambah");
  if (btnTambah) {
    btnTambah.addEventListener("click", () => {
      console.log("Tambah button clicked");
      showForm("add");
    });
  }

  const btnCancel = document.getElementById("btnCancel");
  if (btnCancel) {
    btnCancel.addEventListener("click", () => {
      console.log("Cancel button clicked");
      hideForm();
    });
  }

  const mahasiswaForm = document.getElementById("mahasiswaForm");
  if (mahasiswaForm) {
    mahasiswaForm.addEventListener("submit", handleSubmit);
  }
  
  const tableBody = document.getElementById("mahasiswaTableBody");
  if (tableBody) {
    tableBody.addEventListener("click", async (e) => {
      const target = e.target;
      
      if (target.classList.contains("btn-edit")) {
        const id = target.getAttribute("data-id");
        console.log("Edit button clicked for ID:", id);
        const mahasiswa = currentMahasiswaList.find(m => m.id === id);
        if (mahasiswa) {
          showForm("edit", mahasiswa);
        }
      }
      
      if (target.classList.contains("btn-delete")) {
        const id = target.getAttribute("data-id");
        console.log("Delete button clicked for ID:", id);
        if (confirm("Apakah Anda yakin ingin menghapus data ini?")) {
          showLoading(true);
          const result = await deleteMahasiswa(id);
          showLoading(false);
          
          if (result.success) {
            showMessage("Data berhasil dihapus!");
            await loadMahasiswaData();
          } else {
            showMessage("Error: " + result.error, "error");
          }
        }
      }
    });
  }
}

async function handleSubmit(e) {
  e.preventDefault();
  console.log("Form submitted");
  
  const mahasiswaId = document.getElementById("mahasiswaId").value;
  const formData = {
    nim: document.getElementById("nim").value,
    nama: document.getElementById("nama").value,
    mataKuliah: document.getElementById("mataKuliah").value,
    nilai: document.getElementById("nilai").value
  };

  console.log("Form data:", formData);
  showLoading(true);
  
  let result;
  if (mahasiswaId) {
    console.log("Updating data with ID:", mahasiswaId);
    result = await updateMahasiswa(mahasiswaId, formData);
    if (result.success) {
      showMessage("Data berhasil diupdate!");
    }
  } else {
    console.log("Adding new data");
    result = await addMahasiswa(formData);
    if (result.success) {
      showMessage("Data berhasil ditambahkan!");
    }
  }
  
  showLoading(false);
  
  if (result.success) {
    hideForm();
    await loadMahasiswaData();
  } else {
    showMessage("Error: " + result.error, "error");
  }
}