export default {
  name: "AdminDashboard",
  props: {
    dashboard: Object,
    companies: Array,
    students: Array,
    drives: Array,
    applications: Array,
    searchResults: Object,
    loading: Boolean,
  },
  emits: [
    "refresh",
    "search",
    "approve-company",
    "reject-company",
    "blacklist-company",
    "deactivate-student",
    "approve-drive",
    "reject-drive",
  ],
  data() {
    return {
      query: "",
    };
  },
  methods: {
    onSearch() {
      this.$emit("search", this.query);
    },
  },
  template: `
    <div>
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 class="h4 mb-1">Admin Dashboard</h2>
          <p class="muted mb-0">Manage companies, drives, students and applications.</p>
        </div>
        <button class="btn btn-outline-primary" :disabled="loading" @click="$emit('refresh')">Refresh</button>
      </div>

      <div class="row g-3 mb-3">
        <div class="col-md-4"><div class="stat-card p-3"><div class="muted small">Students</div><div class="h3 mb-0">{{ dashboard?.total_students ?? 0 }}</div></div></div>
        <div class="col-md-4"><div class="stat-card p-3"><div class="muted small">Companies</div><div class="h3 mb-0">{{ dashboard?.total_companies ?? 0 }}</div></div></div>
        <div class="col-md-4"><div class="stat-card p-3"><div class="muted small">Placement Drives</div><div class="h3 mb-0">{{ dashboard?.total_drives ?? 0 }}</div></div></div>
      </div>

      <div class="section-card p-3 mb-3">
        <h3 class="h6">Search Students / Companies</h3>
        <div class="input-group mb-3">
          <input class="form-control" v-model="query" placeholder="Search by name" />
          <button class="btn btn-primary" @click="onSearch">Search</button>
        </div>
        <div v-if="searchResults">
          <p class="mb-1"><strong>Students:</strong> {{ searchResults.students?.length || 0 }}</p>
          <p class="mb-0"><strong>Companies:</strong> {{ searchResults.companies?.length || 0 }}</p>
        </div>
      </div>

      <div class="section-card p-3 mb-3 table-responsive">
        <h3 class="h6">Company Approvals</h3>
        <table class="table align-middle table-sm">
          <thead><tr><th>Name</th><th>HR</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr v-for="company in companies" :key="company.company_id">
              <td>{{ company.company_name }}</td>
              <td>{{ company.hr_contact }}</td>
              <td><span class="badge badge-soft">{{ company.approval_status }}</span></td>
              <td class="d-flex gap-1 flex-wrap">
                <button class="btn btn-success btn-sm" @click="$emit('approve-company', company.company_id)">Approve</button>
                <button class="btn btn-warning btn-sm" @click="$emit('reject-company', company.company_id)">Reject</button>
                <button class="btn btn-danger btn-sm" @click="$emit('blacklist-company', company.company_id)">Blacklist</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="section-card p-3 mb-3 table-responsive">
        <h3 class="h6">Drive Approvals</h3>
        <table class="table align-middle table-sm">
          <thead><tr><th>Title</th><th>Company</th><th>Deadline</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr v-for="drive in drives" :key="drive.drive_id">
              <td>{{ drive.job_title }}</td>
              <td>{{ drive.company_name }}</td>
              <td>{{ drive.application_deadline }}</td>
              <td><span class="badge badge-soft">{{ drive.status }}</span></td>
              <td class="d-flex gap-1">
                <button class="btn btn-success btn-sm" @click="$emit('approve-drive', drive.drive_id)">Approve</button>
                <button class="btn btn-warning btn-sm" @click="$emit('reject-drive', drive.drive_id)">Reject</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="row g-3">
        <div class="col-lg-6">
          <div class="section-card p-3 table-responsive">
            <h3 class="h6">Students</h3>
            <table class="table table-sm align-middle">
              <thead><tr><th>Name</th><th>Branch</th><th>CGPA</th><th>Action</th></tr></thead>
              <tbody>
                <tr v-for="student in students" :key="student.student_id">
                  <td>{{ student.full_name }}</td><td>{{ student.branch }}</td><td>{{ student.cgpa }}</td>
                  <td><button class="btn btn-outline-danger btn-sm" @click="$emit('deactivate-student', student.user_id)">Deactivate</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="section-card p-3 table-responsive">
            <h3 class="h6">All Applications</h3>
            <table class="table table-sm align-middle">
              <thead><tr><th>Student</th><th>Drive</th><th>Status</th></tr></thead>
              <tbody>
                <tr v-for="application in applications" :key="application.application_id">
                  <td>{{ application.full_name }}</td>
                  <td>{{ application.job_title }}</td>
                  <td><span class="badge bg-light text-dark">{{ application.status }}</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `,
};
