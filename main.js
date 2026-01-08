// Intersection Observer for scroll reveal animations
const observerOptions = {
    threshold: 0.25
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Tab switching logic for experience section
const experienceData = {
    eaglelion: {
        title: 'Senior DevOps Engineer',
        company: 'EagleLion System Technology',
        range: 'June 2025 - Present',
        duties: [
            'Architected and managed the CBE SuperApp Mobile Banking platform on enterprise OpenShift clusters.',
            'Orchestrated 30+ Golang microservices using gRPC and GitOps-driven deployment with ArgoCD.',
            'Designed the Connect Ethiopia Remittance Solution with 10+ Node.js microservices and automated Jenkins pipelines.',
            'Implemented centralized secrets management with HashiCorp Vault and full-stack observability with OpenTelemetry and ELK/Grafana stacks.'
        ]
    },
    ien: {
        title: 'Cloud Deployment Engineer II',
        company: 'IE Network Solutions',
        range: 'April 2024 - June 2025',
        duties: [
            'Led the implementation of Dell VxRail HCI for the Ministry of Revenues, enhancing infrastructure scalability.',
            'Deployed hybrid cloud solutions and disaster recovery workflows with VMware SRM and Veeam.',
            'Configured storage and backup solutions for Ethiopian Pharmaceutical Supply Service using Dell Unity and Unity XT.',
            'Managed Odoo ERP deployments on Azure VMs for Bereka-POS using Docker.'
        ]
    },
    edge: {
        title: 'System Engineer (Presales)',
        company: 'Edge Communication',
        range: 'May 2023 - April 2024',
        duties: [
            'Developed HLD/LLD technical proposals and BOQs for complex datacenter and virtualization projects.',
            'Conducted successful POCs for enterprise clients, including HCIs and cloud migrations.',
            'Designed high-availability storage and virtualization architectures for national-scale energy and telecom projects.'
        ]
    }
};

const tabBtns = document.querySelectorAll('.tab-btn');
const tabContent = document.querySelector('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        tabBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        // Update content
        const data = experienceData[btn.dataset.tab];
        tabContent.innerHTML = `
      <h3>${data.title} <span class="text-accent">@ ${data.company.split(' ')[0]}</span></h3>
      <p class="range">${data.range}</p>
      <ul class="skill-list" style="grid-template-columns: 1fr;">
        ${data.duties.map(duty => `<li>${duty}</li>`).join('')}
      </ul>
    `;
    });
});

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.style.boxShadow = 'none';
        header.style.height = 'var(--nav-height)';
    } else {
        header.style.boxShadow = '0 10px 30px -10px rgba(2, 12, 27, 0.7)';
        header.style.height = 'var(--nav-scroll-height)';
    }

    lastScroll = currentScroll;
});
