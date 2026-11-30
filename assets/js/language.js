(() => {
  const translations = {
    en: {
      "page.title": "ALLROCKS S.A.S. | Advanced Engineering",
      "nav.home": "Home<br />",
      "nav.about": "About Us",
      "nav.services": "Services",
      "nav.contact": "Contact",
      "hero.title": "Advanced Engineering",
      "hero.subtitle": "Knowledge and experience at the service of our clients",
      "hero.brochure": "Services brochure",
      "about.title": "About Us<br />",
      "about.intro": "We are a company dedicated to integrating engineering services and supplies for the mining sector. Our team of engineers and professionals brings over <strong>30 years of experience</strong>, combining academic and practical knowledge. We provide specialized technical support through advanced engineering, from <strong>mine planning</strong> to <strong>extraction, loading, hauling, design, fabrication, and plant installation</strong>, always meeting our clients' requirements and quality standards while maximizing profitability.",
      "about.offer": "At <strong>ALLROCKS S.A.S.</strong>, we offer comprehensive, tailored solutions for every stage of the <strong>mining and industrial process.</strong> Our service portfolio is designed to maximize operational efficiency and deliver sustainable, profitable, and technically superior results.",
      "about.mission": "We focus on maximizing productivity and profitability in our clients' projects through tailored technical consulting and comprehensive project management. Our mission is to be a strategic partner in critical decisions that directly affect their profitability.",
      "about.detail": "<strong>Detailed engineering.</strong>",
      "about.consulting": "<strong>Advisory and consulting.</strong>",
      "about.integration": "<strong>Mining services integration.</strong>",
      "commitment.title": "Committed to Quality, Safety, and Wellbeing",
      "commitment.intro": "We execute every project to high standards, applying PMI principles and prioritizing safety, employee health, and quality while meeting the requirements of all stakeholders.",
      "commitment.principles": "Every project is built on three fundamental principles: reliability, efficiency, and quality, ensuring the results our clients expect.",
      "commitment.safety": "We protect our employees by promoting safe workplaces, following the protocols required at each project and production facility, and using the right equipment for every job.",
      "commitment.wellbeing": "Our employees' health and wellbeing are a priority, helping their performance translate into quality results on every project.",
      "commitment.promise": "Our commitment to clients and employees is to ensure operational integrity and technical and professional excellence in every service we provide.",
      "services.introTitle": "SPECIALIZED SOLUTIONS<br>FOR EVERY MINING PROCESS",
      "services.introText": "We bring together engineering services and coordinate multiple suppliers, contractors, equipment, and technologies. Combined with our industry knowledge and experience, this allows us to provide sound advice and help clients achieve better results and greater profitability in their projects and mining operations.",
      "services.plantTitle": "Efficient design and optimization of crushing plants",
      "services.plantText": "We maximize productivity and profit per unit produced and sold, based on each mining project's needs and characteristics. We draw on years of hands-on experience and use design and optimization software.<br><br><br>",
      "services.aggregateTitle": "Aggregate sales and distribution",
      "services.aggregateText": "Wholesale and retail supply of aggregates and stone materials for civil construction, meeting applicable technical specifications and standards according to each client's or project's needs. Our products come from certified sources with mining titles, environmental licenses, and RUCOM registration.<br><br>",
      "services.fabricationTitle": "Fabrication, installation, and commissioning of crushing plants",
      "services.fabricationText": "We develop detailed engineering based on each mining project's budget and conceptual design. We then fabricate and install the equipment and bring it into operation.<br><br><br>",
      "services.supportTitle": "Technical project support",
      "services.supportText": "Advice throughout every stage of a mining project: planning, earthmoving, drilling and blasting, processing, sales, and quality control at production plants, maximizing our clients' project profitability.<br><br><br>",
      "services.partsTitle": "Fabrication of cast and machined parts for crushing plants",
      "services.partsText": "We design and manufacture custom components to meet each project's technical requirements and improvement opportunities, taking into account the incoming material specifications and the desired final product.",
      "services.maintenanceTitle": "Crushing plant operation, maintenance, and repair",
      "services.maintenanceText": "We ensure operating costs per unit produced or sold support our clients' expected profit margins. We operate wet and dry plants processing material from alluvial deposits and quarries.<br><br><br>",
      "services.repairTitle": "Crushing equipment repair",
      "services.repairText": "We dismantle equipment, analyze failures and their root causes, and apply advanced engineering tools to deliver the right repairs. Our machine shop has high-capacity equipment and modern technology to ensure the precision and finish needed for reliable performance.",
      "services.pumpingTitle": "Pumping systems and tailings management",
      "services.pumpingText": "We manage wash-plant tailings, recover useful materials, and optimize water recirculation. This helps meet demanding specifications for different sand sizes and comply with current environmental regulations.<br><br><br>",
      "services.moreInfo": "More information",
      "certification.title": "Certification",
      "certification.text": "Our General Manager is a certified PMP (Project Management Professional), a globally recognized credential in people, process, and project management. This certification enables us, as an integrated mining services company, to lead, operate, and advise on projects across the sector with knowledge and expertise.",
      "team.title": "Our Leadership",
      "team.intro": "Our leadership team brings together experience, knowledge, and strategic vision to lead and drive growth and efficiency in our clients' projects.",
      "team.generalManager": "General Manager",
      "team.generalBio": "Mechanical engineer from the National University of Colombia with a master's degree in project management from the University of Quebec.",
      "team.deputyManager": "Deputy General Manager",
      "team.deputyBio": "Social communicator from Universidad de La Sabana, specializing in entrepreneurship and innovation through digital content.",
      "contact.title": "Contact",
      "contact.intro": "We advise you on selecting the right equipment for every mining process.",
      "contact.address": "Address",
      "contact.email": "Email",
      "form.name": "Name",
      "form.subject": "Subject",
      "form.message": "Message",
      "form.loading": "Sending",
      "form.sent": "Your message has been sent. Thank you!",
      "form.submit": "Send message",
      "footer.tagline": "Your advanced engineering partner for mining and construction.",
      "footer.links": "Quick links",
      "footer.about": "About us",
      "footer.services": "Our services",
      "footer.servicePlant": "Plant design and optimization",
      "footer.serviceFabrication": "Fabrication and installation",
      "footer.serviceSupport": "Technical support",
      "footer.servicePumping": "Pumping systems",
      "footer.serviceTrade": "Imports and exports",
      "footer.contact": "Contact us",
      "footer.phone": "Phone:",
      "footer.email": "Email:",
      "footer.rights": "All rights reserved"
    }
  };

  const languageButton = document.querySelector("#language-toggle");
  if (!languageButton) return;
  const originalContent = new Map(
    Array.from(document.querySelectorAll("[data-i18n]"), (element) => [element, element.innerHTML])
  );
  const originalPlaceholders = new Map(
    Array.from(document.querySelectorAll("[data-i18n-placeholder]"), (element) => [
      element,
      element.getAttribute("placeholder")
    ])
  );

  let currentLanguage = "es";
  try {
    const savedLanguage = window.localStorage.getItem("allrocks-language");
    if (savedLanguage === "en" || savedLanguage === "es") {
      currentLanguage = savedLanguage;
    }
  } catch (error) {
    currentLanguage = "es";
  }

  function applyLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;
    if (language === "es") {
      originalContent.forEach((content, element) => {
        element.innerHTML = content;
      });
      originalPlaceholders.forEach((placeholder, element) => {
        element.setAttribute("placeholder", placeholder);
      });
    } else {
      const dictionary = translations[language];
      document.querySelectorAll("[data-i18n]").forEach((element) => {
        const translation = dictionary[element.dataset.i18n];
        if (translation) element.innerHTML = translation;
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const translation = dictionary[element.dataset.i18nPlaceholder];
        if (translation) element.setAttribute("placeholder", translation);
      });
    }
    document.querySelectorAll("[data-language-option]").forEach((option) => {
      option.classList.toggle("is-active", option.dataset.languageOption === language);
    });

    languageButton.setAttribute(
      "aria-label",
      language === "es" ? "Cambiar idioma a inglés" : "Switch language to Spanish"
    );
    try {
      window.localStorage.setItem("allrocks-language", language);
    } catch (error) {}
  }

  languageButton.addEventListener("click", () => {
    applyLanguage(currentLanguage === "es" ? "en" : "es");
  });

  applyLanguage(currentLanguage);
})();
