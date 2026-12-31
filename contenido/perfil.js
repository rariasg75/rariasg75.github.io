// TUS DATOS. Cada texto tiene versión en español (es) e inglés (en). Fechas "AAAA-MM".
const PERFIL = {
  nombre: "Roberto Arias García",
  cargo: { es: "Director de Desarrollo de Negocio | Cloud Strategy & Core Banking Modernization | Gestión de P&L y liderazgo de equipos multidisciplinares en el sector de Banca y Seguros",
           en: "Director of Business Development | Cloud Strategy & Core Banking Modernization | P&L Management and Leadership of Multidisciplinary Teams in the Banking and Insurance Sector" },
  ubicacion: { es: "Área metropolitana de Madrid", en: "Greater Madrid Metropolitan Area" },
  foto: "assets/foto.jpg",
  resumen: [
    { es: "Apasionado de la tecnología y en constante aprendizaje para trabajar en proyectos de transformación que, con un poco de suerte, ayuden a cambiar el mundo a mejor.", en: "Passionate about technology and constantly learning so I can work on exciting projects and, with a bit of luck, help change the world for the better." },
    { es: "Más de 20 años en sectores como Banca y Seguros, Industria, Energía..., desde la digitalización documental y PLM hasta dirigir el desarrollo de negocio internacional en SSFF en Indra y Minsait.", en: "Over 20 years of experience across sectors such as Banking and Insurance, Industry, and Energy—ranging, from document imaging and PLM consultancy to leading international business development at Indra and Minsait." }
  ],
  linkedin: "https://www.linkedin.com/in/rariasg",
  correo: "rariasg@outlook.com",
  areas: { es: ["Digitalización y Transformación","Core Banking","Modernización de mainframe","Estrategia cloud","Innovación"],
           en: ["Digitalization & Transformation","Core Banking","Mainframe Modernization","Cloud Strategy","Innovation"] },

  // De la más reciente a la más antigua. Sin "hasta" significa "actualidad".
  experiencia: [
    { empresa: "Minsait (Indra Company)", puestos: [
      { puesto: { es: "Director de Desarrollo de Negocio Digital: modernización de aplicaciones, core y datos", en: "Director, Digital Business Development: Apps, Core and Data Modernization" },
        desde: "2020-11",
        texto: { es: "Estrategia cloud y modernización de core bancario y mainframe para servicios financieros y seguros.", en: "Cloud strategy and core banking/mainframe modernization for financial services and insurance." },
        logros: { es: ["Propuestas de transformación de legacy a cloud (GCP y AWS) para bancos de primer nivel.", "Diseño de soluciones ante cambios regulatorios, nuevos competidores y nuevas demandas de usuarios.", "Alineamiento de equipos globales multidisciplinares y clientes de alta dirección."],
                  en: ["Led legacy-to-cloud transformation proposals (GCP and AWS) for tier-1 banks.", "Designed solutions for regulatory changes, new market entrants and evolving user demands.", "Aligned cross-functional global teams and C-level clients."] } },
      { puesto: { es: "Director de Consultoría Digital y Tecnología", en: "Director, Digital Consulting and Technology" },
        desde: "2016-03",
        hasta: "2020-11",
        texto: { es: "Entrega y venta de soluciones digitales y consultoría tecnológica avanzada.", en: "Delivery and sales of digital solutions and advanced IT consulting." },
        logros: { es: ["Creación de nuevas experiencias digitales para clientes corporativos.", "Formación y mentoría de equipos de consultoría y arquitectura."],
                  en: ["Created new digital experiences for corporate clients.", "Built and mentored consulting and architecture teams."] } }
    ]},
    { empresa: "Indra", puestos: [
      { puesto: { es: "Responsable global de Desarrollo de Negocio, Digital y Movilidad", en: "Global Head of Business Development, Digital and Mobility" },
        desde: "2014-01",
        hasta: "2016-03",
        texto: { es: "Definición, posicionamiento y estrategia comercial global del portfolio de soluciones digitales y de movilidad.", en: "Definition, market positioning and global sales strategy for the digital and mobility solutions portfolio." } },
      { puesto: { es: "Responsable global de ECM", en: "Global ECM Manager" },
        desde: "2012-12",
        hasta: "2014-01",
        texto: { es: "P&L de la práctica global de gestión de contenidos, con equipos y centros de entrega en Brasil, Colombia, Perú, Chile y Filipinas.", en: "P&L for the global content management practice, with teams and delivery centres in Brazil, Colombia, Peru, Chile and the Philippines." } },
      { puesto: { es: "Responsable de ECM", en: "ECM Manager" },
        desde: "2008-03",
        hasta: "2012-12",
        texto: { es: "Cuentas de banca y seguros (Santander, Citibank, Deutsche Bank, Verti-Mapfre, Barclays e Inversis) y proyectos de eliminación de papel y captura.", en: "Banking and insurance accounts (Santander, Citibank, Deutsche Bank, Verti-Mapfre, Barclays and Inversis) and paperless and capture projects." },
        logros: { es: ["Citibank: plataforma de venta directa digital de tarjetas de crédito (app e integración con el core).", "Verti Seguros: sistemas de impresión y gestión de entrada en el lanzamiento de la compañía.", "Jefe de equipo de la suite propia CloudScanning."],
                  en: ["Citibank: digital direct sales platform for credit cards (app and core integration).", "Verti Seguros: printing and input management systems for the company launch.", "Team leader of the in-house CloudScanning suite."] } }
    ]},
    { empresa: "Kofax", puestos: [
      { puesto: { es: "Consultor de preventa", en: "Presales Consultant" },
        desde: "2007-06",
        hasta: "2008-03",
        texto: { es: "Pruebas de concepto, consultoría, formación de partners y clientes y gestión de proyectos.", en: "Proofs of concept, consulting, partner and customer training, and project management." } }
    ]},
    { empresa: "SBD Technologies (Alten)", puestos: [
      { puesto: { es: "Jefe de proyecto", en: "Project Manager" },
        desde: "2005-09",
        hasta: "2006-09",
        texto: { es: "Aplicaciones de gestión del riesgo operacional en CECA e implantación de SmarTeam en Moinsa.", en: "Operational risk management applications at CECA and SmarTeam implementation at Moinsa." } }
    ]},
    { empresa: "Captiva Software", puestos: [
      { puesto: { es: "Consultor de preventa", en: "Presales Consultant" },
        desde: "2004-05",
        hasta: "2005-09",
        texto: { es: "Demostraciones, pruebas de concepto y formación. Proyecto de tratamiento de contratos de Movistar.", en: "Demos, proofs of concept and training. Movistar contract processing project." } }
    ]},
    { empresa: "Cimtek", puestos: [
      { puesto: { es: "Consultor PLM / CAD", en: "PLM / CAD Consultant" },
        desde: "2000-02",
        hasta: "2004-05",
        texto: { es: "Enovia SmarTeam, SolidWorks, AutoCAD y CATIA. Proyectos en Esmena y Ecotècnia.", en: "Enovia SmarTeam, SolidWorks, AutoCAD and CATIA. Projects at Esmena and Ecotècnia." } }
    ]},
    { empresa: { es: "Ejército de Tierra", en: "Spanish Army" }, puestos: [
      { puesto: { es: "Servicio militar (cabo)", en: "Military service (corporal)" },
        desde: "1998-05",
        hasta: "1999-02",
        texto: { es: "Agrupación de Transporte n.º 1, unidad S1.", en: "Transport Group No. 1, S1 unit." } }
    ]}
  ],

  formacion: [
    { titulo: { es: "Programa de Alta Dirección de Empresas (PADE), máster", en: "Senior Management Program (PADE), Master's degree" }, centro: "ICEX-CECO", fechas: "2015 - 2016" },
    { titulo: { es: "Ingeniería Industrial", en: "Industrial Engineering" }, centro: "Universidad de Salamanca", fechas: "1993 - 1997" }
  ],
  certificaciones: ["PRINCE2", "FinTech and the Transformation in Financial Services", "Innovation Strategy: Developing Your Fintech Strategy", "Digital Competition in Financial Services", "Hybrid Cloud Infrastructure Foundations with Anthos"],
  premios: ["European Consultant Award"],
  idiomas: { es: ["Español","Inglés"], en: ["Spanish","English"] }
};
