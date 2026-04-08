export default {
  name: "CompanyDashboard",
  props: {
    dashboard: Object,
    applicationsByDrive: Object,
    loading: Boolean,
  },
  emits: ["refresh", "create-drive", "load-drive-applications", "update-application-status"],
  data() {
    return {
      driveForm: {
        job_title: "",
        job_description: "",
        eligibility_branch: "",
        eligibility_cgpa: "",
        eligibility_year: "",
        application_deadline: "",
      },
    };
  },
  methods: {
    submitDrive() {
      this.$emit("create-drive", {
        ...this.driveForm,
        eligibility_cgpa: Number(this.driveForm.eligibility_cgpa),
        eligibility_year: Number(this.driveForm.eligibility_year),
      });
    },
  },
  template: `
    <div>
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 class="h4 mb-1">Company Dashboard</h2>
          <p class="muted mb-0">Create drives, review applicants, and update statuses.</p>
        </div>
        <button class="btn btn-outline-primary" :disabled="loading" @click="$emit('refresh')">Refresh</button>
      </div>

      <div class="section-card p-3 mb-3" v-if="dashboard?.company">
        <h3 class="h6">Company Profile</h3>
        <div class="row g-2 small">
          <div class="col-md-4"><strong>Name:</strong> {{ dashboard.company.company_name }}</div>
          <div class="col-md-4"><strong>HR:</strong> {{ dashboard.company.hr_contact }}</div>
          <div class="col-md-4"><strong>Approval:</strong> <span class="badge badge-soft">{{ dashboard.company.approval_status }}</span></div>
        </div>
      </div>

      <form class="section-card p-3 mb-3" @submit.prevent="submitDrive">
        <h3 class="h6">Create Placement Drive</h3>
        <div class="row g-3">
          <div class="col-md-6"><label class="form-label">Job Title</label><input class="form-control" required v-model="driveForm.job_title" /></div>
          <div class="col-md-6"><label class="form-label">Application Deadline</label><input type="date" class="form-control" required v-model="driveForm.application_deadline" /></div>
          <div class="col-12"><label class="form-label">Job Description</label><textarea class="form-control" required rows="2" v-model="driveForm.job_description"></textarea></div>
          <div class="col-md-4"><label class="form-label">Eligible Branch</label><input class="form-control" required v-model="driveForm.eligibility_branch" /></div>
          <div class="col-md-4"><label class="form-label">Min CGPA</label><input type="number" min="0" max="10" step="0.01" class="form-control" required v-model="driveForm.eligibility_cgpa" /></div>
          <div class="col-md-4"><label class="form-label">Passout Year</label><input type="number" min="2020" max="2100" class="form-control" required v-model="driveForm.eligibility_year" /></div>
        </div>
        <button class="btn btn-primary mt-3" :disabled="loading">Create Drive</button>
      </form>

      <div class="section-card p-3 table-responsive">
        <h3 class="h6">Your Drives</h3>
        <table class="table align-middle table-sm">
          <thead><tr><th>Title</th><th>Applicants</th><th>Manage</th></tr></thead>
          <tbody>
            <tr v-for="drive in dashboard?.drives || []" :key="drive.drive_id">
              <td>{{ drive.job_title }}</td>
              <td>{{ drive.applicants }}</td>
              <td><button class="btn btn-outline-primary btn-sm" @click="$emit('load-drive-applications', drive.drive_id)">View Applications</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="section-card p-3 table-responsive mt-3" v-for="(applications, driveId) in applicationsByDrive" :key="driveId">
        <h3 class="h6">Applications for Drive #{{ driveId }}</h3>
        <table class="table table-sm align-middle">
          <thead><tr><th>Student</th><th>Current Status</th><th>Update</th></tr></thead>
          <tbody>
            <tr v-for="item in applications" :key="item.application_id">
              <td>{{ item.full_name }}</td>
              <td><span class="badge bg-light text-dark">{{ item.status }}</span></td>
              <td>
                <div class="btn-group btn-group-sm">
                  <button class="btn btn-outline-secondary" @click="$emit('update-application-status', item.application_id, 'shortlisted')">Shortlist</button>
                  <button class="btn btn-outline-success" @click="$emit('update-application-status', item.application_id, 'selected')">Select</button>
                  <button class="btn btn-outline-danger" @click="$emit('update-application-status', item.application_id, 'rejected')">Reject</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
};
