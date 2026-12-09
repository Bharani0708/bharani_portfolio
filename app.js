(function () {
  'use strict';

  var PROJECTS = {
    'three-tier-aws': {
      kicker: 'PROJECT // 01',
      title: 'Three-Tier AWS Architecture with Load Balancer',
      tags: ['AWS EC2', 'Application Load Balancer', 'VPC', 'Amazon RDS', 'S3', 'Nginx', 'Linux'],
      overview: 'Deployed a scalable, secure, and highly available three-tier web application architecture on AWS with separate presentation, application, and database layers.',
      diagramSvg: [
        '<svg viewBox="0 0 680 220" class="arch-svg" role="img" aria-label="Three-Tier AWS Architecture diagram">',
        '  <rect x="8" y="10" width="664" height="200" rx="12" fill="#FFFBF7" stroke="#FF6B00" stroke-opacity="0.55" stroke-dasharray="6 4" stroke-width="1.5" />',
        '  <text x="24" y="34" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">AWS VPC &bull; SECURITY GROUP ISOLATION</text>',
        '  <rect x="24" y="56" width="170" height="126" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="109" y="82" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">TIER 1 &bull; PRESENTATION</text>',
        '  <text x="109" y="108" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Application Load</text>',
        '  <text x="109" y="126" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Balancer (ALB)</text>',
        '  <rect x="44" y="142" width="130" height="24" rx="5" fill="#FFF3E8" stroke="#FF6B00" stroke-opacity="0.5" />',
        '  <text x="109" y="158" text-anchor="middle" fill="#9A3412" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">SG: Web Ingress</text>',
        '  <line x1="194" y1="119" x2="236" y2="119" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="236,114 245,119 236,124" fill="#FF6B00" />',
        '  <rect x="246" y="56" width="188" height="126" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="340" y="82" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">TIER 2 &bull; APPLICATION</text>',
        '  <text x="340" y="108" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">EC2 Instances</text>',
        '  <text x="340" y="126" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="12" font-weight="600">Linux + Nginx</text>',
        '  <rect x="270" y="142" width="140" height="24" rx="5" fill="#FFF3E8" stroke="#FF6B00" stroke-opacity="0.5" />',
        '  <text x="340" y="158" text-anchor="middle" fill="#9A3412" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">SG: From ALB Only</text>',
        '  <line x1="434" y1="92" x2="476" y2="92" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="476,87 485,92 476,97" fill="#FF6B00" />',
        '  <line x1="434" y1="152" x2="476" y2="152" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="476,147 485,152 476,157" fill="#FF6B00" />',
        '  <rect x="486" y="56" width="166" height="68" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="569" y="80" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">TIER 3 &bull; DATABASE</text>',
        '  <text x="569" y="104" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Amazon RDS</text>',
        '  <rect x="486" y="134" width="166" height="48" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="569" y="154" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">STORAGE</text>',
        '  <text x="569" y="172" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="12" font-weight="700">Amazon S3</text>',
        '</svg>'
      ].join(''),
      configured: [
        'Provisioned an AWS VPC to separate the presentation, application, and database layers.',
        'Configured an Application Load Balancer to distribute incoming web traffic across EC2 instances.',
        'Configured Linux-based EC2 instances with Nginx for the application layer and Amazon S3 for storage.',
        'Set up Amazon RDS and applied Security Groups for secure, isolated application-to-database communication.'
      ],
      verification: [
        'Verified traffic routing from the Application Load Balancer to the EC2 application instances.',
        'Confirmed Security Group rules allow application-to-RDS connectivity while isolating the database tier.'
      ]
    },
    'cicd-pipeline': {
      kicker: 'PROJECT // 02',
      title: 'Cloud & DevOps CI/CD Pipeline',
      tags: ['AWS', 'Git', 'GitHub', 'Jenkins', 'Docker', 'Linux', 'Nginx'],
      overview: 'Developed a CI/CD pipeline to automate application build, testing, containerization, and deployment processes by integrating GitHub, Jenkins, and Docker.',
      diagramSvg: [
        '<svg viewBox="0 0 680 170" class="arch-svg" role="img" aria-label="Jenkins and Docker CI/CD Pipeline diagram">',
        '  <rect x="8" y="10" width="664" height="150" rx="12" fill="#FFFBF7" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="24" y="34" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">CI/CD PIPELINE WORKFLOW</text>',
        '  <rect x="24" y="54" width="132" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="90" y="82" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">01. SOURCE</text>',
        '  <text x="90" y="108" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Git &amp; GitHub</text>',
        '  <line x1="156" y1="94" x2="184" y2="94" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="184,89 193,94 184,99" fill="#FF6B00" />',
        '  <rect x="194" y="54" width="136" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="262" y="82" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">02. BUILD &amp; TEST</text>',
        '  <text x="262" y="108" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Jenkins</text>',
        '  <line x1="330" y1="94" x2="358" y2="94" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="358,89 367,94 358,99" fill="#FF6B00" />',
        '  <rect x="368" y="54" width="136" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="436" y="82" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">03. CONTAINERIZE</text>',
        '  <text x="436" y="108" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Docker</text>',
        '  <line x1="504" y1="94" x2="532" y2="94" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="532,89 541,94 532,99" fill="#FF6B00" />',
        '  <rect x="542" y="54" width="110" height="80" rx="8" fill="#FFF3E8" stroke="#FF6B00" stroke-width="1.5" />',
        '  <text x="597" y="82" text-anchor="middle" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">04. DEPLOY</text>',
        '  <text x="597" y="106" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="12" font-weight="700">AWS + Nginx</text>',
        '</svg>'
      ].join(''),
      configured: [
        'Integrated Git and GitHub source repositories with Jenkins to trigger automated pipeline runs.',
        'Configured Jenkins build and testing stages to validate code changes before packaging.',
        'Containerized the application using Docker to standardize runtime environments.',
        'Automated deployment onto AWS Linux infrastructure served with Nginx.'
      ],
      verification: [
        'Verified automated execution of build, test, and containerization stages in Jenkins.',
        'Confirmed streamlined application delivery from GitHub commits to deployed containers.'
      ]
    },
    'lambda-cost': {
      kicker: 'PROJECT // 03',
      title: 'AWS Lambda-Based Cost Optimization',
      tags: ['AWS Lambda', 'Amazon S3', 'Amazon CloudWatch', 'Python', 'AWS IAM'],
      overview: 'Developed a serverless solution using AWS Lambda and event-driven automation to optimize resource utilization and reduce operational costs.',
      diagramSvg: [
        '<svg viewBox="0 0 680 190" class="arch-svg" role="img" aria-label="AWS Lambda Cost Optimization architecture diagram">',
        '  <rect x="8" y="10" width="664" height="170" rx="12" fill="#FFFBF7" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="24" y="34" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SERVERLESS EVENT-DRIVEN AUTOMATION</text>',
        '  <rect x="24" y="56" width="154" height="90" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="101" y="86" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">TRIGGER</text>',
        '  <text x="101" y="110" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Event-Driven</text>',
        '  <text x="101" y="128" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">AWS IAM Role</text>',
        '  <line x1="178" y1="101" x2="224" y2="101" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="224,96 233,101 224,106" fill="#FF6B00" />',
        '  <rect x="234" y="56" width="176" height="90" rx="8" fill="#FFF3E8" stroke="#FF6B00" stroke-width="1.5" />',
        '  <text x="322" y="86" text-anchor="middle" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">SERVERLESS COMPUTE</text>',
        '  <text x="322" y="110" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">AWS Lambda</text>',
        '  <text x="322" y="128" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Python Automation</text>',
        '  <line x1="410" y1="84" x2="458" y2="74" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="457,69 467,72 459,79" fill="#FF6B00" />',
        '  <line x1="410" y1="118" x2="458" y2="128" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="459,123 467,130 457,133" fill="#FF6B00" />',
        '  <rect x="468" y="48" width="184" height="48" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="560" y="77" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Amazon S3</text>',
        '  <rect x="468" y="108" width="184" height="52" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="560" y="129" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">MONITORING</text>',
        '  <text x="560" y="147" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="12" font-weight="700">Amazon CloudWatch</text>',
        '</svg>'
      ].join(''),
      configured: [
        'Developed a Python-based serverless automation function using AWS Lambda.',
        'Configured event-driven automation and AWS IAM permissions for resource optimization.',
        'Integrated Amazon S3 within the serverless workflow.',
        'Configured Amazon CloudWatch to monitor Lambda executions, errors, and performance.'
      ],
      verification: [
        'Tracked Lambda executions, errors, and performance metrics in Amazon CloudWatch.',
        'Confirmed event-driven execution for efficient resource management.'
      ]
    },
    'ec2-rds-migration': {
      kicker: 'PROJECT // 04',
      title: 'EC2 to RDS Database Migration',
      tags: ['AWS EC2', 'Amazon RDS', 'AWS DMS', 'MySQL', 'VPC', 'Linux', 'Security Groups'],
      overview: 'Migrated a MySQL database from an EC2-hosted environment to Amazon RDS using AWS Database Migration Service (DMS) with proper database, VPC, and Security Group configuration.',
      diagramSvg: [
        '<svg viewBox="0 0 680 170" class="arch-svg" role="img" aria-label="EC2 to RDS Database Migration workflow">',
        '  <rect x="8" y="10" width="664" height="150" rx="12" fill="#FFFBF7" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="24" y="34" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SIMILAR-ENGINE DATABASE MIGRATION</text>',
        '  <rect x="24" y="54" width="176" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="112" y="82" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">SOURCE</text>',
        '  <text x="112" y="106" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">EC2-Hosted MySQL</text>',
        '  <line x1="200" y1="94" x2="246" y2="94" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="246,89 255,94 246,99" fill="#FF6B00" />',
        '  <rect x="256" y="54" width="168" height="80" rx="8" fill="#FFF3E8" stroke="#FF6B00" stroke-width="1.5" />',
        '  <text x="340" y="82" text-anchor="middle" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">MIGRATION SERVICE</text>',
        '  <text x="340" y="106" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">AWS DMS</text>',
        '  <line x1="424" y1="94" x2="470" y2="94" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="470,89 479,94 470,99" fill="#FF6B00" />',
        '  <rect x="480" y="54" width="172" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="566" y="82" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">TARGET (VPC + SG)</text>',
        '  <text x="566" y="106" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Amazon RDS (MySQL)</text>',
        '</svg>'
      ].join(''),
      configured: [
        'Configured the target Amazon RDS MySQL instance with proper database settings.',
        'Migrated the MySQL database of similar engines from EC2 to Amazon RDS using AWS DMS.',
        'Configured VPC networking, Security Groups, and database connectivity for secure application-to-database communication.'
      ],
      verification: [
        'Verified database migration completion between the EC2-hosted MySQL source and Amazon RDS target.',
        'Confirmed secure application-to-database connectivity through configured VPC and Security Group rules.'
      ]
    },
    'onprem-migration': {
      kicker: 'PROJECT // 05',
      title: 'On-Premises Application Migration to Cloud',
      tags: ['AWS EC2', 'VPC', 'S3', 'RDS', 'Linux', 'Nginx', 'MySQL'],
      overview: 'Migrated an on-premises application environment to AWS Cloud by configuring compute, storage, networking, and database services.',
      diagramSvg: [
        '<svg viewBox="0 0 680 180" class="arch-svg" role="img" aria-label="On-Premises Application Migration to AWS diagram">',
        '  <rect x="8" y="10" width="664" height="160" rx="12" fill="#FFFBF7" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="24" y="34" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">CLOUD MIGRATION ARCHITECTURE</text>',
        '  <rect x="24" y="56" width="174" height="90" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="111" y="86" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">SOURCE</text>',
        '  <text x="111" y="110" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">On-Premises</text>',
        '  <text x="111" y="128" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Application + MySQL</text>',
        '  <line x1="198" y1="101" x2="254" y2="101" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="254,96 263,101 254,106" fill="#FF6B00" />',
        '  <rect x="264" y="44" width="388" height="114" rx="10" fill="#FFF3E8" stroke="#FF6B00" stroke-dasharray="5 4" stroke-width="1.5" />',
        '  <text x="282" y="66" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">AWS CLOUD (VPC)</text>',
        '  <rect x="282" y="78" width="112" height="64" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />',
        '  <text x="338" y="106" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="12" font-weight="700">EC2 + Nginx</text>',
        '  <text x="338" y="124" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="10">Linux Compute</text>',
        '  <rect x="404" y="78" width="112" height="64" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />',
        '  <text x="460" y="106" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="12" font-weight="700">Amazon RDS</text>',
        '  <text x="460" y="124" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="10">MySQL DB</text>',
        '  <rect x="526" y="78" width="108" height="64" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />',
        '  <text x="580" y="106" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="12" font-weight="700">Amazon S3</text>',
        '  <text x="580" y="124" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="10">Storage</text>',
        '</svg>'
      ].join(''),
      configured: [
        'Configured AWS compute, storage, networking, and database services inside a VPC.',
        'Deployed and configured the application on EC2 using Nginx and Linux-based infrastructure.',
        'Connected Amazon RDS (MySQL) and Amazon S3 to support migrated application workloads.'
      ],
      verification: [
        'Verified application deployment and service connectivity across EC2, RDS, S3, and Nginx on AWS.'
      ]
    },
    'notice-board': {
      kicker: 'PROJECT // 06',
      title: 'Digital Notice Board & Alert Management System',
      tags: ['React.js', 'Django', 'Python', 'SQLite', 'LightGBM', 'DistilBERT', 'Gmail SMTP'],
      overview: 'Developed a Django-based web platform for publishing and managing notices in real time with user authentication, deadline reminders, and automated notification features.',
      diagramSvg: [
        '<svg viewBox="0 0 680 170" class="arch-svg" role="img" aria-label="Digital Notice Board and Alert Management System workflow">',
        '  <rect x="8" y="10" width="664" height="150" rx="12" fill="#FFFBF7" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="24" y="34" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">NOTICE PUBLISHING &amp; ALERT WORKFLOW</text>',
        '  <rect x="24" y="54" width="180" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="114" y="82" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">FRONTEND</text>',
        '  <text x="114" y="106" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">React.js + Auth</text>',
        '  <line x1="204" y1="94" x2="246" y2="94" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="246,89 255,94 246,99" fill="#FF6B00" />',
        '  <rect x="256" y="54" width="188" height="80" rx="8" fill="#FFF3E8" stroke="#FF6B00" stroke-width="1.5" />',
        '  <text x="350" y="82" text-anchor="middle" fill="#C2410C" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">BACKEND &amp; MODELS</text>',
        '  <text x="350" y="104" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Django + SQLite</text>',
        '  <text x="350" y="122" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">LightGBM &bull; DistilBERT</text>',
        '  <line x1="444" y1="94" x2="486" y2="94" stroke="#FF6B00" stroke-width="2" />',
        '  <polygon points="486,89 495,94 486,99" fill="#FF6B00" />',
        '  <rect x="496" y="54" width="156" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />',
        '  <text x="574" y="82" text-anchor="middle" fill="#FF6B00" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">NOTIFICATIONS</text>',
        '  <text x="574" y="106" text-anchor="middle" fill="#0F172A" font-family="Inter, sans-serif" font-size="13" font-weight="700">Gmail SMTP</text>',
        '</svg>'
      ].join(''),
      configured: [
        'Built a Django-based web platform with a React.js interface for publishing and managing notices in real time.',
        'Implemented user authentication and SQLite persistence.',
        'Added deadline reminders and automated notification features using Gmail SMTP alongside LightGBM and DistilBERT.'
      ],
      verification: [
        'Verified real-time notice publishing, user authentication, and automated reminder notifications via Gmail SMTP.'
      ]
    }
  };

  var PROJECT_ORDER = [
    'three-tier-aws',
    'cicd-pipeline',
    'lambda-cost',
    'ec2-rds-migration',
    'onprem-migration',
    'notice-board'
  ];

  var currentProjectId = null;
  var lastTriggerEl = null;

  var modalBackdrop = document.getElementById('project-detail-modal');
  var modalDialog = modalBackdrop ? modalBackdrop.querySelector('.modal-dialog') : null;
  var modalCloseBtn = document.getElementById('modal-close-btn');
  var backBtn = document.getElementById('back-to-projects-btn');
  var prevBtn = document.getElementById('detail-prev-btn');
  var nextBtn = document.getElementById('detail-next-btn');

  var navToggle = document.getElementById('nav-toggle');
  var primaryNav = document.getElementById('primary-nav');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 4000);
  }

  // Mobile navigation toggle
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('is-open', !expanded);
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
        closeProjectDetail();
      });
    });
  }

  // Open Single-Page Project Detail Pop-Up
  function openProjectDetail(id, triggerEl) {
    var data = PROJECTS[id];
    if (!data || !modalBackdrop) return;

    currentProjectId = id;
    if (triggerEl) lastTriggerEl = triggerEl;

    document.getElementById('detail-kicker').textContent = data.kicker;
    document.getElementById('detail-title').textContent = data.title;
    document.getElementById('detail-overview').textContent = data.overview;
    document.getElementById('detail-diagram').innerHTML = data.diagramSvg;

    var tagsEl = document.getElementById('detail-tags');
    var toolsEl = document.getElementById('detail-tools');
    tagsEl.innerHTML = '';
    toolsEl.innerHTML = '';
    data.tags.forEach(function (tag) {
      var li1 = document.createElement('li');
      li1.textContent = tag;
      tagsEl.appendChild(li1);

      var li2 = document.createElement('li');
      li2.textContent = tag;
      toolsEl.appendChild(li2);
    });

    var configuredEl = document.getElementById('detail-configured');
    configuredEl.innerHTML = '';
    data.configured.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      configuredEl.appendChild(li);
    });

    var verificationEl = document.getElementById('detail-verification');
    verificationEl.innerHTML = '';
    data.verification.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      verificationEl.appendChild(li);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    if (window.location.hash !== '#project-' + id) {
      history.replaceState(null, '', '#project-' + id);
    }

    if (modalDialog) modalDialog.focus();
  }

  function closeProjectDetail() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    currentProjectId = null;

    if (window.location.hash.indexOf('#project-') === 0) {
      history.replaceState(null, '', '#projects');
    }

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('.project-detail-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      var id = trigger.getAttribute('data-project');
      openProjectDetail(id, trigger);
    });
  });

  if (backBtn) {
    backBtn.addEventListener('click', closeProjectDetail);
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectDetail);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (event) {
      if (event.target === modalBackdrop) {
        closeProjectDetail();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
      closeProjectDetail();
    }
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      var idx = PROJECT_ORDER.indexOf(currentProjectId);
      var prevIdx = (idx - 1 + PROJECT_ORDER.length) % PROJECT_ORDER.length;
      openProjectDetail(PROJECT_ORDER[prevIdx]);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      var idx = PROJECT_ORDER.indexOf(currentProjectId);
      var nextIdx = (idx + 1) % PROJECT_ORDER.length;
      openProjectDetail(PROJECT_ORDER[nextIdx]);
    });
  }

  function checkHashRoute() {
    var hash = window.location.hash || '';
    if (hash.indexOf('#project-') === 0) {
      var id = hash.replace('#project-', '');
      if (PROJECTS[id]) {
        openProjectDetail(id);
      }
    } else if (modalBackdrop && !modalBackdrop.hidden) {
      closeProjectDetail();
    }
  }

  window.addEventListener('hashchange', checkHashRoute);
  checkHashRoute();

  // Contact Form -> Prefilled Gmail Compose Flow
  var contactForm = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');

  function setFieldError(inputEl, errorId, message) {
    var errEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.classList.toggle('is-invalid', Boolean(message));
    }
    if (errEl) {
      errEl.textContent = message || '';
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var nameInput = document.getElementById('contact-name');
      var toInput = document.getElementById('contact-to-email');
      var subjectInput = document.getElementById('contact-subject');
      var messageInput = document.getElementById('contact-message');

      var nameVal = (nameInput.value || '').trim();
      var toVal = (toInput.value || '').trim();
      var subjectVal = (subjectInput.value || '').trim();
      var messageVal = (messageInput.value || '').trim();

      var firstInvalid = null;

      if (!nameVal) {
        setFieldError(nameInput, 'error-name', 'Please enter your name.');
        if (!firstInvalid) firstInvalid = nameInput;
      } else {
        setFieldError(nameInput, 'error-name', '');
      }

      if (!toVal || toVal.indexOf('@') === -1 || toVal.indexOf('.') === -1) {
        setFieldError(toInput, 'error-to-email', 'Please enter a valid email address.');
        if (!firstInvalid) firstInvalid = toInput;
      } else {
        setFieldError(toInput, 'error-to-email', '');
      }

      if (!subjectVal) {
        setFieldError(subjectInput, 'error-subject', 'Please enter a subject.');
        if (!firstInvalid) firstInvalid = subjectInput;
      } else {
        setFieldError(subjectInput, 'error-subject', '');
      }

      if (!messageVal) {
        setFieldError(messageInput, 'error-message', 'Please enter your message.');
        if (!firstInvalid) firstInvalid = messageInput;
      } else {
        setFieldError(messageInput, 'error-message', '');
      }

      if (firstInvalid) {
        if (formStatus) formStatus.hidden = true;
        firstInvalid.focus();
        return;
      }

      var fullBody = 'From: ' + nameVal + '\n\n' + messageVal;
      var gmailUrl =
        'https://mail.google.com/mail/?view=cm&fs=1' +
        '&to=' + encodeURIComponent(toVal) +
        '&su=' + encodeURIComponent(subjectVal) +
        '&body=' + encodeURIComponent(fullBody);

      window.open(gmailUrl, '_blank', 'noopener,noreferrer');

      var statusMsg = 'Gmail opened. Send your message there.';
      if (formStatus) {
        formStatus.textContent = statusMsg;
        formStatus.hidden = false;
      }
      showToast(statusMsg);
    });
  }

  // True 3D Shaded Blue Cloud Object + Attached AWS Key Features
  function initHero3DCloud() {
    var canvas = document.getElementById('cloud-3d-bg');
    if (!canvas || typeof window.THREE === 'undefined') return;

    var THREE = window.THREE;
    var hero = canvas.parentElement;
    if (!hero) return;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    } catch (err) {
      return;
    }

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.15, 9.8);

    // Soft studio lighting for genuine 3D shading on white background
    var ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    var keyLight = new THREE.DirectionalLight(0x93c5fd, 0.9);
    keyLight.position.set(4, 6, 8);
    scene.add(keyLight);

    var rimLight = new THREE.DirectionalLight(0x2563eb, 0.45);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    var cloudGroup = new THREE.Group();
    scene.add(cloudGroup);

    // Extruded 3D Cloud Mesh
    var cloudShape = new THREE.Shape();
    cloudShape.moveTo(-2.15, -0.95);
    cloudShape.lineTo(2.15, -0.95);
    cloudShape.bezierCurveTo(2.95, -0.95, 3.25, 0.15, 2.55, 0.65);
    cloudShape.bezierCurveTo(2.6, 1.55, 1.5, 2.1, 0.8, 1.55);
    cloudShape.bezierCurveTo(0.35, 2.35, -1.15, 2.25, -1.45, 1.3);
    cloudShape.bezierCurveTo(-2.6, 1.45, -3.15, 0.15, -2.15, -0.95);

    var extrudeGeo = new THREE.ExtrudeGeometry(cloudShape, {
      depth: 0.7,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.22,
      bevelThickness: 0.22
    });
    extrudeGeo.center();

    var cloudMat = new THREE.MeshPhongMaterial({
      color: 0xdbeafe,
      emissive: 0xeff6ff,
      emissiveIntensity: 0.45,
      specular: 0x60a5fa,
      shininess: 35,
      transparent: true,
      opacity: 0.72
    });
    var cloudMesh = new THREE.Mesh(extrudeGeo, cloudMat);
    cloudGroup.add(cloudMesh);

    // Crisp 3D wireframe rim for subtle technical blueprint depth
    var wireMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.14
    });
    var wireMesh = new THREE.Mesh(extrudeGeo, wireMat);
    wireMesh.scale.set(1.005, 1.005, 1.005);
    cloudGroup.add(wireMesh);

    // 3D Cloud Computing Infrastructure: Compute Stack, Database Cylinder & Storage Node
    cloudMesh.position.set(0, 0.75, -0.15);
    wireMesh.position.set(0, 0.75, -0.15);

    var computeGroup = new THREE.Group();
    computeGroup.position.set(0, -1.25, 0.35);

    // 1. Center Compute Server Rack (EC2 blades)
    var bladeGeo = new THREE.BoxGeometry(1.55, 0.28, 0.9);
    var bladeMat = new THREE.MeshPhongMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.2,
      shininess: 45,
      transparent: true,
      opacity: 0.85
    });
    for (var b = 0; b < 3; b++) {
      var blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.set(0, -b * 0.4, 0);
      computeGroup.add(blade);
    }

    // 2. Left Cloud Storage Cube (S3)
    var s3Geo = new THREE.BoxGeometry(0.75, 0.75, 0.75);
    var s3Mat = new THREE.MeshPhongMaterial({
      color: 0x0ea5e9,
      emissive: 0x0284c7,
      emissiveIntensity: 0.2,
      shininess: 50,
      transparent: true,
      opacity: 0.85
    });
    var s3Node = new THREE.Mesh(s3Geo, s3Mat);
    s3Node.position.set(-2.05, -0.25, 0.15);
    computeGroup.add(s3Node);

    // 3. Right Cloud Database Cylinder (RDS)
    var rdsGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.88, 20);
    var rdsMat = new THREE.MeshPhongMaterial({
      color: 0x2563eb,
      emissive: 0x1e40af,
      emissiveIntensity: 0.2,
      shininess: 50,
      transparent: true,
      opacity: 0.85
    });
    var rdsNode = new THREE.Mesh(rdsGeo, rdsMat);
    rdsNode.position.set(2.05, -0.25, 0.15);
    computeGroup.add(rdsNode);

    // 4. Uplink lines connecting Compute, Storage, and Database to the Cloud
    var linkMat = new THREE.LineBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.55
    });
    [
      [new THREE.Vector3(-2.05, 0.15, 0.15), new THREE.Vector3(-0.95, 1.35, -0.1)],
      [new THREE.Vector3(0, 0.2, 0.0),      new THREE.Vector3(0, 1.35, -0.1)],
      [new THREE.Vector3(2.05, 0.2, 0.15),   new THREE.Vector3(0.95, 1.35, -0.1)]
    ].forEach(function (pair) {
      var lGeo = new THREE.BufferGeometry().setFromPoints(pair);
      computeGroup.add(new THREE.Line(lGeo, linkMat));
    });

    cloudGroup.add(computeGroup);

    function makeBadge(label, isDevOps) {
      var c = document.createElement('canvas');
      c.width = 256;
      c.height = 76;
      var ctx = c.getContext('2d');
      if (!ctx) return null;

      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = isDevOps ? 'rgba(255, 246, 238, 0.95)' : 'rgba(239, 246, 255, 0.95)';
      ctx.strokeStyle = isDevOps ? 'rgba(255, 107, 0, 0.75)' : 'rgba(37, 99, 235, 0.65)';
      ctx.lineWidth = 3;

      var x = 16, y = 12, w = 224, h = 52, r = 24;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDevOps ? '#C2410C' : '#1D4ED8';
      ctx.font = '700 25px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, c.width / 2, c.height / 2 + 1);

      var tex = new THREE.CanvasTexture(c);
      var mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.95,
        depthWrite: false
      });
      var sprite = new THREE.Sprite(mat);
      sprite.scale.set(1.48, 0.44, 1);
      return sprite;
    }

    // Attach AWS key features cleanly around the outer cloud contour (clear of hero text)
    var badgePlacements = [
      { label: 'AWS Cloud',  x: -1.45, y:  2.7,  z: 0.35, devops: false },
      { label: 'Lambda',     x:  1.45, y:  2.7,  z: 0.35, devops: false },
      { label: 'VPC',        x: -3.35, y:  1.65, z: 0.3,  devops: false },
      { label: 'RDS',        x:  3.35, y:  1.65, z: 0.3,  devops: false },
      { label: 'S3',         x: -3.55, y:  0.15, z: 0.45, devops: false },
      { label: 'ALB',        x:  3.55, y:  0.15, z: 0.45, devops: false },
      { label: 'EC2',        x: -3.25, y: -1.45, z: 0.55, devops: false },
      { label: 'CloudWatch', x:  3.15, y: -1.45, z: 0.55, devops: false }
    ];

    badgePlacements.forEach(function (cfg) {
      var sprite = makeBadge(cfg.label, cfg.devops);
      if (sprite) {
        sprite.position.set(cfg.x, cfg.y, cfg.z);
        cloudGroup.add(sprite);
      }
    });

    var targetRotY = 0;
    var targetRotX = 0;

    function resize() {
      var w = hero.clientWidth || window.innerWidth;
      var h = hero.clientHeight || 460;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      var scale = w < 460 ? 0.72 : 0.94;
      cloudGroup.scale.set(scale, scale, scale);
      cloudGroup.position.x = 0;
      cloudGroup.userData.baseY = 0.0;
    }

    resize();
    window.addEventListener('resize', resize);

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      hero.addEventListener('mousemove', function (e) {
        var rect = hero.getBoundingClientRect();
        var nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        var ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetRotY = nx * 0.22;
        targetRotX = -ny * 0.14;
      });
    }

    var startTime = Date.now();
    var animId = null;

    function renderFrame() {
      var t = (Date.now() - startTime) * 0.001;
      var autoY = Math.sin(t * 0.45) * 0.16;
      var autoX = Math.cos(t * 0.35) * 0.08;

      cloudGroup.rotation.y += (autoY + targetRotY - cloudGroup.rotation.y) * 0.05;
      cloudGroup.rotation.x += (autoX + targetRotX - cloudGroup.rotation.x) * 0.05;
      cloudGroup.position.y = (cloudGroup.userData.baseY || 0) + Math.sin(t * 0.8) * 0.12;

      renderer.render(scene, camera);
      if (!reducedMotion) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    }

    if (animId) window.cancelAnimationFrame(animId);
    renderFrame();
  }

  window.addEventListener('load', initHero3DCloud);
})();
