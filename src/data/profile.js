const profile = {
  identity: {
    name: 'Prashant Patil',
    location: 'Pune, India',
    phone: '+91 93730 34327',
    email: 'prashant.patil25@outlook.com',
    linkedin: 'https://in.linkedin.com/in/prashant-patil-189990202',
    github: 'https://github.com/oneupon2',
  },
  summary:
    'DevOps Engineer with 3+ years of fintech experience at Nasdaq, building CI/CD pipelines, ' +
    'automating infrastructure with Terraform, and running containerized, cloud-native workloads ' +
    'on AWS and Kubernetes. Migrated 10+ environments from OCI-Exadata to AWS and resolved critical ' +
    'production issues for global banking clients through root cause analysis. Certified Kubernetes ' +
    'and Cloud Native Associate (KCNA), with Professional-level certification in the Nasdaq AxiomSL ' +
    'regulatory reporting platform.',
  // Seven groups: one per vertex of the hero wheel. `id` is the anchor and the kubectl namespace.
  skillGroups: [
    {
      id: 'cloud',
      category: 'Cloud',
      skills: ['EC2', 'ECS', 'Lambda', 'Auto Scaling', 'S3', 'RDS', 'DynamoDB', 'IAM', 'CloudWatch', 'IMDS', 'Oracle Cloud (OCI) Exadata', 'Cloud migration'],
    },
    { id: 'containers', category: 'Containers', skills: ['Docker', 'Kubernetes'] },
    {
      id: 'cicd',
      category: 'CI/CD & IaC',
      skills: ['Terraform', 'Jenkins', 'GitLab CI/CD', 'GitHub Actions', 'Git'],
    },
    {
      id: 'observability',
      category: 'Observability',
      skills: ['Datadog', 'Splunk', 'Grafana', 'Amazon CloudWatch', 'Logging and alerting', 'Root cause analysis'],
    },
    { id: 'scripting', category: 'Scripting', skills: ['Python', 'Bash', 'Linux'] },
    { id: 'databases', category: 'Databases', skills: ['PostgreSQL', 'Oracle', 'Amazon RDS', 'DynamoDB'] },
    {
      id: 'tools',
      category: 'Tools & domain',
      skills: ['Jira', 'Confluence', 'ServiceNow', 'Salesforce', 'Fintech', 'Regulatory reporting (Nasdaq AxiomSL)'],
    },
  ],
  experience: [
    {
      company: 'Nasdaq',
      role: 'DevOps Engineer',
      dates: 'Aug 2023 – Present',
      location: 'Pune, India',
      bullets: [
        'Migrated 10+ environments from OCI-Exadata to AWS in the AWS@Exadata cloud migration, coordinating cutover activities across teams to minimize downtime and ensure business continuity.',
        'Automated provisioning and configuration of AWS resources with Terraform (Infrastructure as Code), replacing manual setup and improving platform stability and release velocity.',
        'Deployed containerized, cloud-native applications with Docker and Kubernetes, standardizing builds across dev, test, and production and improving high availability and fault tolerance.',
        'Administered AWS infrastructure (EC2, ECS, S3, RDS, DynamoDB, IAM, CloudWatch) supporting CI/CD pipelines and production monitoring; maintained CI/CD runbooks in Confluence.',
      ],
    },
    {
      company: 'Adenza (now part of Nasdaq)',
      role: 'Cloud Intern',
      dates: 'Jan 2023 – Aug 2023',
      location: 'Pune, India',
      bullets: [
        'Automated deployments and environment provisioning with Jenkins, streamlining CI/CD build and release processes for client environments.',
        'Monitored system performance and infrastructure health with Datadog, Splunk, and Grafana, improving observability and troubleshooting.',
        'Managed and optimized PostgreSQL and Oracle databases, ensuring data integrity and performance.',
        'Resolved client issues through Jira, Salesforce, and ServiceNow, improving client satisfaction and operational efficiency.',
      ],
    },
  ],
  incidents: [
    {
      id: 'oracle-wallet',
      title: 'Oracle wallet format broke older clients',
      symptom: 'A critical wallet compatibility failure put a customer migration cluster at risk.',
      cause: 'Outdated Oracle client libraries could not parse the modern Exadata wallet format.',
      fix: 'Issued a legacy -compat_v11 wallet instead of a risky library upgrade. The cluster stayed available.',
    },
    {
      id: 's3-proxy',
      title: 'S3 unreachable for two international banks',
      symptom: 'S3 connections failed after the S3 utility moved from AWS SDK v1 to v2.',
      cause: 'HTTP/HTTPS proxy settings were missing behind the clients\u2019 corporate proxies.',
      fix: 'Diagnosed and corrected the proxy configuration on live client calls.',
    },
    {
      id: 'imds-throttling',
      title: 'ECS workflows failing under metadata throttling',
      symptom: 'Workflows failed on Amazon ECS.',
      cause: 'Requests to the AWS Instance Metadata Service were being throttled.',
      fix: 'Tracked the ENA linklocal_allowance_exceeded metric and raised the timeout parameters.',
    },
  ],
  certifications: [
    { id: 'kcna', name: 'Kubernetes and Cloud Native Associate (KCNA)', issuer: 'Linux Foundation', date: 'Oct 2026', credential: 'LF-su9cdfcz4e' },
    { id: 'axiomsl-professional', name: 'Nasdaq AxiomSL Technical Certification, Professional', issuer: 'Nasdaq', date: 'Sep 2026' },
    { id: 'axiomsl-associate', name: 'Nasdaq AxiomSL Technical Certification, Associate', issuer: 'Nasdaq', date: 'Mar 2025' },
    { id: 'terraform-associate', name: 'HashiCorp Certified: Terraform Associate', issuer: 'HashiCorp', date: 'In progress' },
  ],
  certificationsVerifyUrl: 'https://www.linkedin.com/in/prashant-patil-189990202/details/certifications/',
  education: [
    { degree: 'M.Sc. in Computer Science', school: 'MIT World Peace University, Pune', date: 'July 2023', percentage: '92%' },
    { degree: 'B.Sc. in Computer Science', school: 'MIT World Peace University, Pune', date: 'June 2021', percentage: '87%' },
  ],
  projects: [
    {
      id: 'jpmc-forage',
      name: 'JPMorgan Chase Software Engineering Job Simulation',
      description:
        'Forage job simulation (Jan 2026): completed practical tasks in project setup, Kafka integration, ' +
        'H2 database integration, and REST API integration and controllers.',
      tech: ['Kafka', 'H2 Database', 'REST APIs'],
      link: { label: 'View GitHub profile', url: 'https://github.com/oneupon2' },
    },
    {
      id: 'anurup-collections',
      name: 'Anurup Collections',
      description:
        'A full-stack e-commerce site built with Spring Boot and React: Google Sign-In for customers, ' +
        'Razorpay payment integration, and an admin panel for order and catalog management. Deployed and live.',
      tech: ['Spring Boot', 'React', 'PostgreSQL/H2', 'Razorpay', 'Google OAuth'],
      link: { label: 'View live site', url: 'https://anurup-collections-2026.vercel.app' },
    },
    {
      id: 'sasta-olx',
      name: 'Sasta OLX',
      description:
        'An OLX-style marketplace academic project built with Angular: product browsing, posting, and purchase ' +
        'flows, Firebase authentication, and a custom carousel built with Angular directives.',
      tech: ['Angular', 'Firebase'],
      link: { label: 'View GitHub profile', url: 'https://github.com/oneupon2' },
    },
    {
      id: 'medical-image-classification',
      name: 'Medical Image Classification (CNN)',
      description:
        'A research project on pneumonia detection from chest X-ray images using a ResNet V2-based ' +
        'convolutional neural network. Authored an accompanying research paper (Feb-May 2023).',
      tech: ['Python', 'Machine Learning', 'ResNet V2'],
      link: { label: 'View GitHub profile', url: 'https://github.com/oneupon2' },
    },
  ],
}

export default profile
