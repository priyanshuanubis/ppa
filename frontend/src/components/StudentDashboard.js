export default {
  name: "StudentDashboard",
  props: {
    dashboard: Object,
    applicationHistory: Array,
    searchedDrives: Array,
    loading: Boolean,
  },
  emits: ["refresh", "search-drives", "apply-drive", "upload-resume", "export-csv"],
  data() {
    return {
      query: "",
      uploadFile: null,
    };
  },
  computed: {
    visibleDrives() {
      if (this.query && this.searchedDrives !== null) {
        return this.searchedDrives;
      }
      return this.dashboard?.drives || [];
    },
  },
  methods: {
    setFile(event) {
      this.uploadFile = event.target.files[0];
    },
    uploadResume() {
      if (this.uploadFile) {
        this.$emit("upload-resume", this.uploadFile);
      }
    },
    runSearch() {
      this.$emit("search-drives", this.query);
    },
    statusForDrive(driveId) {
      const found = (this.dashboard?.applications || []).find((a) => a.drive_id === driveId);
      return found ? found.status : null;
    },
  },
  template: `
    <div>
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 class="h4 mb-1">Student Dashboard</h2>
          <p class="muted mb-0">Find eligible drives, apply, and track your history.</p>
        </div>
        <button class="btn btn-outline-primary" :disabled="loading" @click="$emit('refresh')">Refresh</button>
      </div>

      <div class="section-card p-3 mb-3">
        <h3 class="h6">Search Approved Drives</h3>
        <div class="input-group">
          <input class="form-control" placeholder="Search by job title" v-model="query" />
          <button class="btn btn-primary" @click="runSearch">Search</button>
        </div>
      </div>

      <div class="section-card p-3 table-responsive mb-3">
        <h3 class="h6">Available Drives</h3>
        <table class="table table-sm align-middle">
          <thead><tr><th>Title</th><th>Branch</th><th>CGPA</th><th>Year</th><th>Deadline</th><th>Action</th></tr></thead>
          <tbody>
            <tr v-for="drive in visibleDrives" :key="drive.drive_id">
              <td>{{ drive.job_title }}</td>
              <td>{{ drive.eligibility_branch }}</td>
              <td>{{ drive.eligibility_cgpa }}</td>
              <td>{{ drive.eligibility_year }}</td>
              <td>{{ drive.application_deadline }}</td>
              <td>
                <span v-if="statusForDrive(drive.drive_id)" class="badge bg-light text-dark">{{ statusForDrive(drive.drive_id) }}</span>
                <button v-else class="btn btn-sm btn-success" @click="$emit('apply-drive', drive.drive_id)">Apply</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="row g-3">
        <div class="col-lg-6">
          <div class="section-card p-3">
            <h3 class="h6">Upload Resume</h3>
            <input type="file" accept=".pdf,.doc,.docx" class="form-control mb-2" @change="setFile" />
            <button class="btn btn-outline-primary btn-sm" @click="uploadResume">Upload</button>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="section-card p-3">
            <h3 class="h6">Export History CSV</h3>
            <p class="small text-secondary">Triggers async batch export and returns task id.</p>
            <button class="btn btn-outline-success btn-sm" @click="$emit('export-csv')">Export CSV</button>
          </div>
        </div>
      </div>

      <div class="section-card p-3 table-responsive mt-3">
        <h3 class="h6">Application History</h3>
        <table class="table table-sm align-middle">
          <thead><tr><th>Drive</th><th>Status</th><th>Applied On</th></tr></thead>
          <tbody>
            <tr v-for="item in applicationHistory" :key="item.job_title + item.application_date">
              <td>{{ item.job_title }}</td>
              <td><span class="badge badge-soft">{{ item.status }}</span></td>
              <td>{{ item.application_date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
};
