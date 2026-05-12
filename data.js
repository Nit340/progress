const KPI_DATA = {
  name: "My Work & Progress",
  subtitle: "Key Projects Summary · KPI Dashboard",
  lastUpdated: "May 2026",
  stats: { totalProjects: 5, completed: 2, active: 2, poc: 1 },
  projects: [
    {
      id: 1, title: "CraneIQ CMS", subtitle: "Local Edge CMS", icon: "⚙️",
      color: "purple", status: "active", statusLabel: "In Monitoring", progress: 85,
      overview: "Configurable local web-based application for CraneIQ edge boards. Controls, configures, and monitors individual devices through dedicated local dashboards.",
      highlights: [
        "Custom frontend & backend architecture",
        "Real-time web-based configuration (R002)",
        "On-site operational monitoring",
        "Performance-optimized lightweight deployment"
      ],
      timeline: [
        {
          period: "Jun – Aug 2025", title: "Fledge POC & Research",
          description: "Deployed and tested Fledge open-source solution. Stopped due to performance limitations.",
          done: true, stopped: true,
          stoppedReason: "Stopped — performance & speed limitations during testing"
        },
        {
          period: "Oct – Nov 2025", title: "Custom Architecture",
          description: "Developed a new custom frontend and backend to replace Fledge. This approach was also later stopped due to heavy CPU usage observed during testing.",
          done: true, stopped: true,
          stoppedReason: "Stopped — heavy CPU usage observed during testing"
        },
        {
          period: "Nov 2025 – Feb 2026", title: "R001 Development",
          description: "Configuration-based UI for CraneIQ. File-based, non-real-time system.",
          done: true
        },
        {
          period: "Feb – Mar 2026", title: "R002 – Real-time",
          description: "Added real-time web-based configuration capabilities.",
          done: true
        },
        {
          period: "Mar – Apr 2026", title: "Bug Fixes & Stability",
          description: "R002 bug fixes, performance tuning, and system refinements.",
          done: true
        },
        {
          period: "Apr 2026 – Present", title: "Live Monitoring",
          description: "On-site monitoring and continuous improvement based on operational feedback.",
          done: false, current: true
        }
      ]
    },
    {
      id: 2, title: "CraneIQ CMS Cloud", subtitle: "Cloud Platform UI", icon: "☁️",
      color: "rose", status: "completed", statusLabel: "Phase 1 Done", progress: 100,
      overview: "Cloud-based UI platform for centralized CraneIQ monitoring and management. Frontend development completed; backend handled by another team.",
      highlights: [
        "Phase 1 UI development complete", "Cloud-integrated frontend",
        "Centralized monitoring interface", "Collaborative cross-team delivery"
      ],
      timeline: [
        {
          period: "Mar – Mid Apr 2025", title: "UI/Frontend Development",
          description: "Designed and developed the cloud platform frontend. Backend and cloud integration handled by a separate team.",
          done: true
        }
      ]
    },
    {
      id: 3, title: "InnoOne", subtitle: "Application Platform", icon: "🚀",
      color: "purple", status: "active", statusLabel: "Active Dev", progress: 65,
      overview: "Coordinated with an external freelancer team developing the InnoOne application platform. Role involved project coordination, resource allocation, functional testing, validation of delivered features, and providing feedback — not direct coding.",
      highlights: [
        "Coordinated and managed freelancer development team",
        "Conducted functional testing & feature validation",
        "Provided resources and requirements to the team",
        "Phase 1 successfully delivered and verified",
        "Phase 1.1 enhancements currently in progress"
      ],
      timeline: [
        {
          period: "Phase 1", title: "Core Platform – Coordination & Delivery",
          description: "Coordinated with freelancer team through full Phase 1 development. Handled testing, validation, and sign-off on delivered functionality.",
          done: true
        },
        {
          period: "Phase 1.1 – Present", title: "Enhancements – Ongoing Coordination",
          description: "Continuing to coordinate with the team on Phase 1.1 feature enhancements, minor improvements, and validating updates.",
          done: false, current: true
        }
      ]
    },
    {
      id: 4, title: "WIO & GRAB Tool", subtitle: "Production Config & Monitor", icon: "🏭",
      color: "rose", status: "poc", statusLabel: "POC Complete", progress: 50,
      overview: "Production configuration and monitoring tool developed as a Proof of Concept for WIO and GRAB industrial systems. Completed in approximately 3 weeks.",
      highlights: [
        "Production monitoring dashboard", "System/device configuration panel",
        "Operational data visualization", "Industrial workflow support"
      ],
      timeline: [
        {
          period: "Dec 2025 – Mid Jan 2026", title: "POC Development",
          description: "Full production config and monitoring tool built in ~3 weeks. POC complete, not yet released to production.",
          done: true
        }
      ]
    },
    {
      id: 5, title: "LCPM", subtitle: "Live Production Counter Monitor", icon: "📊",
      color: "purple", status: "completed", statusLabel: "Demo Ready", progress: 100,
      overview: "Demo application for real-time production count monitoring. Built in 3–4 days for demonstration purposes. Functioning successfully.",
      highlights: [
        "Live production counter display", "Real-time monitoring dashboard",
        "Built in 3–4 days", "Demo-ready and functioning"
      ],
      timeline: [
        {
          period: "August 2025", title: "Demo Build",
          description: "Developed and completed within 3–4 days for demonstration purposes.",
          done: true
        }
      ]
    }
  ]
};