/* Central editable portfolio content.
 * Update this file instead of editing every HTML page.
 */
window.PORTFOLIO_DATA = {
  personal: {
    name: "Jonathan Layo",
    initials: "JL",
    title: "IT Student & Aspiring Web Developer",
    location: "Tomas Oppus, Southern Leyte, Philippines",
    tagline: "Always Be Teachable",
    email: "ppam29066@gmail.com",
    phone: "+63 985 516 5016",
    profileImage: "assets/images/profile/jonathan-layo-profile.jpg",
    resumeFile: "",
    availability: "Open to internships and collaborative projects"
  },
  social: {
    facebook: "https://www.facebook.com/share/1ECR7X82fK/",
    github: "",
    linkedin: ""
  },
  introduction: "I build responsive web experiences while developing a strong foundation in programming, databases, and computer networking. I approach every project with curiosity, care, and a willingness to keep improving.",
  philosophy: "I believe that learning is a continuous process. Every mistake provides an opportunity to improve, and every new experience helps me grow into a better version of myself.",
  about: {
    introduction: "I am a third-year Bachelor of Science in Information Technology student at Southern Leyte State University - Bontoc Campus. I enjoy exploring new technologies, developing my technical skills, and discovering new opportunities to learn.\n\nI believe that personal and professional growth comes from being open to learning and accepting mistakes as opportunities for improvement. I use my mistakes as motivation to grow, improve my abilities, and become a better individual.\n\nAs an aspiring developer, I am interested in programming, web development, database management, and computer networking. I aim to continuously expand my knowledge and become a capable and responsible IT professional.",
    objective: "To become a skilled and responsible developer who creates practical and meaningful digital solutions while continuously improving my knowledge and abilities in information technology.",
    interests: ["Fishing", "Exploring new things", "Learning something new every day", "Exploring technology", "Personal development"],
    strengths: ["Willingness to learn", "Learning from mistakes", "Self-motivation", "Growth-oriented mindset", "Adaptability", "Openness to feedback", "Continuous self-improvement"],
    values: ["Humility", "Continuous learning", "Perseverance", "Responsibility", "Personal growth"],
    motto: "Always Be Teachable."
  },
  skills: [
    {
      category: "Programming Languages",
      icon: "code-2",
      items: [
        { name: "JavaScript", icon: "braces", description: "Programming interactive browser experiences." },
        { name: "PHP", icon: "braces", description: "Building server-side web functionality." }
      ]
    },
    {
      category: "Web Development",
      icon: "globe-2",
      items: [
        { name: "HTML5", icon: "html5", description: "Creating semantic web structure." },
        { name: "CSS3", icon: "palette", description: "Creating responsive, accessible layouts." }
      ]
    },
    {
      category: "Database Management",
      icon: "database",
      items: [
        { name: "MySQL", icon: "database", description: "Working with relational databases." },
        { name: "SQL", icon: "table", description: "Writing queries to manage structured data." }
      ]
    },
    {
      category: "Computer Networking",
      icon: "network",
      items: [
        { name: "Cisco Networking", icon: "network", description: "Learning network configuration concepts." },
        { name: "Static Routing", icon: "route", description: "Configuring fixed network routes." },
        { name: "EIGRP", icon: "router", description: "Studying dynamic routing fundamentals." },
        { name: "OSPF", icon: "router", description: "Studying link-state routing concepts." },
        { name: "RIP Version 1", icon: "route", description: "Studying distance-vector routing." },
        { name: "RIP Version 2", icon: "route", description: "Studying classless routing behavior." }
      ]
    },
    {
      category: "Software and Development Tools",
      icon: "wrench",
      items: [
        { name: "Visual Studio Code", icon: "code-2", description: "Writing and editing source code." },
        { name: "GitHub", icon: "github", description: "Managing source code and repositories." },
        { name: "Laragon", icon: "server", description: "Running local web development environments." },
        { name: "MySQL Workbench", icon: "database", description: "Designing and managing MySQL databases." }
      ]
    }
  ],
  projects: [
    {
      title: "Personal Portfolio Website",
      description: "A responsive, accessible multi-page portfolio designed to present my skills, education, certificates, and contact information.",
      detailedDescription: "I designed and developed this portfolio as a central place to present my learning journey and technical work. It uses a reusable, data-driven page system, responsive layouts, theme preferences, filtering, modal previews, and accessible interaction patterns.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      category: "Web Development",
      completionDate: "2026",
      icon: "layout-dashboard",
      github: "",
      liveDemo: "index.html"
    },
    {
      title: "Branding, Print, and Editorial Design",
      description: "A collection of logo, brochure, magazine cover, and poster designs.",
      detailedDescription: "The JL Shipping Vessel identity combines an anchor, rope, and the initials JL. The collection also includes a two-page JL Learning Institute tri-fold brochure, a Fashion magazine cover, and a poster for the SLSU Bontoc Campus Intramurals.",
      category: "Graphic Design",
      thumbnail: "assets/images/projects/graphic-design/jl-shipping-vessel-brand-identity-preview.webp",
      thumbnailAlt: "JL Shipping Vessel identity board with an annotated black anchor and JL monogram.",
      gallery: [
        {
          title: "JL Shipping Vessel Brand Identity",
          image: "assets/images/projects/graphic-design/jl-shipping-vessel-brand-identity.webp",
          preview: "assets/images/projects/graphic-design/jl-shipping-vessel-brand-identity-preview.webp",
          alt: "Concept board annotating the black JL monogram, anchor, rope and chain, and vessel shape."
        },
        {
          title: "JL Shipping Vessel Logo",
          image: "assets/images/projects/graphic-design/jl-shipping-vessel-logo.webp",
          alt: "Black anchor and JL monogram above the words JL Shipping Vessel on a white background."
        },
        {
          title: "JL Learning Institute Brochure, Page 1",
          image: "assets/images/projects/graphic-design/jl-learning-institute-brochure-page-1.webp",
          preview: "assets/images/projects/graphic-design/jl-learning-institute-brochure-page-1-preview.webp",
          alt: "Black-and-white tri-fold panels with an About Us section, contact details, and an A Better Learning Journey cover."
        },
        {
          title: "JL Learning Institute Brochure, Page 2",
          image: "assets/images/projects/graphic-design/jl-learning-institute-brochure-page-2.webp",
          preview: "assets/images/projects/graphic-design/jl-learning-institute-brochure-page-2-preview.webp",
          alt: "Black-and-white tri-fold panels presenting academic programs, campus facilities, and an enrollment invitation."
        },
        {
          title: "Fashion Magazine Cover",
          image: "assets/images/projects/graphic-design/fashion-magazine-cover.webp",
          preview: "assets/images/projects/graphic-design/fashion-magazine-cover-preview.webp",
          alt: "Outdoor portrait under a large white FASHION masthead, surrounded by cover lines including Own Your Style."
        },
        {
          title: "SLSU Bontoc Campus Intramurals Poster",
          image: "assets/images/projects/graphic-design/slsu-bontoc-intramurals-poster.webp",
          preview: "assets/images/projects/graphic-design/slsu-bontoc-intramurals-poster-preview.webp",
          alt: "Navy poster with bright blue geometric corners and centered lettering for the 2026 SLSU Bontoc Campus Intramurals."
        }
      ],
      pdf: {
        title: "JL Shipping Vessel Mock-ups",
        file: "assets/documents/jl-shipping-vessel-mockups.pdf",
        description: "The JL Shipping Vessel logo applied to a mug, a T-shirt, and a tote bag.",
        gallery: [
          {
            title: "Mug Mock-up",
            image: "assets/images/projects/graphic-design/jl-shipping-vessel-mug-mockup.webp",
            preview: "assets/images/projects/graphic-design/jl-shipping-vessel-mug-mockup-preview.webp",
            alt: "White mug with the black JL Shipping Vessel logo on the front and the handle on the right."
          },
          {
            title: "T-shirt Mock-up",
            image: "assets/images/projects/graphic-design/jl-shipping-vessel-t-shirt-mockup.webp",
            preview: "assets/images/projects/graphic-design/jl-shipping-vessel-t-shirt-mockup-preview.webp",
            alt: "White crew-neck T-shirt with the black JL Shipping Vessel logo centered on the chest."
          },
          {
            title: "Tote Bag Mock-up",
            image: "assets/images/projects/graphic-design/jl-shipping-vessel-tote-bag-mockup.webp",
            preview: "assets/images/projects/graphic-design/jl-shipping-vessel-tote-bag-mockup-preview.webp",
            alt: "Light canvas tote bag with the black JL Shipping Vessel logo against a textured beige background."
          }
        ]
      }
    }
  ],
  chapterReports: [
    {
      number: 1,
      title: "Introduction to Routing and Packet Forwarding",
      file: "document_6098166610365785330",
      description: "Walks through initial router setup, including network addressing, interface configuration, saving settings, and verifying connectivity."
    },
    {
      number: 2,
      title: "Static Routing",
      file: "document_6098166610365785335",
      description: "Shows how Cisco Discovery Protocol identifies directly connected neighbors and how to configure and troubleshoot static routes."
    },
    {
      number: 4,
      title: "Distance Vector Routing Protocols",
      file: "document_6100614715954701171",
      description: "Explains how routers exchange route information, converge after changes, and use techniques such as split horizon to prevent routing loops."
    },
    {
      number: 5,
      title: "RIP Version 1",
      file: "document_6100614715954701172",
      description: "Covers RIPv1 hop counts, periodic updates, classful addressing, and basic configuration and verification."
    },
    {
      number: 6,
      title: "VLSM and CIDR",
      file: "document_6100614715954701173",
      description: "Traces the shift from classful IPv4 addressing to classless routing and shows how variable-length subnet masks and route summarization make better use of address space."
    },
    {
      number: 7,
      title: "RIPv2",
      file: "document_6100614715954701174",
      description: "Compares RIPv1 and RIPv2, explains how RIPv2 carries subnet masks, and covers configuration and troubleshooting."
    },
    {
      number: 8,
      title: "The Routing Table: A Closer Look",
      file: "document_6100614715954701176",
      description: "Explains routing table entries, parent and child routes, and how classful and classless lookup behavior affects packet forwarding.",
      additionalVideo: {
        title: "Longest Match Routing",
        file: "document_6098166610365785324"
      }
    },
    {
      number: 9,
      title: "EIGRP",
      file: "document_6100614715954701177",
      description: "Introduces EIGRP packet types, composite metrics, the DUAL algorithm, and basic Cisco IOS configuration."
    },
    {
      number: 10,
      title: "Link-State Routing Protocols",
      file: "document_6100614715954701178",
      description: "Follows routers as they discover neighbors, exchange link-state information, build a topology map, and calculate lowest-cost paths."
    },
    {
      number: 11,
      title: "OSPF",
      file: "document_6100614715954701179",
      description: "Covers OSPF packet types, route-cost calculations, network configuration, and the election of designated and backup designated routers."
    }
  ],
  networkingReports: [
    {
      topic: "Router Configuration and Verification",
      videos: [
        ["4910", "Configuring Cisco Routers"],
        ["4914", "Using the show ip protocols Command"],
        ["4921", "Reading show ip protocols Output"]
      ]
    },
    {
      topic: "Routing Tables and Protocol Fundamentals",
      videos: [
        ["4931", "Routing Table Lookup"],
        ["4916", "Routing Table Updates"],
        ["4915", "Comparing Routing Protocols"],
        ["4924", "Classful Routing Updates"],
        ["4930", "RIPv1 Routing Limitations"]
      ]
    },
    {
      topic: "EIGRP and Link-State Routing",
      videos: [
        ["4934", "EIGRP Metric Calculation"],
        ["4935", "Link-State Routing"],
        ["4948", "Basic OSPF Configuration"]
      ]
    }
  ],
  education: [
    {
      level: "Elementary School",
      institution: "Cambite Elementary School",
      years: "2017\u20132018",
      icon: "book-open"
    },
    {
      level: "Junior High School",
      institution: "Dr. Rath Memorial Institute Foundation Incorporated",
      years: "2021\u20132022",
      icon: "school"
    },
    {
      level: "Senior High School",
      institution: "Don Agustin F. Esca\u00f1o National High School",
      program: "HUMSS (Humanities and Social Sciences)",
      years: "2023\u20132024",
      icon: "book-marked"
    },
    {
      level: "College / University",
      institution: "Southern Leyte State University \u2013 Bontoc Campus",
      program: "Bachelor of Science in Information Technology (BSIT)",
      detail: "3rd Year",
      status: "Currently Studying",
      icon: "graduation-cap"
    }
  ],
  certificates: [
    {
      title: "AI Fundamentals with IBM SkillsBuild",
      category: "DICT CERT",
      issuer: "DICT / IBM SkillsBuild",
      description: "Fundamentals of artificial intelligence and IBM SkillsBuild learning.",
      image: "assets/images/certificates/AI Fundamentals with IBM SkillsBuild.png"
    },
    {
      title: "Computer Hardware Basics",
      category: "DICT CERT",
      issuer: "DICT",
      description: "Core concepts and fundamentals of computer hardware.",
      image: "assets/images/certificates/Computer Hardware Basics.png"
    },
    {
      title: "Create Digital Content: Communicate and Collaborate Online",
      category: "DICT CERT",
      issuer: "DICT",
      description: "Creating digital content and communicating and collaborating online.",
      image: "assets/images/certificates/Create Digital Content- Communicate and Collaborate Online.png"
    },
    {
      title: "Creating Compelling Reports",
      category: "DICT CERT",
      issuer: "DICT",
      description: "Creating clear and compelling reports using digital tools.",
      image: "assets/images/certificates/Creating Compelling Reports.png"
    },
    {
      title: "Digital Awareness",
      category: "DICT CERT",
      issuer: "DICT",
      description: "Understanding digital tools, safety, and responsible technology use.",
      image: "assets/images/certificates/Digital Awareness.png"
    },
    {
      title: "English for IT 1",
      category: "DICT CERT",
      issuer: "DICT",
      description: "English communication skills for information technology.",
      image: "assets/images/certificates/English for IT 1.png"
    },
    {
      title: "English for IT 2",
      category: "DICT CERT",
      issuer: "DICT",
      description: "Intermediate English communication skills for information technology.",
      image: "assets/images/certificates/English for IT 2.png"
    },
    {
      title: "IT Customer Support Basics",
      category: "DICT CERT",
      issuer: "DICT",
      description: "Foundational skills for information technology customer support.",
      image: "assets/images/certificates/IT Customer Support Basics.png"
    },
    {
      title: "Operating Systems Basics",
      category: "DICT CERT",
      issuer: "DICT",
      description: "Fundamentals of operating systems and system software.",
      image: "assets/images/certificates/Operating Systems Basics.png"
    },
    {
      title: "Operating Systems Support",
      category: "DICT CERT",
      issuer: "DICT",
      description: "Supporting, troubleshooting, and maintaining operating systems.",
      image: "assets/images/certificates/Operating Systems Support.png"
    },
    {
      title: "Using Computer and Mobile Devices",
      category: "DICT CERT",
      issuer: "DICT",
      description: "Using computers and mobile devices for productivity and communication.",
      image: "assets/images/certificates/Using Computer and Mobile Devices.png"
    },
    {
      title: "Analysis for Business Systems",
      category: "Coursera",
      issuer: "Coursera",
      description: "Online course covering the analysis of business systems.",
      image: "assets/images/certificates/Analysis for Business Systems.png"
    },
    {
      title: "Data Warehousing and Integration Part 1",
      category: "Coursera",
      issuer: "Coursera",
      description: "Online course covering data warehousing and integration fundamentals.",
      image: "assets/images/certificates/Data Warehousing and Integration Part 1.png"
    },
    {
      title: "Foundations of Digital Marketing and E-commerce",
      category: "Coursera",
      issuer: "Google Career Certificates / Coursera",
      dateIssued: "September 27, 2026",
      description: "An online course authorized by Google and offered through Coursera.",
      credentialUrl: "https://coursera.org/verify/JZIZTHO0N5VY",
      image: "assets/images/certificates/Foundations of Digital Marketing and E-commerce.png"
    },
    {
      title: "Introduction to Networking",
      category: "Networking",
      issuer: "NVIDIA / Coursera",
      dateIssued: "December 13, 2026",
      description: "An online course authorized by NVIDIA and offered through Coursera.",
      credentialUrl: "https://coursera.org/verify/UY7VD462A24V",
      image: "assets/images/certificates/networking/introduction-to-networking.webp",
      pdf: "assets/documents/certificates/networking/introduction-to-networking.pdf"
    },
    {
      title: "Network Architecture Fundamentals",
      category: "Networking",
      issuer: "Cisco Learning and Certifications / Coursera",
      dateIssued: "December 13, 2026",
      description: "An online course authorized by Cisco Learning and Certifications and offered through Coursera.",
      credentialUrl: "https://coursera.org/verify/5TE9ZCKHIO8R",
      image: "assets/images/certificates/networking/network-architecture-fundamentals.webp",
      pdf: "assets/documents/certificates/networking/network-architecture-fundamentals.pdf"
    },
    {
      title: "Overview of Important Protocols",
      category: "Networking",
      issuer: "Cisco Learning and Certifications / Coursera",
      dateIssued: "December 13, 2026",
      description: "An online course authorized by Cisco Learning and Certifications and offered through Coursera.",
      credentialUrl: "https://coursera.org/verify/M7LBF4C3OIT6",
      image: "assets/images/certificates/networking/overview-of-important-protocols.webp",
      pdf: "assets/documents/certificates/networking/overview-of-important-protocols.pdf"
    },
    {
      title: "CCNA: Networking Basics, Switching, Addressing, and Routing",
      category: "Networking",
      issuer: "Logical Operations / Coursera",
      dateIssued: "December 13, 2026",
      description: "An online course authorized by Logical Operations and offered through Coursera.",
      credentialUrl: "https://coursera.org/verify/XI12XALPCDPV",
      image: "assets/images/certificates/networking/ccna-networking-basics.webp",
      pdf: "assets/documents/certificates/networking/ccna-networking-basics.pdf"
    }
  ],
  experience: []
};
