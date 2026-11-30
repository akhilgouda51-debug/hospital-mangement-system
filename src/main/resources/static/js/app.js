document.addEventListener('DOMContentLoaded', () => {
  const API = '/api/v1/patients';

  const $ = id => document.getElementById(id);
  const patientForm = $('patientForm');
  const tableBody = $('patientTableBody');
  const countBadge = $('countBadge');

  // ==========================================
  // REAL-WORLD BUSINESS RULE: NO PAST DATES
  // ==========================================
  const today = new Date().toISOString().split('T')[0];
  $('admissionDate').setAttribute('min', today);

  function showAlert(message, type = 'success') {
    $('alertBox').innerHTML = `
      <div class="alert alert-${type} alert-dismissible fade show shadow-sm" role="alert">
        <i class="fa-solid fa-circle-info me-2"></i> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetForm() {
    patientForm.reset();
    $('patientId').value = '';
    $('formTitle').textContent = 'Add New Patient';
    $('saveBtn').textContent = 'Save Patient';
    $('admissionDate').setAttribute('min', today);
  }

  function renderRows(list) {
    tableBody.innerHTML = '';
    countBadge.textContent = `${list.length} record(s)`;
    
    if (list.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">No patient records found.</td></tr>';
      return;
    }
    
    list.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="ps-4 text-muted">#${p.patientId}</td>
        <td><strong>${p.patientName}</strong></td>
        <td>${p.age} / ${p.gender}</td>
        <td>${p.admissionDate}</td>
        <td><span class="badge bg-warning text-dark">${p.ailment}</span></td>
        <td><span class="badge bg-info text-dark">${p.assignedDoctor}</span></td>
        <td class="text-center pe-4">
          <button class="btn btn-sm btn-outline-primary me-1" onclick='editPatient(${JSON.stringify(p)})' title="Edit">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button class="btn btn-sm btn-outline-danger" onclick="deletePatient(${p.patientId})" title="Delete">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>`;
      tableBody.appendChild(tr);
    });
  }

  async function loadAll() {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error('Failed to load records');
      const data = await res.json();
      renderRows(data);
    } catch (e) { 
      showAlert(e.message, 'danger');
    }
  }

  // CREATE & UPDATE (CRUD) WITH DOUBLE-CLICK PROTECTION
  patientForm.addEventListener('submit', async e => {
    e.preventDefault();
    
    const id = $('patientId').value;
    const dateSelected = $('admissionDate').value;
    const saveBtn = $('saveBtn');

    if (dateSelected < today) {
      return showAlert('Admission/Appointment date cannot be in the past.', 'warning');
    }
    
    const payload = {
      patientName: $('patientName').value.trim(),
      age: $('age').value,
      gender: $('gender').value,
      admissionDate: dateSelected, 
      ailment: $('ailment').value.trim(),
      assignedDoctor: $('assignedDoctor').value.trim()
    };

    const url = id ? `${API}/${id}` : API;
    const method = id ? 'PUT' : 'POST';
    
    try {
      // 1. DISABLE BUTTON SO THEY CAN'T DOUBLE CLICK
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Saving...';

      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const msg = errorData.errors ? Object.values(errorData.errors).join(', ') : (errorData.message || 'Validation failed.');
        throw new Error(msg);
      }
      
      showAlert(id ? 'Record updated successfully!' : 'Patient scheduled successfully!', 'success');
      resetForm();
      loadAll();
      
    } catch (error) { 
      showAlert(error.message, 'danger'); 
    } finally {
      // 2. RE-ENABLE BUTTON WHEN FINISHED (Success or Error)
      saveBtn.disabled = false;
      saveBtn.textContent = id ? 'Update Record' : 'Save Patient';
    }
  });

  // READ (Edit Form)
  window.editPatient = function(p) {
    $('patientId').value = p.patientId;
    $('patientName').value = p.patientName;
    $('age').value = p.age;
    $('gender').value = p.gender;
    $('admissionDate').value = p.admissionDate;
    $('admissionDate').removeAttribute('min'); // Allow editing past dates
    $('ailment').value = p.ailment;
    $('assignedDoctor').value = p.assignedDoctor;
    $('formTitle').textContent = 'Edit Record #' + p.patientId;
    $('saveBtn').textContent = 'Update Record';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // DELETE (CRUD)
  window.deletePatient = async function(id) {
    if (!confirm('Are you sure you want to permanently delete this patient record?')) return;
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      showAlert('Patient record deleted successfully.', 'info');
      loadAll();
    } catch (e) { 
      showAlert(e.message, 'danger'); 
    }
  }

  // FILTERS & REPORTS
  $('btnAll').addEventListener('click', loadAll);
  
  $('btnAilment').addEventListener('click', async () => {
    const val = $('repAilment').value.trim();
    if(!val) return showAlert('Enter an ailment keyword.', 'warning');
    try {
      const res = await fetch(`${API}/reports/ailment?ailment=${encodeURIComponent(val)}`);
      renderRows(await res.json());
    } catch(e) { showAlert('Error filtering by ailment', 'danger'); }
  });

  $('btnDoctor').addEventListener('click', async () => {
    const val = $('repDoctor').value.trim();
    if(!val) return showAlert('Enter a doctor name.', 'warning');
    try {
      const res = await fetch(`${API}/reports/doctor?doctor=${encodeURIComponent(val)}`);
      renderRows(await res.json());
    } catch(e) { showAlert('Error filtering by doctor', 'danger'); }
  });

  $('btnAdmissions').addEventListener('click', async () => {
    const start = $('repStart').value;
    const end = $('repEnd').value;
    if(!start || !end) return showAlert('Select both start and end dates.', 'warning');
    try {
      const res = await fetch(`${API}/reports/admissions?start=${start}&end=${end}`);
      renderRows(await res.json());
    } catch(e) { showAlert('Error filtering by dates', 'danger'); }
  });

  $('resetBtn').addEventListener('click', resetForm);

  // Initial load on page refresh
  loadAll();
});