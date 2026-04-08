import LoginRegisterView from "./components/LoginRegisterView.js";
import AdminDashboard from "./components/AdminDashboard.js";
import CompanyDashboard from "./components/CompanyDashboard.js";
import StudentDashboard from "./components/StudentDashboard.js";

const { createApp } = Vue;

const API_BASE = window.PPA_CONFIG?.apiBase || "http://127.0.0.1:5000";

async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

createApp({
  components: {
    LoginRegisterView,
    AdminDashboard,
    CompanyDashboard,
    StudentDashboard,
  },
  data() {
    return {
      userRole: null,
      loading: false,
      alert: null,

      adminData: {
        dashboard: null,
        companies: [],
        students: [],
        drives: [],
        applications: [],
        searchResults: null,
      },

      companyData: {
        dashboard: null,
        applicationsByDrive: {},
      },

      studentData: {
        dashboard: null,
        applicationHistory: [],
        searchedDrives: null,
      },
    };
  },
  async mounted() {
    await this.checkSession();
  },
  methods: {
    setAlert(type, message) {
      this.alert = { type, message };
      setTimeout(() => {
        this.alert = null;
      }, 3500);
    },

    async checkSession() {
      try {
        const data = await api("/auth/check_session", { method: "GET" });
        if (data.logged_in) {
          this.userRole = data.role;
          await this.loadRoleDashboard();
        }
      } catch {
        this.userRole = null;
      }
    },

    async handleLogin(payload) {
      this.loading = true;
      try {
        const data = await api("/auth/login", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        this.userRole = data.role;
        this.setAlert("success", "Login successful");
        await this.loadRoleDashboard();
      } catch (error) {
        this.setAlert("danger", error.message);
      } finally {
        this.loading = false;
      }
    },

    async registerStudent(payload) {
      this.loading = true;
      try {
        const data = await api("/user/register_student", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        this.setAlert("success", data.message);
      } catch (error) {
        this.setAlert("danger", error.message);
      } finally {
        this.loading = false;
      }
    },

    async registerCompany(payload) {
      this.loading = true;
      try {
        const data = await api("/user/register_company", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        this.setAlert("success", data.message);
      } catch (error) {
        this.setAlert("danger", error.message);
      } finally {
        this.loading = false;
      }
    },

    async logout() {
      await api("/auth/logout", { method: "POST" });
      this.userRole = null;
      this.adminData = { dashboard: null, companies: [], students: [], drives: [], applications: [], searchResults: null };
      this.companyData = { dashboard: null, applicationsByDrive: {} };
      this.studentData = { dashboard: null, applicationHistory: [], searchedDrives: null };
      this.setAlert("info", "Logged out");
    },

    async loadRoleDashboard() {
      if (this.userRole === "administrator") {
        await this.refreshAdmin();
      } else if (this.userRole === "company") {
        await this.refreshCompany();
      } else if (this.userRole === "student") {
        await this.refreshStudent();
      }
    },

    async refreshAdmin() {
      this.loading = true;
      try {
        const [dashboard, companies, students, drives, applications] = await Promise.all([
          api("/admin/dashboard"),
          api("/admin/companies"),
          api("/admin/students"),
          api("/admin/drives"),
          api("/admin/applications"),
        ]);

        this.adminData = {
          dashboard,
          companies,
          students,
          drives,
          applications,
          searchResults: this.adminData.searchResults,
        };
      } catch (error) {
        this.setAlert("danger", error.message);
      } finally {
        this.loading = false;
      }
    },

    async adminSearch(query) {
      if (!query) return;
      try {
        const searchResults = await api(`/admin/search?query=${encodeURIComponent(query)}`);
        this.adminData.searchResults = searchResults;
      } catch (error) {
        this.setAlert("danger", error.message);
      }
    },

    async adminAction(path, message) {
      try {
        const data = await api(path, { method: "POST" });
        this.setAlert("success", message || data.message);
        await this.refreshAdmin();
      } catch (error) {
        this.setAlert("danger", error.message);
      }
    },

    async refreshCompany() {
      this.loading = true;
      try {
        const dashboard = await api("/company/dashboard");
        this.companyData.dashboard = dashboard;
      } catch (error) {
        this.setAlert("danger", error.message);
      } finally {
        this.loading = false;
      }
    },

    async createDrive(payload) {
      try {
        const data = await api("/company/create_drive", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        this.setAlert("success", data.message);
        await this.refreshCompany();
      } catch (error) {
        this.setAlert("danger", error.message);
      }
    },

    async loadDriveApplications(driveId) {
      try {
        const applications = await api(`/company/applications/${driveId}`);
        this.companyData.applicationsByDrive = {
          ...this.companyData.applicationsByDrive,
          [driveId]: applications,
        };
      } catch (error) {
        this.setAlert("danger", error.message);
      }
    },

    async updateApplicationStatus(applicationId, status) {
      try {
        const data = await api(`/company/update_status/${applicationId}`, {
          method: "POST",
          body: JSON.stringify({ status }),
        });
        this.setAlert("success", data.message);
      } catch (error) {
        this.setAlert("danger", error.message);
      }
    },

    async refreshStudent() {
      this.loading = true;
      try {
        const [dashboard, applicationHistory] = await Promise.all([
          api("/student/dashboard"),
          api("/student/applications"),
        ]);
        this.studentData.dashboard = dashboard;
        this.studentData.applicationHistory = applicationHistory;
      } catch (error) {
        this.setAlert("danger", error.message);
      } finally {
        this.loading = false;
      }
    },

    async searchDrives(query) {
      if (!query) {
        this.studentData.searchedDrives = null;
        return;
      }
      try {
        const drives = await api(`/student/search_drives?query=${encodeURIComponent(query)}`);
        this.studentData.searchedDrives = drives;
      } catch (error) {
        this.setAlert("danger", error.message);
      }
    },

    async applyDrive(driveId) {
      try {
        const data = await api(`/student/apply/${driveId}`, { method: "POST" });
        this.setAlert("success", data.message);
        await this.refreshStudent();
      } catch (error) {
        this.setAlert("danger", error.message);
      }
    },

    async uploadResume(file) {
      const formData = new FormData();
      formData.append("resume", file);

      try {
        const data = await api("/student/upload_resume", {
          method: "POST",
          body: formData,
        });
        this.setAlert("success", data.message);
      } catch (error) {
        this.setAlert("danger", error.message);
      }
    },

    async exportCsv() {
      try {
        const data = await api("/student/export_csv");
        this.setAlert("success", `${data.message} | Task ID: ${data.task_id}`);
      } catch (error) {
        this.setAlert("danger", error.message);
      }
    },
  },
  template: `
    <div>
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h1 class="h4 fw-bold mb-0">PPA Frontend (Vue CDN + Bootstrap)</h1>
        <button v-if="userRole" class="btn btn-outline-dark btn-sm" @click="logout">Logout</button>
      </div>

      <div v-if="alert" class="alert" :class="'alert-' + alert.type">{{ alert.message }}</div>

      <login-register-view
        v-if="!userRole"
        :loading="loading"
        @login="handleLogin"
        @register-student="registerStudent"
        @register-company="registerCompany"
      />

      <div v-else class="ppa-shell p-3 p-md-4">
        <admin-dashboard
          v-if="userRole==='administrator'"
          :dashboard="adminData.dashboard"
          :companies="adminData.companies"
          :students="adminData.students"
          :drives="adminData.drives"
          :applications="adminData.applications"
          :search-results="adminData.searchResults"
          :loading="loading"
          @refresh="refreshAdmin"
          @search="adminSearch"
          @approve-company="(id) => adminAction('/admin/approve_company/' + id)"
          @reject-company="(id) => adminAction('/admin/reject_company/' + id)"
          @blacklist-company="(id) => adminAction('/admin/blacklist_company/' + id)"
          @deactivate-student="(id) => adminAction('/admin/deactivate_student/' + id)"
          @approve-drive="(id) => adminAction('/admin/approve_drive/' + id)"
          @reject-drive="(id) => adminAction('/admin/reject_drive/' + id)"
        />

        <company-dashboard
          v-if="userRole==='company'"
          :dashboard="companyData.dashboard"
          :applications-by-drive="companyData.applicationsByDrive"
          :loading="loading"
          @refresh="refreshCompany"
          @create-drive="createDrive"
          @load-drive-applications="loadDriveApplications"
          @update-application-status="updateApplicationStatus"
        />

        <student-dashboard
          v-if="userRole==='student'"
          :dashboard="studentData.dashboard"
          :application-history="studentData.applicationHistory"
          :searched-drives="studentData.searchedDrives"
          :loading="loading"
          @refresh="refreshStudent"
          @search-drives="searchDrives"
          @apply-drive="applyDrive"
          @upload-resume="uploadResume"
          @export-csv="exportCsv"
        />
      </div>
    </div>
  `,
}).mount("#app");
