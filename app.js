document.addEventListener('DOMContentLoaded', function() {

		// Ocultar módulo Usuarios si el rol es Operador
		function toggleUsuariosModuleByRole() {
			const userRole = sessionStorage.getItem("userRole");
			const usuariosSidebarBtn = document.querySelector('.sidebar-item[data-page="usuarios"]');
			const usuariosSection = document.getElementById('page-usuarios');
			if (userRole === "Operador") {
				if (usuariosSidebarBtn) usuariosSidebarBtn.style.display = "none";
				if (usuariosSection) usuariosSection.style.display = "none";
			} else {
				if (usuariosSidebarBtn) usuariosSidebarBtn.style.display = "";
				if (usuariosSection) usuariosSection.style.display = "";
			}
		}

			// Ejecutar al cargar
			toggleUsuariosModuleByRole();

			// También al cambiar de página (por si el rol cambia en sesión)
			window.toggleUsuariosModuleByRole = toggleUsuariosModuleByRole;
		const loginForm = document.getElementById("login-form");
		const viewLogin = document.getElementById("view-login");
		const viewApp = document.getElementById("view-app");
		const btnLogout = document.getElementById("btn-logout");
		const sidebarItems = document.querySelectorAll(".sidebar-item");
		const pageSections = document.querySelectorAll(".page-section");
		const topTitle = document.getElementById("top-title");
		const quickModuleSelect = document.getElementById("quick-module-select");
		const lineChartCanvas = document.getElementById("home-kpi-line-chart");

		const employeesListView = document.getElementById("employees-list-view");
		const employeesFormView = document.getElementById("employees-form-view");
		const employeesFormEdit = document.getElementById("employees-form-edit");
		const employeesQuickSearch = document.getElementById("employees-quick-search");
		const employeesAdvancedSearch = document.getElementById("employees-advanced-search");
		const employeesFilterStatus = document.getElementById("employees-filter-status");
		const employeesFilterCity = document.getElementById("employees-filter-city");
		const btnToggleAdvancedSearch = document.getElementById("btn-toggle-advanced-search");
		const btnApplyAdvancedSearch = document.getElementById("btn-apply-advanced-search");
		const btnClearAdvancedSearch = document.getElementById("btn-clear-advanced-search");
		const btnNewEmployee = document.getElementById("btn-new-employee");
		const btnSaveEmployeeForm = document.getElementById("btn-save-employee-form");
		const btnCancelEmployeeForm = document.getElementById("btn-cancel-employee-form");
		const btnExportExcel = document.getElementById("btn-export-excel");
		const btnExportPdf = document.getElementById("btn-export-pdf");
		const employeeDeleteModal = document.getElementById("employee-delete-modal");
		const deleteEmployeeName = document.getElementById("delete-employee-name");
		const deleteEmployeeId = document.getElementById("delete-employee-id");
		const btnCancelDeleteEmployee = document.getElementById("btn-cancel-delete-employee");
		const btnConfirmDeleteEmployee = document.getElementById("btn-confirm-delete-employee");

		const examsListView = document.getElementById("exams-list-view");
		const examsFormView = document.getElementById("exams-form-view");
		const examsQuickSearch = document.getElementById("exams-quick-search");
		const examsAdvancedSearch = document.getElementById("exams-advanced-search");
		const examsFilterStatus = document.getElementById("exams-filter-status");
		const examsFilterType = document.getElementById("exams-filter-type");
		const btnToggleExamsAdvancedSearch = document.getElementById("btn-toggle-exams-advanced-search");
		const btnApplyExamsAdvancedSearch = document.getElementById("btn-apply-exams-advanced-search");
		const btnClearExamsAdvancedSearch = document.getElementById("btn-clear-exams-advanced-search");
		const btnNewExam = document.getElementById("btn-new-exam");
		const btnSaveExamForm = document.getElementById("btn-save-exam-form");
		const btnCancelExamForm = document.getElementById("btn-cancel-exam-form");
		const btnExportExamsExcel = document.getElementById("btn-export-exams-excel");
		const btnExportExamsPdf = document.getElementById("btn-export-exams-pdf");
		const examDeleteModal = document.getElementById("exam-delete-modal");
		const deleteExamName = document.getElementById("delete-exam-name");
		const deleteExamId = document.getElementById("delete-exam-id");
		const btnCancelDeleteExam = document.getElementById("btn-cancel-delete-exam");
		const btnConfirmDeleteExam = document.getElementById("btn-confirm-delete-exam");

		const dotacionListView = document.getElementById("dotacion-list-view");
		const dotacionFormView = document.getElementById("dotacion-form-view");
		const dotacionQuickSearch = document.getElementById("dotacion-quick-search");
		const dotacionAdvancedSearch = document.getElementById("dotacion-advanced-search");
		const dotacionFilterPrenda = document.getElementById("dotacion-filter-prenda");
		const dotacionFilterTalla = document.getElementById("dotacion-filter-talla");
		const btnToggleDotacionAdvancedSearch = document.getElementById("btn-toggle-dotacion-advanced-search");
		const btnApplyDotacionAdvancedSearch = document.getElementById("btn-apply-dotacion-advanced-search");
		const btnClearDotacionAdvancedSearch = document.getElementById("btn-clear-dotacion-advanced-search");
		const btnNewDotacion = document.getElementById("btn-new-dotacion");
		const btnSaveDotacionForm = document.getElementById("btn-save-dotacion-form");
		const btnCancelDotacionForm = document.getElementById("btn-cancel-dotacion-form");
		const btnExportDotacionExcel = document.getElementById("btn-export-dotacion-excel");
		const btnExportDotacionPdf = document.getElementById("btn-export-dotacion-pdf");
		const dotacionDeleteModal = document.getElementById("dotacion-delete-modal");
		const deleteDotacionName = document.getElementById("delete-dotacion-name");
		const deleteDotacionId = document.getElementById("delete-dotacion-id");
		const btnCancelDeleteDotacion = document.getElementById("btn-cancel-delete-dotacion");
		const btnConfirmDeleteDotacion = document.getElementById("btn-confirm-delete-dotacion");

		const workhomeListView = document.getElementById("workhome-list-view");
		const workhomeFormView = document.getElementById("workhome-form-view");
		const workhomeQuickSearch = document.getElementById("workhome-quick-search");
		const workhomeAdvancedSearch = document.getElementById("workhome-advanced-search");
		const workhomeFilterMotivo = document.getElementById("workhome-filter-motivo");
		const workhomeFilterEstado = document.getElementById("workhome-filter-estado");
		const btnToggleWorkhomeAdvancedSearch = document.getElementById("btn-toggle-workhome-advanced-search");
		const btnApplyWorkhomeAdvancedSearch = document.getElementById("btn-apply-workhome-advanced-search");
		const btnClearWorkhomeAdvancedSearch = document.getElementById("btn-clear-workhome-advanced-search");
		const btnNewWorkhome = document.getElementById("btn-new-workhome");
		const btnSaveWorkhomeForm = document.getElementById("btn-save-workhome-form");
		const btnCancelWorkhomeForm = document.getElementById("btn-cancel-workhome-form");
		const btnExportWorkhomeExcel = document.getElementById("btn-export-workhome-excel");
		const btnExportWorkhomePdf = document.getElementById("btn-export-workhome-pdf");
		const workhomeDeleteModal = document.getElementById("workhome-delete-modal");
		const deleteWorkhomeName = document.getElementById("delete-workhome-name");
		const deleteWorkhomeId = document.getElementById("delete-workhome-id");
		const btnCancelDeleteWorkhome = document.getElementById("btn-cancel-delete-workhome");
		const btnConfirmDeleteWorkhome = document.getElementById("btn-confirm-delete-workhome");

		const usersListView = document.getElementById("users-list-view");
		const usersFormView = document.getElementById("users-form-view");
		const usersQuickSearch = document.getElementById("users-quick-search");
		const usersAdvancedSearch = document.getElementById("users-advanced-search");
		const usersFilterStatus = document.getElementById("users-filter-status");
		const btnToggleUsersAdvancedSearch = document.getElementById("btn-toggle-users-advanced-search");
		const btnApplyUsersAdvancedSearch = document.getElementById("btn-apply-users-advanced-search");
		const btnClearUsersAdvancedSearch = document.getElementById("btn-clear-users-advanced-search");
		const btnNewUser = document.getElementById("btn-new-user");
		const btnSaveUserForm = document.getElementById("btn-save-user-form");
		const btnCancelUserForm = document.getElementById("btn-cancel-user-form");
		const btnExportUserExcel = document.getElementById("btn-export-user-excel");
		const btnExportUserPdf = document.getElementById("btn-export-user-pdf");
		const userDeleteModal = document.getElementById("user-delete-modal");
		const deleteUserName = document.getElementById("delete-user-name");
		const deleteUserEmail = document.getElementById("delete-user-email");
		const btnCancelDeleteUser = document.getElementById("btn-cancel-delete-user");
		const btnConfirmDeleteUser = document.getElementById("btn-confirm-delete-user");

		const pageTitles = {
			dashboard: "Inicio",
			empleados: "Empleados",
			examenes: "Exámenes Ocupacionales",
			dotacion: "Dotación",
			"trabajo-casa": "Trabajo en Casa",
			usuarios: "Usuarios"
		};

		let selectedEmployeeRowToDelete = null;
		let selectedExamRowToDelete = null;
		let selectedDotacionRowToDelete = null;
		let selectedWorkhomeRowToDelete = null;
		let selectedUserRowToDelete = null;

		function drawHomeKpiChart() {
			if (!lineChartCanvas || !lineChartCanvas.parentElement) {
				return;
			}

			const dataSeries = [120, 75, 18, 10];
			const labels = ["Empleados", "Dotación", "Exámenes", "T.Casa"];
			const parentWidth = lineChartCanvas.parentElement.clientWidth;
			const width = Math.max(320, parentWidth - 6);
			const height = 260;
			const dpr = window.devicePixelRatio || 1;

			lineChartCanvas.width = width * dpr;
			lineChartCanvas.height = height * dpr;
			lineChartCanvas.style.height = `${height}px`;

			const ctx = lineChartCanvas.getContext("2d");
			if (!ctx) {
				return;
			}

			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, width, height);

			const padding = { top: 20, right: 20, bottom: 42, left: 42 };
			const chartWidth = width - padding.left - padding.right;
			const chartHeight = height - padding.top - padding.bottom;
			const maxValue = Math.max(...dataSeries) * 1.15;

			ctx.strokeStyle = "#cbd5e1";
			ctx.lineWidth = 1;
			for (let i = 0; i <= 4; i += 1) {
				const y = padding.top + (chartHeight / 4) * i;
				ctx.beginPath();
				ctx.moveTo(padding.left, y);
				ctx.lineTo(width - padding.right, y);
				ctx.stroke();
			}

			const points = dataSeries.map((value, index) => {
				const x = padding.left + (chartWidth / (dataSeries.length - 1)) * index;
				const y = padding.top + chartHeight - (value / maxValue) * chartHeight;
				return { x, y };
			});

			const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartHeight);
			gradient.addColorStop(0, "rgba(43, 91, 158, 0.28)");
			gradient.addColorStop(1, "rgba(43, 91, 158, 0.03)");

			ctx.beginPath();
			ctx.moveTo(points[0].x, points[0].y);
			points.forEach((point) => {
				ctx.lineTo(point.x, point.y);
			});
			ctx.lineTo(points[points.length - 1].x, padding.top + chartHeight);
			ctx.lineTo(points[0].x, padding.top + chartHeight);
			ctx.closePath();
			ctx.fillStyle = gradient;
			ctx.fill();

			ctx.beginPath();
			ctx.moveTo(points[0].x, points[0].y);
			points.forEach((point) => {
				ctx.lineTo(point.x, point.y);
			});
			ctx.strokeStyle = "#2B5B9E";
			ctx.lineWidth = 3;
			ctx.stroke();

			points.forEach((point, index) => {
				ctx.beginPath();
				ctx.arc(point.x, point.y, 4.5, 0, Math.PI * 2);
				ctx.fillStyle = "#2B5B9E";
				ctx.fill();

				ctx.font = "12px Inter";
				ctx.fillStyle = "#64748b";
				ctx.textAlign = "center";
				ctx.fillText(labels[index], point.x, height - 16);
			});
		}

		function showEmployeesList() {
			if (!employeesListView || !employeesFormView) {
				return;
			}

			employeesFormView.classList.add("hidden");
			employeesListView.classList.remove("hidden");
		}

		function showEmployeesForm() {
			if (!employeesListView || !employeesFormView) {
				return;
			}

			employeesListView.classList.add("hidden");
			employeesFormView.classList.remove("hidden");
		}
		
		function showEmployeesEditForm() {
			if (!employeesListView || !employeesFormEdit) {
				return;
			}

			employeesListView.classList.add("hidden");
			employeesFormEdit.classList.remove("hidden");
		}

		function getEmployeeRows() {
			const tableBody = document.getElementById("employees-table-body");
			if (!tableBody) {
				return [];
			}

			return Array.from(tableBody.querySelectorAll("tr"));
		}

		function applyEmployeesFilter() {
			const query = (employeesQuickSearch?.value || "").trim().toLowerCase();
			const selectedStatus = employeesFilterStatus?.value || "";
			const selectedCity = employeesFilterCity?.value || "";

			getEmployeeRows().forEach((row) => {
				const rowText = row.textContent.toLowerCase();
				const rowStatus = row.dataset.status || "";
				const rowCity = row.dataset.city || "";

				const matchesQuery = query === "" || rowText.includes(query);
				const matchesStatus = selectedStatus === "" || rowStatus === selectedStatus;
				const matchesCity = selectedCity === "" || rowCity === selectedCity;

				row.classList.toggle("hidden", !(matchesQuery && matchesStatus && matchesCity));
			});
		}

		function clearEmployeesFilters() {
			if (employeesQuickSearch) {
				employeesQuickSearch.value = "";
			}

			if (employeesFilterStatus) {
				employeesFilterStatus.value = "";
			}

			if (employeesFilterCity) {
				employeesFilterCity.value = "";
			}

			applyEmployeesFilter();
		}

		function openEmployeeDeleteModal(employeeName, employeeId, employeeRow) {
			if (!employeeDeleteModal || !deleteEmployeeName || !deleteEmployeeId) {
				return;
			}

			deleteEmployeeName.textContent = employeeName;
			deleteEmployeeId.textContent = employeeId;
			selectedEmployeeRowToDelete = employeeRow;

			employeeDeleteModal.classList.remove("hidden");
			employeeDeleteModal.classList.add("flex");
		}

		function closeEmployeeDeleteModal() {
			if (!employeeDeleteModal) {
				return;
			}

			employeeDeleteModal.classList.remove("flex");
			employeeDeleteModal.classList.add("hidden");
			selectedEmployeeRowToDelete = null;
		}

		function showExamsList() {
			if (!examsListView || !examsFormView) {
				return;
			}

			examsFormView.classList.add("hidden");
			examsListView.classList.remove("hidden");
		}

		function showExamsForm() {
			if (!examsListView || !examsFormView) {
				return;
			}

			examsListView.classList.add("hidden");
			examsFormView.classList.remove("hidden");
		}

		function getExamRows() {
			const tableBody = document.getElementById("exams-table-body");
			if (!tableBody) {
				return [];
			}

			return Array.from(tableBody.querySelectorAll("tr"));
		}

		function applyExamsFilter() {
			const query = (examsQuickSearch?.value || "").trim().toLowerCase();
			const selectedStatus = examsFilterStatus?.value || "";
			const selectedType = examsFilterType?.value || "";

			getExamRows().forEach((row) => {
				const rowText = row.textContent.toLowerCase();
				const rowStatus = row.dataset.status || "";
				const rowType = row.dataset.type || "";

				const matchesQuery = query === "" || rowText.includes(query);
				const matchesStatus = selectedStatus === "" || rowStatus === selectedStatus;
				const matchesType = selectedType === "" || rowType === selectedType;

				row.classList.toggle("hidden", !(matchesQuery && matchesStatus && matchesType));
			});
		}

		function clearExamsFilters() {
			if (examsQuickSearch) {
				examsQuickSearch.value = "";
			}

			if (examsFilterStatus) {
				examsFilterStatus.value = "";
			}

			if (examsFilterType) {
				examsFilterType.value = "";
			}

			applyExamsFilter();
		}

		function openExamDeleteModal(examName, examId, examRow) {
			if (!examDeleteModal || !deleteExamName || !deleteExamId) {
				return;
			}

			deleteExamName.textContent = examName;
			deleteExamId.textContent = examId;
			selectedExamRowToDelete = examRow;

			examDeleteModal.classList.remove("hidden");
			examDeleteModal.classList.add("flex");
		}

		function closeExamDeleteModal() {
			if (!examDeleteModal) {
				return;
			}

			examDeleteModal.classList.remove("flex");
			examDeleteModal.classList.add("hidden");
			selectedExamRowToDelete = null;
		}

		function showDotacionList() {
			if (!dotacionListView || !dotacionFormView) {
				return;
			}

			dotacionFormView.classList.add("hidden");
			dotacionListView.classList.remove("hidden");
		}

		function showDotacionForm() {
			if (!dotacionListView || !dotacionFormView) {
				return;
			}

			dotacionListView.classList.add("hidden");
			dotacionFormView.classList.remove("hidden");
		}

		function getDotacionRows() {
			const tableBody = document.getElementById("dotacion-table-body");
			if (!tableBody) {
				return [];
			}

			return Array.from(tableBody.querySelectorAll("tr"));
		}

		function applyDotacionFilter() {
			const query = (dotacionQuickSearch?.value || "").trim().toLowerCase();
			const selectedPrenda = dotacionFilterPrenda?.value || "";
			const selectedTalla = dotacionFilterTalla?.value || "";

			getDotacionRows().forEach((row) => {
				const rowText = row.textContent.toLowerCase();
				const rowPrenda = row.dataset.prenda || "";
				const rowTalla = row.dataset.talla || "";

				const matchesQuery = query === "" || rowText.includes(query);
				const matchesPrenda = selectedPrenda === "" || rowPrenda === selectedPrenda;
				const matchesTalla = selectedTalla === "" || rowTalla === selectedTalla;

				row.classList.toggle("hidden", !(matchesQuery && matchesPrenda && matchesTalla));
			});
		}

		function clearDotacionFilters() {
			if (dotacionQuickSearch) {
				dotacionQuickSearch.value = "";
			}

			if (dotacionFilterPrenda) {
				dotacionFilterPrenda.value = "";
			}

			if (dotacionFilterTalla) {
				dotacionFilterTalla.value = "";
			}

			applyDotacionFilter();
		}

		function openDotacionDeleteModal(dotacionName, dotacionId, dotacionRow) {
			if (!dotacionDeleteModal || !deleteDotacionName || !deleteDotacionId) {
				return;
			}

			deleteDotacionName.textContent = dotacionName;
			deleteDotacionId.textContent = dotacionId;
			selectedDotacionRowToDelete = dotacionRow;

			dotacionDeleteModal.classList.remove("hidden");
			dotacionDeleteModal.classList.add("flex");
		}

		function closeDotacionDeleteModal() {
			if (!dotacionDeleteModal) {
				return;
			}

			dotacionDeleteModal.classList.remove("flex");
			dotacionDeleteModal.classList.add("hidden");
			selectedDotacionRowToDelete = null;
		}

		function showWorkhomeList() {
			if (!workhomeListView || !workhomeFormView) {
				return;
			}

			workhomeFormView.classList.add("hidden");
			workhomeListView.classList.remove("hidden");
		}

		function showWorkhomeForm() {
			if (!workhomeListView || !workhomeFormView) {
				return;
			}

			workhomeListView.classList.add("hidden");
			workhomeFormView.classList.remove("hidden");
		}

		function getWorkhomeRows() {
			const tableBody = document.getElementById("workhome-table-body");
			if (!tableBody) {
				return [];
			}

			return Array.from(tableBody.querySelectorAll("tr"));
		}

		function applyWorkhomeFilter() {
			const query = (workhomeQuickSearch?.value || "").trim().toLowerCase();
			const selectedMotivo = workhomeFilterMotivo?.value || "";
			const selectedEstado = workhomeFilterEstado?.value || "";

			getWorkhomeRows().forEach((row) => {
				const rowText = row.textContent.toLowerCase();
				const rowMotivo = row.dataset.motivo || "";
				const rowEstado = row.dataset.estado || "";

				const matchesQuery = query === "" || rowText.includes(query);
				const matchesMotivo = selectedMotivo === "" || rowMotivo === selectedMotivo;
				const matchesEstado = selectedEstado === "" || rowEstado === selectedEstado;

				row.classList.toggle("hidden", !(matchesQuery && matchesMotivo && matchesEstado));
			});
		}

		function clearWorkhomeFilters() {
			if (workhomeQuickSearch) {
				workhomeQuickSearch.value = "";
			}

			if (workhomeFilterMotivo) {
				workhomeFilterMotivo.value = "";
			}

			if (workhomeFilterEstado) {
				workhomeFilterEstado.value = "";
			}

			applyWorkhomeFilter();
		}

		function openWorkhomeDeleteModal(workhomeName, workhomeId, workhomeRow) {
			if (!workhomeDeleteModal || !deleteWorkhomeName || !deleteWorkhomeId) {
				return;
			}

			deleteWorkhomeName.textContent = workhomeName;
			deleteWorkhomeId.textContent = workhomeId;
			selectedWorkhomeRowToDelete = workhomeRow;

			workhomeDeleteModal.classList.remove("hidden");
			workhomeDeleteModal.classList.add("flex");
		}

		function closeWorkhomeDeleteModal() {
			if (!workhomeDeleteModal) {
				return;
			}

			workhomeDeleteModal.classList.remove("flex");
			workhomeDeleteModal.classList.add("hidden");
			selectedWorkhomeRowToDelete = null;
		}

		function showUsersList() {
			if (!usersListView || !usersFormView) {
				return;
			}

			usersFormView.classList.add("hidden");
			usersListView.classList.remove("hidden");
		}

		function showUsersForm() {
			if (!usersListView || !usersFormView) {
				return;
			}

			usersListView.classList.add("hidden");
			usersFormView.classList.remove("hidden");
		}

		function getUserRows() {
			const tableBody = document.getElementById("users-table-body");
			if (!tableBody) {
				return [];
			}

			return Array.from(tableBody.querySelectorAll("tr"));
		}

		function applyUsersFilter() {
			const query = (usersQuickSearch?.value || "").trim().toLowerCase();
			const selectedStatus = usersFilterStatus?.value || "";

			getUserRows().forEach((row) => {
				const rowText = row.textContent.toLowerCase();
				const rowStatus = row.dataset.status || "";

				const matchesQuery = query === "" || rowText.includes(query);
				const matchesStatus = selectedStatus === "" || rowStatus === selectedStatus;

				row.classList.toggle("hidden", !(matchesQuery && matchesStatus));
			});
		}

		function clearUsersFilters() {
			if (usersQuickSearch) {
				usersQuickSearch.value = "";
			}

			if (usersFilterStatus) {
				usersFilterStatus.value = "";
			}

			applyUsersFilter();
		}

		function openUserDeleteModal(userName, userEmail, userRow) {
			if (!userDeleteModal || !deleteUserName || !deleteUserEmail) {
				return;
			}

			deleteUserName.textContent = userName;
			deleteUserEmail.textContent = userEmail;
			selectedUserRowToDelete = userRow;

			userDeleteModal.classList.remove("hidden");
			userDeleteModal.classList.add("flex");
		}

		function closeUserDeleteModal() {
			if (!userDeleteModal) {
				return;
			}

			userDeleteModal.classList.remove("flex");
			userDeleteModal.classList.add("hidden");
			selectedUserRowToDelete = null;
		}

		function simulateExport(format) {
			window.alert(`Exportación simulada en formato ${format}.`);
		}

		function showPage(page) {
			pageSections.forEach((section) => {
				section.classList.add("hidden");
			});

			const currentSection = document.getElementById(`page-${page}`);
			if (currentSection) {
				currentSection.classList.remove("hidden");
				currentSection.classList.remove("fade-in");
				void currentSection.offsetWidth;
				currentSection.classList.add("fade-in");
			}

			sidebarItems.forEach((item) => {
				item.classList.remove("active");
			});

			const activeItem = document.querySelector(`.sidebar-item[data-page="${page}"]`);
			if (activeItem) {
				activeItem.classList.add("active");
			}

			topTitle.textContent = pageTitles[page] || "Panel";

			if (page === "dashboard") {
				drawHomeKpiChart();
			}

			if (page === "empleados") {
				showEmployeesList();
				applyEmployeesFilter();
			}

			if (page === "examenes") {
				showExamsList();
				applyExamsFilter();
			}

			if (page === "dotacion") {
				showDotacionList();
				applyDotacionFilter();
			}

			if (page === "trabajo-casa") {
				showWorkhomeList();
				applyWorkhomeFilter();
			}

			if (page === "usuarios") {
				showUsersList();
				applyUsersFilter();
			}

			if (quickModuleSelect && quickModuleSelect.querySelector(`option[value="${page}"]`)) {
				quickModuleSelect.value = page;
			}
		}

		function navigateFromQuickSelect() {
			if (!quickModuleSelect) {
				return;
			}

			const selectedModule = quickModuleSelect.value;
			if (selectedModule) {
				showPage(selectedModule);
			}
		}

		// ⚠️ El login es manejado por firebase.js (Firebase Authentication)

		sidebarItems.forEach((item) => {
			item.addEventListener("click", function () {
				const page = this.dataset.page;
				showPage(page);
			});
		});

		if (quickModuleSelect) {
			quickModuleSelect.addEventListener("change", navigateFromQuickSelect);
		}

		if (btnNewEmployee) {
			btnNewEmployee.addEventListener("click", showEmployeesForm);
		}

		// btnSaveEmployeeForm lo maneja firebase.js

		if (btnCancelEmployeeForm) {
			btnCancelEmployeeForm.addEventListener("click", showEmployeesList);
		}

		if (employeesQuickSearch) {
			employeesQuickSearch.addEventListener("input", applyEmployeesFilter);
		}

		if (btnToggleAdvancedSearch && employeesAdvancedSearch) {
			btnToggleAdvancedSearch.addEventListener("click", function () {
				employeesAdvancedSearch.classList.toggle("hidden");
			});
		}

		if (btnApplyAdvancedSearch) {
			btnApplyAdvancedSearch.addEventListener("click", applyEmployeesFilter);
		}

		if (btnClearAdvancedSearch) {
			btnClearAdvancedSearch.addEventListener("click", clearEmployeesFilters);
		}

		if (btnExportExcel) {
			btnExportExcel.addEventListener("click", function () {
				simulateExport("Excel de Empleados");
			});
		}

		if (btnExportPdf) {
			btnExportPdf.addEventListener("click", function () {
				simulateExport("PDF de Empleados");
			});
		}

		if (btnNewExam) {
			btnNewExam.addEventListener("click", function () {
				const examForm = document.getElementById("exam-form") || document.getElementById("exams-form-view");
				examForm?.removeAttribute("data-edit-id");
				const examIdentification = document.getElementById("exam-identification");
				const examFullname = document.getElementById("exam-fullname");
				const examRealizationDate = document.getElementById("exam-realization-date");
				const examType = document.getElementById("exam-type");
				const examCompany = document.getElementById("exam-company");
				const examProfessional = document.getElementById("exam-professional");
				const examRecommendations = document.getElementById("exam-recommendations");
				if (examIdentification) examIdentification.value = "";
				if (examFullname) examFullname.value = "";
				if (examRealizationDate) examRealizationDate.value = "";
				if (examType) examType.value = "";
				if (examCompany) examCompany.value = "";
				if (examProfessional) examProfessional.value = "";
				if (examRecommendations) examRecommendations.value = "";
				showExamsForm();
			});
		}

		// btnSaveExamForm lo maneja firebase.js

		if (btnCancelExamForm) {
			btnCancelExamForm.addEventListener("click", showExamsList);
		}

		if (examsQuickSearch) {
			examsQuickSearch.addEventListener("input", applyExamsFilter);
		}

		if (btnToggleExamsAdvancedSearch && examsAdvancedSearch) {
			btnToggleExamsAdvancedSearch.addEventListener("click", function () {
				examsAdvancedSearch.classList.toggle("hidden");
			});
		}

		if (btnApplyExamsAdvancedSearch) {
			btnApplyExamsAdvancedSearch.addEventListener("click", applyExamsFilter);
		}

		if (btnClearExamsAdvancedSearch) {
			btnClearExamsAdvancedSearch.addEventListener("click", clearExamsFilters);
		}

		if (btnExportExamsExcel) {
			btnExportExamsExcel.addEventListener("click", function () {
				simulateExport("Excel de Exámenes Ocupacionales");
			});
		}

		if (btnExportExamsPdf) {
			btnExportExamsPdf.addEventListener("click", function () {
				simulateExport("PDF de Exámenes Ocupacionales");
			});
		}

		if (btnNewDotacion) {
			btnNewDotacion.addEventListener("click", function () {
				const dotacionForm = document.getElementById("dotacion-form") || document.getElementById("dotacion-form-view");
				dotacionForm?.removeAttribute("data-edit-id");
				const dotacionIdentification = document.getElementById("dotacion-identification");
				const dotacionFullname = document.getElementById("dotacion-fullname");
				const dotacionDeliveryDate = document.getElementById("dotacion-delivery-date");
				const dotacionGarment = document.getElementById("dotacion-garment");
				const dotacionSize = document.getElementById("dotacion-size");
				const dotacionObservations = document.getElementById("dotacion-observations");
				if (dotacionIdentification) dotacionIdentification.value = "";
				if (dotacionFullname) dotacionFullname.value = "";
				if (dotacionDeliveryDate) dotacionDeliveryDate.value = "";
				if (dotacionGarment) dotacionGarment.value = "";
				if (dotacionSize) dotacionSize.value = "";
				if (dotacionObservations) dotacionObservations.value = "";
				showDotacionForm();
			});
		}

		// btnSaveDotacionForm lo maneja firebase.js

		if (btnCancelDotacionForm) {
			btnCancelDotacionForm.addEventListener("click", showDotacionList);
		}

		if (dotacionQuickSearch) {
			dotacionQuickSearch.addEventListener("input", applyDotacionFilter);
		}

		if (btnToggleDotacionAdvancedSearch && dotacionAdvancedSearch) {
			btnToggleDotacionAdvancedSearch.addEventListener("click", function () {
				dotacionAdvancedSearch.classList.toggle("hidden");
			});
		}

		if (btnApplyDotacionAdvancedSearch) {
			btnApplyDotacionAdvancedSearch.addEventListener("click", applyDotacionFilter);
		}

		if (btnClearDotacionAdvancedSearch) {
			btnClearDotacionAdvancedSearch.addEventListener("click", clearDotacionFilters);
		}

		if (btnExportDotacionExcel) {
			btnExportDotacionExcel.addEventListener("click", function () {
				simulateExport("Excel de Dotación");
			});
		}

		if (btnExportDotacionPdf) {
			btnExportDotacionPdf.addEventListener("click", function () {
				simulateExport("PDF de Dotación");
			});
		}

		if (btnNewWorkhome) {
			btnNewWorkhome.addEventListener("click", showWorkhomeForm);
		}

		// btnSaveWorkhomeForm lo maneja firebase.js

		if (btnCancelWorkhomeForm) {
			btnCancelWorkhomeForm.addEventListener("click", showWorkhomeList);
		}

		if (workhomeQuickSearch) {
			workhomeQuickSearch.addEventListener("input", applyWorkhomeFilter);
		}

		if (btnToggleWorkhomeAdvancedSearch && workhomeAdvancedSearch) {
			btnToggleWorkhomeAdvancedSearch.addEventListener("click", function () {
				workhomeAdvancedSearch.classList.toggle("hidden");
			});
		}

		if (btnApplyWorkhomeAdvancedSearch) {
			btnApplyWorkhomeAdvancedSearch.addEventListener("click", applyWorkhomeFilter);
		}

		if (btnClearWorkhomeAdvancedSearch) {
			btnClearWorkhomeAdvancedSearch.addEventListener("click", clearWorkhomeFilters);
		}

		if (btnExportWorkhomeExcel) {
			btnExportWorkhomeExcel.addEventListener("click", function () {
				simulateExport("Excel de Trabajo en Casa");
			});
		}

		if (btnExportWorkhomePdf) {
			btnExportWorkhomePdf.addEventListener("click", function () {
				simulateExport("PDF de Trabajo en Casa");
			});
		}

		if (btnNewUser) {
			btnNewUser.addEventListener("click", showUsersForm);
		}

		// btnSaveUserForm lo maneja firebase.js

		if (btnCancelUserForm) {
			btnCancelUserForm.addEventListener("click", showUsersList);
		}

		if (usersQuickSearch) {
			usersQuickSearch.addEventListener("input", applyUsersFilter);
		}

		if (btnToggleUsersAdvancedSearch && usersAdvancedSearch) {
			btnToggleUsersAdvancedSearch.addEventListener("click", function () {
				usersAdvancedSearch.classList.toggle("hidden");
			});
		}

		if (btnApplyUsersAdvancedSearch) {
			btnApplyUsersAdvancedSearch.addEventListener("click", applyUsersFilter);
		}

		if (btnClearUsersAdvancedSearch) {
			btnClearUsersAdvancedSearch.addEventListener("click", clearUsersFilters);
		}

		if (btnExportUserExcel) {
			btnExportUserExcel.addEventListener("click", function () {
				simulateExport("Excel de Usuarios");
			});
		}

		if (btnExportUserPdf) {
			btnExportUserPdf.addEventListener("click", function () {
				simulateExport("PDF de Usuarios");
			});
		}

		document.addEventListener("click", function (event) {
			const editEmployeeButton = event.target.closest(".employee-edit-btn");
			if (editEmployeeButton) {
				const employeeId = editEmployeeButton.dataset.id;
				if (employeeId) {
					loadEmployeeForEdit(employeeId);
				} else {
					// Si el botón tiene data-id, es edición, si no, es nuevo
					const isEdit = !!editEmployeeButton.dataset.id;
					if (isEdit) {
						loadEmployeeForEdit(editEmployeeButton.dataset.id);
					} else {
						// Limpiar campos y mostrar formulario de nuevo
						document.getElementById("employee-form-title").textContent = "Formulario de registro: nuevo empleado";
						document.getElementById("employee-form").reset?.();
						document.getElementById("employee-identification").value = "";
						document.getElementById("employee-fullname").value = "";
						document.getElementById("employee-birthdate").value = "";
						document.getElementById("employee-gender").value = "";
						document.getElementById("employee-area").value = "";
						document.getElementById("employee-position").value = "";
						document.getElementById("employee-city").value = "";
						document.getElementById("employee-form").removeAttribute("data-edit-id");
						showEmployeesForm();
					}
				}
			}
			// Cargar datos de empleado en el formulario de edición
			async function loadEmployeeForEdit(employeeId) {
				// Mostrar el formulario de edición (usamos el mismo que para crear)
				showEmployeesForm();
				// Cambiar título
				document.getElementById("employee-form-title").textContent = "Editar empleado";
				// Limpiar primero
				document.getElementById("employee-form").reset?.();
				document.getElementById("employee-identification").value = "";
				document.getElementById("employee-fullname").value = "";
				document.getElementById("employee-birthdate").value = "";
				document.getElementById("employee-gender").value = "";
				document.getElementById("employee-area").value = "";
				document.getElementById("employee-position").value = "";
				document.getElementById("employee-city").value = "";

				// Buscar en Firestore usando las funciones importadas
				let data = null;
				try {
					if (typeof db !== 'undefined' && typeof doc !== 'undefined' && typeof getDoc !== 'undefined') {
						const docRef = doc(db, "empleados", employeeId);
						const snap = await getDoc(docRef);
						if (snap.exists()) {
							data = snap.data();
						}
					}
				} catch (e) {
					data = null;
				}
				// Si no se pudo obtener de Firestore, buscar en la tabla
				if (!data) {
					const row = document.querySelector(`#employees-table-body tr[data-id='${employeeId}']`);
					if (row) {
						const cells = row.querySelectorAll('td');
						data = {
							cedula: cells[0]?.textContent.trim() || "",
							nombre: cells[1]?.textContent.trim() || "",
							fechaCumpleanos: cells[2]?.textContent.trim() || "",
							estado: row.getAttribute('data-status') || "",
							ciudad: cells[4]?.textContent.trim() || "",
							area: "",
							cargo: "",
							genero: ""
						};
					}
				}
				if (data) {
					document.getElementById("employee-identification").value = data.cedula || "";
					document.getElementById("employee-fullname").value = data.nombre || "";
					document.getElementById("employee-birthdate").value = data.fechaCumpleanos || "";
					document.getElementById("employee-gender").value = data.genero || "";
					document.getElementById("employee-area").value = data.area || "";
					document.getElementById("employee-position").value = data.cargo || "";
					document.getElementById("employee-city").value = data.ciudad || "";
					document.getElementById("employee-form")?.setAttribute("data-edit-id", employeeId);
				} else {
					if (typeof toast === 'function') toast("No se pudo cargar la información del empleado.", "error");
				}
			}

			const deleteEmployeeButton = event.target.closest(".employee-delete-btn");
			if (deleteEmployeeButton) {
				const employeeName = deleteEmployeeButton.dataset.employeeName || "Empleado";
				const employeeId = deleteEmployeeButton.dataset.employeeId || "N/A";
				const employeeRow = deleteEmployeeButton.closest("tr");
				openEmployeeDeleteModal(employeeName, employeeId, employeeRow);
			}


			const editExamButton = event.target.closest(".exam-edit-btn");
			if (editExamButton) {
				const examId = editExamButton.dataset.id;
				if (examId) {
					loadExamForEdit(examId);
				} else {
					showExamsForm();
				}
			}

			async function loadExamForEdit(examId) {
				showExamsForm();
				// Limpiar
				document.getElementById("exam-form")?.reset?.();
				document.getElementById("exam-identification").value = "";
				document.getElementById("exam-fullname").value = "";
				document.getElementById("exam-realization-date").value = "";
				document.getElementById("exam-type").value = "";
				document.getElementById("exam-company").value = "";
				document.getElementById("exam-professional").value = "";
				document.getElementById("exam-recommendations").value = "";
				let data = null;
				try {
					if (typeof db !== 'undefined' && typeof doc !== 'undefined' && typeof getDoc !== 'undefined') {
						const docRef = doc(db, "examenes", examId);
						const snap = await getDoc(docRef);
						if (snap.exists()) {
							data = snap.data();
						}
					}
				} catch (e) { data = null; }
				if (!data) {
					const row = document.querySelector(`#exams-table-body tr[data-id='${examId}']`);
					if (row) {
						const cells = row.querySelectorAll('td');
						data = {
							cedula: cells[0]?.textContent.trim() || "",
							nombre: cells[1]?.textContent.trim() || "",
							fechaRealizacion: cells[2]?.textContent.trim() || "",
							tipo: cells[4]?.textContent.trim() || "",
							empresa: "",
							profesional: "",
							recomendaciones: ""
						};
					}
				}
				if (data) {
					document.getElementById("exam-identification").value = data.cedula || "";
					document.getElementById("exam-fullname").value = data.nombre || "";
					document.getElementById("exam-realization-date").value = data.fechaRealizacion || "";
					document.getElementById("exam-type").value = data.tipo || "";
					document.getElementById("exam-company").value = data.empresa || "";
					document.getElementById("exam-professional").value = data.profesional || "";
					document.getElementById("exam-recommendations").value = data.recomendaciones || "";
					const examForm = document.getElementById("exam-form") || document.getElementById("exams-form-view");
					examForm?.setAttribute("data-edit-id", examId);
				} else {
					if (typeof toast === 'function') toast("No se pudo cargar la información del examen.", "error");
				}
			}

			const deleteExamButton = event.target.closest(".exam-delete-btn");
			if (deleteExamButton) {
				const examName = deleteExamButton.dataset.examName || "Empleado";
				const examId = deleteExamButton.dataset.examId || "N/A";
				const examRow = deleteExamButton.closest("tr");
				openExamDeleteModal(examName, examId, examRow);
			}


			const editDotacionButton = event.target.closest(".dotacion-edit-btn");
			if (editDotacionButton) {
				const dotacionId = editDotacionButton.dataset.id;
				if (dotacionId) {
					loadDotacionForEdit(dotacionId);
				} else {
					showDotacionForm();
				}
			}

			async function loadDotacionForEdit(dotacionId) {
				showDotacionForm();
				const dotacionForm = document.getElementById("dotacion-form") || document.getElementById("dotacion-form-view");
				dotacionForm?.reset?.();
				document.getElementById("dotacion-identification").value = "";
				document.getElementById("dotacion-fullname").value = "";
				document.getElementById("dotacion-delivery-date").value = "";
				document.getElementById("dotacion-garment").value = "";
				document.getElementById("dotacion-size").value = "";
				document.getElementById("dotacion-observations").value = "";
				let data = null;
				try {
					if (typeof db !== 'undefined' && typeof doc !== 'undefined' && typeof getDoc !== 'undefined') {
						const docRef = doc(db, "dotacion", dotacionId);
						const snap = await getDoc(docRef);
						if (snap.exists()) {
							data = snap.data();
						}
					}
				} catch (e) { data = null; }
				if (!data) {
					const row = document.querySelector(`#dotacion-table-body tr[data-id='${dotacionId}']`);
					if (row) {
						const cells = row.querySelectorAll('td');
						data = {
							cedula: cells[0]?.textContent.trim() || "",
							nombre: cells[1]?.textContent.trim() || "",
							fechaEntrega: cells[2]?.textContent.trim() || "",
							prenda: cells[3]?.textContent.trim() || "",
							talla: cells[4]?.textContent.trim() || "",
							observaciones: cells[5]?.textContent.trim() || ""
						};
					}
				}
				if (data) {
					document.getElementById("dotacion-identification").value = data.cedula || "";
					document.getElementById("dotacion-fullname").value = data.nombre || "";
					document.getElementById("dotacion-delivery-date").value = data.fechaEntrega || "";
					document.getElementById("dotacion-garment").value = data.prenda || "";
					document.getElementById("dotacion-size").value = data.talla || "";
					document.getElementById("dotacion-observations").value = data.observaciones || "";
					dotacionForm?.setAttribute("data-edit-id", dotacionId);
				} else {
					if (typeof toast === 'function') toast("No se pudo cargar la información de la dotación.", "error");
				}
			}

			const deleteDotacionButton = event.target.closest(".dotacion-delete-btn");
			if (deleteDotacionButton) {
				const dotacionName = deleteDotacionButton.dataset.dotacionName || "Empleado";
				const dotacionId = deleteDotacionButton.dataset.dotacionId || "N/A";
				const dotacionRow = deleteDotacionButton.closest("tr");
				openDotacionDeleteModal(dotacionName, dotacionId, dotacionRow);
			}


			const editWorkhomeButton = event.target.closest(".workhome-edit-btn");
			if (editWorkhomeButton) {
				const workhomeId = editWorkhomeButton.dataset.id;
				if (workhomeId) {
					loadWorkhomeForEdit(workhomeId);
				} else {
					showWorkhomeForm();
				}
			}

			async function loadWorkhomeForEdit(workhomeId) {
				showWorkhomeForm();
				document.getElementById("workhome-form")?.reset?.();
				document.getElementById("workhome-identification").value = "";
				document.getElementById("workhome-fullname").value = "";
				document.getElementById("workhome-request-date").value = "";
				document.getElementById("workhome-motivo").value = "";
				let data = null;
				try {
					if (typeof db !== 'undefined' && typeof doc !== 'undefined' && typeof getDoc !== 'undefined') {
						const docRef = doc(db, "trabajo_casa", workhomeId);
						const snap = await getDoc(docRef);
						if (snap.exists()) {
							data = snap.data();
						}
					}
				} catch (e) { data = null; }
				if (!data) {
					const row = document.querySelector(`#workhome-table-body tr[data-id='${workhomeId}']`);
					if (row) {
						const cells = row.querySelectorAll('td');
						data = {
							cedula: cells[0]?.textContent.trim() || "",
							nombre: cells[1]?.textContent.trim() || "",
							fechaSolicitud: cells[2]?.textContent.trim() || "",
							motivo: cells[3]?.textContent.trim() || ""
						};
					}
				}
				if (data) {
					document.getElementById("workhome-identification").value = data.cedula || "";
					document.getElementById("workhome-fullname").value = data.nombre || "";
					document.getElementById("workhome-request-date").value = data.fechaSolicitud || "";
					document.getElementById("workhome-motivo").value = data.motivo || "";
					document.getElementById("workhome-form")?.setAttribute("data-edit-id", workhomeId);
				} else {
					if (typeof toast === 'function') toast("No se pudo cargar la información de la solicitud.", "error");
				}
			}

			const deleteWorkhomeButton = event.target.closest(".workhome-delete-btn");
			if (deleteWorkhomeButton) {
				const workhomeName = deleteWorkhomeButton.dataset.workhomeName || "Empleado";
				const workhomeId = deleteWorkhomeButton.dataset.workhomeId || "N/A";
				const workhomeRow = deleteWorkhomeButton.closest("tr");
				openWorkhomeDeleteModal(workhomeName, workhomeId, workhomeRow);
			}


			const editUserButton = event.target.closest(".user-edit-btn");
			if (editUserButton) {
				const userId = editUserButton.dataset.id;
				if (userId) {
					loadUserForEdit(userId);
				} else {
					showUsersForm();
				}
			}

			async function loadUserForEdit(userId) {
				showUsersForm();
				document.getElementById("user-form")?.reset?.();
				document.getElementById("user-email").value = "";
				document.getElementById("user-fullname").value = "";
				document.getElementById("user-status").value = "";
				document.getElementById("user-reg-date").value = "";
				let data = null;
				try {
					if (typeof db !== 'undefined' && typeof doc !== 'undefined' && typeof getDoc !== 'undefined') {
						const docRef = doc(db, "usuarios", userId);
						const snap = await getDoc(docRef);
						if (snap.exists()) {
							data = snap.data();
						}
					}
				} catch (e) { data = null; }
				if (!data) {
					const row = document.querySelector(`#users-table-body tr[data-id='${userId}']`);
					if (row) {
						const cells = row.querySelectorAll('td');
						data = {
							email: cells[0]?.textContent.trim() || "",
							nombre: cells[1]?.textContent.trim() || "",
							estado: row.getAttribute('data-status') || "",
							fechaRegistro: cells[3]?.textContent.trim() || ""
						};
					}
				}
				if (data) {
					document.getElementById("user-email").value = data.email || "";
					document.getElementById("user-fullname").value = data.nombre || "";
					document.getElementById("user-status").value = data.estado || "";
					document.getElementById("user-reg-date").value = data.fechaRegistro || "";
					document.getElementById("user-form")?.setAttribute("data-edit-id", userId);
				} else {
					if (typeof toast === 'function') toast("No se pudo cargar la información del usuario.", "error");
				}
			}

			const deleteUserButton = event.target.closest(".user-delete-btn");
			if (deleteUserButton) {
				const userName = deleteUserButton.dataset.userName || "Usuario";
				const userEmail = deleteUserButton.dataset.userEmail || "N/A";
				const userRow = deleteUserButton.closest("tr");
				openUserDeleteModal(userName, userEmail, userRow);
			}
		});

		if (btnCancelDeleteEmployee) {
			btnCancelDeleteEmployee.addEventListener("click", closeEmployeeDeleteModal);
		}

		if (btnConfirmDeleteEmployee) {
			btnConfirmDeleteEmployee.addEventListener("click", function () {
				closeEmployeeDeleteModal();
			});
		}

		if (btnCancelDeleteExam) {
			btnCancelDeleteExam.addEventListener("click", closeExamDeleteModal);
		}

		if (btnConfirmDeleteExam) {
			btnConfirmDeleteExam.addEventListener("click", function () {
				closeExamDeleteModal();
			});
		}

		if (btnCancelDeleteDotacion) {
			btnCancelDeleteDotacion.addEventListener("click", closeDotacionDeleteModal);
		}

		if (btnConfirmDeleteDotacion) {
			btnConfirmDeleteDotacion.addEventListener("click", function () {
				closeDotacionDeleteModal();
			});
		}

		if (btnCancelDeleteWorkhome) {
			btnCancelDeleteWorkhome.addEventListener("click", closeWorkhomeDeleteModal);
		}

		if (btnConfirmDeleteWorkhome) {
			btnConfirmDeleteWorkhome.addEventListener("click", function () {
				closeWorkhomeDeleteModal();
			});
		}

		if (btnCancelDeleteUser) {
			btnCancelDeleteUser.addEventListener("click", closeUserDeleteModal);
		}

		if (btnConfirmDeleteUser) {
			btnConfirmDeleteUser.addEventListener("click", function () {
				if (selectedUserRowToDelete) {
					selectedUserRowToDelete.remove();
					applyUsersFilter();
				}

				closeUserDeleteModal();
			});
		}

		if (employeeDeleteModal) {
			employeeDeleteModal.addEventListener("click", function (event) {
				if (event.target === employeeDeleteModal) {
					closeEmployeeDeleteModal();
				}
			});
		}

		if (examDeleteModal) {
			examDeleteModal.addEventListener("click", function (event) {
				if (event.target === examDeleteModal) {
					closeExamDeleteModal();
				}
			});
		}

		if (dotacionDeleteModal) {
			dotacionDeleteModal.addEventListener("click", function (event) {
				if (event.target === dotacionDeleteModal) {
					closeDotacionDeleteModal();
				}
			});
		}

		if (workhomeDeleteModal) {
			workhomeDeleteModal.addEventListener("click", function (event) {
				if (event.target === workhomeDeleteModal) {
					closeWorkhomeDeleteModal();
				}
			});
		}

		if (userDeleteModal) {
			userDeleteModal.addEventListener("click", function (event) {
				if (event.target === userDeleteModal) {
					closeUserDeleteModal();
				}
			});
		}

		// ⚠️ El logout es manejado por firebase.js (Firebase Authentication)

		window.addEventListener("resize", function () {
			if (!viewApp.classList.contains("hidden") && !document.getElementById("page-dashboard").classList.contains("hidden")) {
				drawHomeKpiChart();
			}
		});

		// ─── FUNCIONES EXPUESTAS GLOBALMENTE PARA FIREBASE ────────────────────
		window.ui = {
			showPage,
			showEmployeesList,
			showExamsList,
			showDotacionList,
			showWorkhomeList,
			showUsersList,
			closeEmployeeDeleteModal,
			closeExamDeleteModal,
			closeDotacionDeleteModal,
			closeWorkhomeDeleteModal,
			closeUserDeleteModal,
			drawHomeKpiChart,
			applyEmployeesFilter,
			applyExamsFilter,
			applyDotacionFilter,
			applyWorkhomeFilter,
			applyUsersFilter,
			getViewLogin: () => viewLogin,
			getViewApp: () => viewApp,
			getLoginForm: () => loginForm,
			getQuickModuleSelect: () => quickModuleSelect
		};
	})
