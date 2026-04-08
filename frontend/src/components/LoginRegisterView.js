export default {
  name: "LoginRegisterView",
  props: {
    loading: Boolean,
  },
  emits: ["login", "register-student", "register-company"],
  data() {
    return {
      mode: "login",
      loginForm: {
        username: "",
        password: "",
      },
      studentForm: {
        username: "",
        password: "",
        full_name: "",
        branch: "",
        cgpa: "",
        graduation_year: "",
      },
      companyForm: {
        username: "",
        password: "",
        company_name: "",
        hr_contact: "",
        website: "",
      },
    };
  },
  methods: {
    submitLogin() {
      this.$emit("login", { ...this.loginForm });
    },
    submitStudent() {
      this.$emit("register-student", {
        ...this.studentForm,
        cgpa: Number(this.studentForm.cgpa),
        graduation_year: Number(this.studentForm.graduation_year),
      });
    },
    submitCompany() {
      this.$emit("register-company", { ...this.companyForm });
    },
  },
  template: `
    <div class="row justify-content-center">
      <div class="col-12 col-lg-10">
        <div class="ppa-shell p-3 p-md-4">
          <div class="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between mb-4 gap-3">
            <div>
              <h1 class="h3 fw-bold mb-1">Placement Portal <span class="gradient-text">Application</span></h1>
              <p class="mb-0 muted">Modern recruitment workspace for Admin, Companies, and Students.</p>
            </div>
            <div class="btn-group">
              <button class="btn btn-outline-primary" :class="{active: mode==='login'}" @click="mode='login'">Login</button>
              <button class="btn btn-outline-primary" :class="{active: mode==='student'}" @click="mode='student'">Student Register</button>
              <button class="btn btn-outline-primary" :class="{active: mode==='company'}" @click="mode='company'">Company Register</button>
            </div>
          </div>

          <form v-if="mode==='login'" class="section-card p-3 p-md-4" @submit.prevent="submitLogin">
            <h2 class="h5 mb-3">Sign in</h2>
            <div class="row g-3">
              <div class="col-12 col-md-6">
                <label class="form-label">Username</label>
                <input class="form-control" required v-model="loginForm.username" />
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label">Password</label>
                <input type="password" class="form-control" required v-model="loginForm.password" />
              </div>
            </div>
            <button class="btn btn-primary mt-3" :disabled="loading">{{ loading ? 'Signing in...' : 'Login' }}</button>
            <p class="small text-secondary mt-3 mb-0">Use pre-created admin credentials from backend seed to login as admin.</p>
          </form>

          <form v-else-if="mode==='student'" class="section-card p-3 p-md-4" @submit.prevent="submitStudent">
            <h2 class="h5 mb-3">Student Registration</h2>
            <div class="row g-3">
              <div class="col-md-6"><label class="form-label">Username</label><input class="form-control" required v-model="studentForm.username" /></div>
              <div class="col-md-6"><label class="form-label">Password</label><input type="password" class="form-control" required v-model="studentForm.password" /></div>
              <div class="col-md-6"><label class="form-label">Full Name</label><input class="form-control" required v-model="studentForm.full_name" /></div>
              <div class="col-md-3"><label class="form-label">Branch</label><input class="form-control" required v-model="studentForm.branch" /></div>
              <div class="col-md-3"><label class="form-label">CGPA</label><input type="number" min="0" max="10" step="0.01" class="form-control" required v-model="studentForm.cgpa" /></div>
              <div class="col-md-4"><label class="form-label">Graduation Year</label><input type="number" min="2020" max="2100" class="form-control" required v-model="studentForm.graduation_year" /></div>
            </div>
            <button class="btn btn-primary mt-3" :disabled="loading">{{ loading ? 'Submitting...' : 'Register Student' }}</button>
          </form>

          <form v-else class="section-card p-3 p-md-4" @submit.prevent="submitCompany">
            <h2 class="h5 mb-3">Company Registration</h2>
            <div class="row g-3">
              <div class="col-md-6"><label class="form-label">Username</label><input class="form-control" required v-model="companyForm.username" /></div>
              <div class="col-md-6"><label class="form-label">Password</label><input type="password" class="form-control" required v-model="companyForm.password" /></div>
              <div class="col-md-6"><label class="form-label">Company Name</label><input class="form-control" required v-model="companyForm.company_name" /></div>
              <div class="col-md-6"><label class="form-label">HR Contact</label><input class="form-control" required v-model="companyForm.hr_contact" /></div>
              <div class="col-12"><label class="form-label">Website</label><input type="url" class="form-control" required v-model="companyForm.website" /></div>
            </div>
            <button class="btn btn-primary mt-3" :disabled="loading">{{ loading ? 'Submitting...' : 'Register Company' }}</button>
          </form>
        </div>
      </div>
    </div>
  `,
};
