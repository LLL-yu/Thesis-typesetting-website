// 模块切换功能
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    const moduleContents = document.querySelectorAll('.module-content');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // 移除所有active类
            navItems.forEach(nav => nav.classList.remove('active'));
            moduleContents.forEach(content => content.classList.remove('active'));

            // 添加active类到当前项
            this.classList.add('active');

            // 显示对应的模块内容
            const moduleId = this.getAttribute('data-module');
            document.getElementById(moduleId).classList.add('active');
        });
    });

    // 模态框控制
    const newProjectBtn = document.getElementById('newProjectBtn');
    const newProjectBtn2 = document.getElementById('newProjectBtn2');
    const uploadBtn = document.getElementById('uploadBtn');
    const newProjectModal = document.getElementById('newProjectModal');
    const uploadModal = document.getElementById('uploadModal');
    const closeButtons = document.querySelectorAll('.close-modal');

    // 打开新建项目模态框
    newProjectBtn.addEventListener('click', function() {
        newProjectModal.style.display = 'flex';
    });

    newProjectBtn2.addEventListener('click', function() {
        newProjectModal.style.display = 'flex';
    });

    // 打开上传论文模态框
    uploadBtn.addEventListener('click', function() {
        uploadModal.style.display = 'flex';
    });

    // 关闭模态框
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            newProjectModal.style.display = 'none';
            uploadModal.style.display = 'none';
        });
    });

    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        if (event.target === newProjectModal) {
            newProjectModal.style.display = 'none';
        }
        if (event.target === uploadModal) {
            uploadModal.style.display = 'none';
        }
    });

    // 初始化图表
    initializeCharts();
});

// 初始化图表
function initializeCharts() {
    // 项目状态图表
    const projectsCtx = document.getElementById('projectsChart').getContext('2d');
    const projectsChart = new Chart(projectsCtx, {
        type: 'doughnut',
        data: {
            labels: ['已完成', '进行中', '待审核', '草稿'],
            datasets: [{
                data: [8, 3, 1, 2],
                backgroundColor: [
                    '#28a745',
                    '#007bff',
                    '#ffc107',
                    '#6c757d'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    // 模板使用图表
    const templatesCtx = document.getElementById('templatesChart').getContext('2d');
    const templatesChart = new Chart(templatesCtx, {
        type: 'bar',
        data: {
            labels: ['计算机系', '经管学院', '电子系', '材料学院', '人文学院'],
            datasets: [{
                label: '模板使用次数',
                data: [1243, 892, 756, 623, 512],
                backgroundColor: '#7F007F'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // 使用趋势图表
    const usageCtx = document.getElementById('usageChart').getContext('2d');
    const usageChart = new Chart(usageCtx, {
        type: 'line',
        data: {
            labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
            datasets: [{
                label: '排版次数',
                data: [320, 450, 380, 520, 610, 730],
                borderColor: '#7F007F',
                backgroundColor: 'rgba(127, 0, 127, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // 学院分布图表
    const collegeCtx = document.getElementById('collegeChart').getContext('2d');
    const collegeChart = new Chart(collegeCtx, {
        type: 'pie',
        data: {
            labels: ['计算机系', '电子系', '经管学院', '材料学院', '其他'],
            datasets: [{
                data: [35, 20, 18, 12, 15],
                backgroundColor: [
                    '#7F007F',
                    '#9F2F9F',
                    '#B300B3',
                    '#4A0072',
                    '#5F005F'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}