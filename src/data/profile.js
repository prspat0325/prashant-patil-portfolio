const profile = {
  identity: {
    name: 'Prashant Patil',
    location: 'Pune, India',
    phone: '+91 93730 34327',
    email: 'prashant.patil25@outlook.com',
    linkedin: 'https://www.linkedin.com/in/prashant-patil-189990202',
    github: 'https://github.com/prspat0325',
  },
  summary:
    'CKA and KCSA certified DevOps Engineer with 3+ years in regulated fintech at Nasdaq, delivering ' +
    'CI/CD pipelines, Kubernetes workloads and Terraform-managed AWS infrastructure for global banking ' +
    'clients. Migrated 10+ environments from OCI-Exadata to AWS and drove root cause analysis on ' +
    'critical production issues in Agile teams.',
  headline: 'CKA-certified DevOps Engineer for Kubernetes, AWS and Terraform',
  lede: [
    'I’m Prashant, with 3+ years in regulated fintech at Nasdaq.',
    'I deliver CI/CD pipelines, Kubernetes workloads and Terraform-managed AWS infrastructure for global banking clients, and have migrated 10+ environments from OCI-Exadata to AWS.',
  ],
  figures: [
    { value: '3+', label: 'years in fintech' },
    { value: '10+', label: 'environments migrated' },
    { value: '6', label: 'certifications' },
  ],
  certifiedIn: 'Kubernetes (CKA, KCSA, KCNA), Terraform',
  worksWith: 'AWS, Kubernetes, Terraform, Helm, Argo CD, Jenkins',
  resume: '/resume-prashant-patil.pdf',
  skillGroups: [
    {
      id: 'cloud',
      category: 'Cloud & IaC',
      skills: ['AWS', 'EC2', 'ECS', 'S3', 'RDS', 'DynamoDB', 'IAM', 'VPC', 'ELB', 'Auto Scaling', 'Route 53', 'Lambda', 'Terraform', 'OCI'],
    },
    {
      id: 'kubernetes',
      category: 'Kubernetes & Containers',
      skills: ['Kubernetes', 'Docker', 'Helm', 'Kustomize', 'Argo CD (GitOps)', 'Microservices', 'Kafka'],
    },
    {
      id: 'cicd',
      category: 'CI/CD',
      skills: ['Jenkins', 'GitLab CI/CD', 'Maven', 'Git', 'Continuous Delivery', 'Release & Deployment Automation'],
    },
    { id: 'security', category: 'Security', skills: ['Kubernetes RBAC', 'Network Policies', 'IAM', 'TLS', 'SBOMs'] },
    { id: 'observability', category: 'Observability', skills: ['Datadog', 'Splunk', 'Grafana', 'CloudWatch'] },
    {
      id: 'scripting',
      category: 'Scripting & Data',
      skills: ['Bash/Shell', 'YAML', 'Linux', 'HTTP/HTTPS', 'Proxy Configuration', 'PostgreSQL', 'DynamoDB'],
    },
    {
      id: 'practices',
      category: 'Ways of Working',
      skills: ['Agile', 'Incident Management', 'Root Cause Analysis', 'Jira', 'Confluence', 'ServiceNow', 'Fintech (AxiomSL)'],
    },
  ],
  experience: [
    {
      company: 'Nasdaq',
      role: 'DevOps Engineer',
      dates: 'Aug 2023 – Present',
      location: 'Pune, India',
      // The resume's three root-cause bullets are shown separately, in `incidents`.
      bullets: [
        'Migrated 10+ environments from OCI-Exadata to AWS (AWS@Exadata), coordinating cutovers with minimal downtime.',
        'Deployed and scaled Spring and Kafka microservices on Kubernetes, managing container lifecycles end to end.',
        'Automated deployments with Jenkins pipelines and streamlined Maven and Docker builds for faster, repeatable releases.',
        'Built reusable Helm charts and Kustomize overlays, cutting repetitive Kubernetes YAML across services.',
        'Implemented GitOps with Argo CD for faster, more reliable delivery and quick rollbacks during troubleshooting.',
        'Automated rollout of the latest Docker images to production; created SBOMs to track dependencies and obsolescence.',
        'Troubleshot issues in Kubernetes workloads and demonstrated deployment workflows to engineering teams.',
        'Automated AWS resource provisioning with Terraform, replacing manual setup and improving release velocity.',
      ],
    },
    {
      company: 'Adenza (now part of Nasdaq)',
      role: 'Cloud Intern',
      dates: 'Jan 2023 – Aug 2023',
      location: 'Pune, India',
      bullets: [
        'Automated deployments and environment provisioning with Jenkins, streamlining CI/CD build and release processes.',
        'Monitored system performance and infrastructure health with Datadog, Splunk, and Grafana.',
        'Managed and optimized PostgreSQL and Oracle databases for data integrity and performance.',
      ],
    },
  ],
  incidents: [
    {
      id: 'oracle-wallet',
      title: 'Critical Oracle wallet compatibility failure',
      symptom: 'RDS Oracle SE connections were crashing.',
      cause: 'Old client libraries could not read the new Exadata wallet format.',
      fix: 'Switched to a legacy-format wallet (\u2011compat_v11).',
    },
    {
      id: 's3-proxy',
      title: 'S3 connectivity failures for two major international banking clients',
      symptom: 'S3 connections failed after the AWS SDK v1 to v2 upgrade.',
      cause: 'HTTP/HTTPS proxy settings were missing.',
      fix: 'Diagnosed the missing settings on live client calls and restored connectivity.',
    },
    {
      id: 'imds-throttling',
      title: 'Amazon ECS failures from AWS IMDS throttling',
      symptom: 'Amazon ECS was hitting failures.',
      cause: 'Requests to the AWS Instance Metadata Service (IMDS) were being throttled.',
      fix: 'Tracked the linklocal_allowance_exceeded metric and tuned timeouts.',
    },
  ],
  certifications: [
    { id: 'cka', name: 'Certified Kubernetes Administrator (CKA)', issuer: 'The Linux Foundation', date: 'Dec 2026' },
    { id: 'kcsa', name: 'Kubernetes and Cloud Security Associate (KCSA)', issuer: 'The Linux Foundation', date: 'Dec 2026' },
    { id: 'dp-700', name: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)', issuer: 'Microsoft', date: 'Nov 2026' },
    { id: 'terraform-associate', name: 'HashiCorp Certified: Terraform Associate (004)', issuer: 'HashiCorp', date: 'Oct 2026' },
    { id: 'kcna', name: 'Kubernetes and Cloud Native Associate (KCNA)', issuer: 'The Linux Foundation', date: 'Oct 2026' },
    { id: 'axiomsl-professional', name: 'Nasdaq AxiomSL Technical Certification - Professional', issuer: 'Nasdaq', date: 'Sep 2026' },
  ],
  certificationsVerifyUrl: 'https://www.linkedin.com/in/prashant-patil-189990202/details/certifications/',
  education: [
    { degree: 'Master of Science (M.Sc.) in Computer Science', school: 'MIT World Peace University, Pune', date: 'July 2023', percentage: '92%' },
    { degree: 'Bachelor of Science (B.Sc.) in Computer Science', school: 'MIT World Peace University, Pune', date: 'June 2021', percentage: '87%' },
  ],
  // `link` is optional.
  projects: [
    {
      id: 'project-atlas',
      name: 'Project Atlas: Phone-to-PC Remote Control and Command Center',
      dates: 'Personal Project, Sep 2026 – Present',
      bullets: [
        'Turns a phone into a real-time remote for Windows and Mac: touchpad, keyboard, game pad, live monitoring, file sync.',
        'Designed a security layer (QR pairing, self-issued HTTPS CA, one-time codes); shipped Android and iOS apps.',
        'Built with Claude as an AI pair programmer via agent-driven development, CLAUDE.md and custom UI-audit skills.',
      ],
      tech: ['Node.js', 'Express', 'Socket.IO', 'JavaScript', 'PWA', 'Kotlin (Android)', 'Swift (iOS)', 'TLS/node-forge', 'Claude'],
    },
    {
      id: 'winggrid',
      name: 'WingGrid: Food Ordering & Restaurant Management',
      dates: 'Dec 2026',
      bullets: [
        'Live ordering site for a local wings delivery business: menu, cart, delivery check, order tracking, reviews, 3 languages.',
        'Admin panel for live orders, GST billing with PDF bills, staff wages, profit reports and a kitchen prep planner.',
        'Serverless on Vercel; secured with TOTP 2FA, scrypt hashing, rate limiting, strict CSP and security headers.',
      ],
      tech: ['Node.js', 'Express', 'JavaScript', 'SQLite/Turso', 'Vercel (Serverless, Blob Storage)', 'Claude'],
      link: { label: 'Visit winggrid.vercel.app', url: 'https://winggrid.vercel.app' },
    },
  ],
}

export default profile
