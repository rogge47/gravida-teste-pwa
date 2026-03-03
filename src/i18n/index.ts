/**
 * i18n Configuration - Multi-language support
 * Supports: pt-BR, en-US, es, fr, de, it, pt-PT, hi, zh-CN
 */
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  'en-US': {
    translation: {
      // Disclaimer
      disclaimer: {
        title: 'Medical Disclaimer',
        text: 'This application provides educational information about pregnancy.\nIt does not replace medical advice, diagnosis, or professional healthcare consultation.\n\nAlways consult a qualified healthcare provider before making decisions related to your health or your baby\'s health.\n\nThe developer is not responsible for decisions made based on the information provided in this app.',
        accept: 'Accept and Continue',
        exit: 'Exit'
      },
      // GDPR/LGPD
      consent: {
        title: 'Privacy Consent',
        localStorage: 'I consent to local data storage for app functionality',
        ads: 'I consent to personalized advertisements',
        continue: 'Continue',
        required: 'Both consents are required to use the app'
      },
      // Common
      common: {
        week: 'Week',
        weeks: 'weeks',
        day: 'day',
        days: 'days',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        add: 'Add',
        back: 'Back',
        next: 'Next',
        premium: 'Premium',
        free: 'Free',
        locked: 'Locked',
        upgrade: 'Upgrade to Premium',
        trialDays: 'Trial days remaining',
        trialExpired: 'Trial expired'
      },
      // Navigation
      nav: {
        home: 'Home',
        week: 'This Week',
        symptoms: 'Symptoms',
        weight: 'Weight',
        reminders: 'Reminders',
        settings: 'Settings'
      },
      // Onboarding
      onboarding: {
        title: 'Welcome to BloomMom',
        subtitle: 'Let\'s set up your pregnancy tracker',
        lmpLabel: 'Last Menstrual Period (LMP)',
        lmpHelp: 'Select the first day of your last period',
        calculate: 'Calculate Due Date',
        dueDate: 'Estimated Due Date',
        currentWeek: 'Current Week',
        start: 'Start Tracking'
      },
      // Home
      home: {
        welcome: 'Welcome',
        yourBaby: 'Your Baby',
        daysUntilDue: 'Days until due date',
        weekOf: 'Week {{week}} of 40',
        babySize: 'Baby Size',
        compareToFruit: 'Similar to a',
        development: 'Development This Week'
      },
      // Symptoms
      symptoms: {
        title: 'Symptom Tracker',
        add: 'Add Symptom',
        selectDate: 'Select Date',
        selectSymptom: 'Select Symptom',
        intensity: 'Intensity',
        notes: 'Notes',
        history: 'Symptom History',
        noSymptoms: 'No symptoms recorded yet',
        mild: 'Mild',
        moderate: 'Moderate',
        severe: 'Severe'
      },
      // Weight
      weight: {
        title: 'Weight Tracker',
        current: 'Current Weight',
        initial: 'Initial Weight',
        gain: 'Total Gain',
        addEntry: 'Add Weight Entry',
        history: 'Weight History',
        chart: 'Weight Chart',
        kg: 'kg',
        lbs: 'lbs'
      },
      // Reminders
      reminders: {
        title: 'Reminders',
        add: 'Add Reminder',
        time: 'Time',
        message: 'Message',
        repeat: 'Repeat',
        daily: 'Daily',
        weekly: 'Weekly',
        once: 'Once',
        noReminders: 'No reminders set'
      },
      // Settings
      settings: {
        title: 'Settings',
        profile: 'Profile',
        appearance: 'Appearance',
        darkMode: 'Dark Mode',
        language: 'Language',
        notifications: 'Notifications',
        backup: 'Backup Data',
        restore: 'Restore Data',
        privacy: 'Privacy Policy',
        terms: 'Terms of Use',
        premium: 'Premium Status',
        removeAds: 'Remove Ads',
        version: 'Version'
      },
      // Premium
      premium: {
        title: 'Upgrade to Premium',
        benefits: 'Premium Benefits',
        symptomTracking: 'Full Symptom Tracking',
        weightTracking: 'Weight Tracking & Charts',
        reminders: 'Unlimited Reminders',
        backup: 'Cloud Backup',
        noAds: 'Ad-Free Experience',
        history: 'Complete History',
        price: 'One-time purchase',
        buy: 'Buy Premium',
        restore: 'Restore Purchase'
      },
      // Fruits comparison
      fruits: {
        poppy: 'poppy seed',
        sesame: 'sesame seed',
        lentil: 'lentil',
        blueberry: 'blueberry',
        raspberry: 'raspberry',
        cherry: 'cherry',
        grape: 'grape',
        olive: 'olive',
        prune: 'prune',
        lime: 'lime',
        plum: 'plum',
        lemon: 'lemon',
        apple: 'apple',
        avocado: 'avocado',
        orange: 'orange',
        pear: 'pear',
        mango: 'mango',
        banana: 'banana',
        pomegranate: 'pomegranate',
        papaya: 'papaya',
        grapefruit: 'grapefruit',
        coconut: 'coconut',
        cantaloupe: 'cantaloupe',
        cauliflower: 'cauliflower',
        lettuce: 'lettuce',
        cabbage: 'cabbage',
        pineapple: 'pineapple',
        butternut: 'butternut squash',
        honeydew: 'honeydew melon',
        watermelon: 'small watermelon',
        pumpkin: 'pumpkin'
      },
      // Symptom names
      symptomNames: {
        nausea: 'Nausea',
        fatigue: 'Fatigue',
        headache: 'Headache',
        backPain: 'Back Pain',
        cramping: 'Cramping',
        bloating: 'Bloating',
        moodSwings: 'Mood Swings',
        insomnia: 'Insomnia',
        heartburn: 'Heartburn',
        swelling: 'Swelling',
        constipation: 'Constipation',
        dizziness: 'Dizziness',
        breastTenderness: 'Breast Tenderness',
        frequentUrination: 'Frequent Urination',
        foodCravings: 'Food Cravings',
        foodAversions: 'Food Aversions'
      }
    }
  },
  'pt-BR': {
    translation: {
      disclaimer: {
        title: 'Aviso Médico',
        text: 'Este aplicativo fornece informações educacionais sobre gravidez.\nEle não substitui aconselhamento médico, diagnóstico ou consulta profissional de saúde.\n\nSempre consulte um profissional de saúde qualificado antes de tomar decisões relacionadas à sua saúde ou à saúde do seu bebê.\n\nO desenvolvedor não é responsável por decisões tomadas com base nas informações fornecidas neste aplicativo.',
        accept: 'Aceitar e Continuar',
        exit: 'Sair'
      },
      consent: {
        title: 'Consentimento de Privacidade',
        localStorage: 'Consinto com o armazenamento local de dados para funcionalidade do app',
        ads: 'Consinto com anúncios personalizados',
        continue: 'Continuar',
        required: 'Ambos os consentimentos são necessários para usar o app'
      },
      common: {
        week: 'Semana',
        weeks: 'semanas',
        day: 'dia',
        days: 'dias',
        save: 'Salvar',
        cancel: 'Cancelar',
        delete: 'Excluir',
        edit: 'Editar',
        add: 'Adicionar',
        back: 'Voltar',
        next: 'Próximo',
        premium: 'Premium',
        free: 'Grátis',
        locked: 'Bloqueado',
        upgrade: 'Atualizar para Premium',
        trialDays: 'Dias de teste restantes',
        trialExpired: 'Período de teste expirado'
      },
      nav: {
        home: 'Início',
        week: 'Esta Semana',
        symptoms: 'Sintomas',
        weight: 'Peso',
        reminders: 'Lembretes',
        settings: 'Configurações'
      },
      onboarding: {
        title: 'Bem-vinda ao BloomMom',
        subtitle: 'Vamos configurar seu acompanhamento de gravidez',
        lmpLabel: 'Data da Última Menstruação (DUM)',
        lmpHelp: 'Selecione o primeiro dia da sua última menstruação',
        calculate: 'Calcular Data Provável',
        dueDate: 'Data Provável do Parto',
        currentWeek: 'Semana Atual',
        start: 'Começar Acompanhamento'
      },
      home: {
        welcome: 'Bem-vinda',
        yourBaby: 'Seu Bebê',
        daysUntilDue: 'Dias até o parto',
        weekOf: 'Semana {{week}} de 40',
        babySize: 'Tamanho do Bebê',
        compareToFruit: 'Comparável a',
        development: 'Desenvolvimento Esta Semana'
      },
      symptoms: {
        title: 'Registro de Sintomas',
        add: 'Adicionar Sintoma',
        selectDate: 'Selecionar Data',
        selectSymptom: 'Selecionar Sintoma',
        intensity: 'Intensidade',
        notes: 'Observações',
        history: 'Histórico de Sintomas',
        noSymptoms: 'Nenhum sintoma registrado ainda',
        mild: 'Leve',
        moderate: 'Moderado',
        severe: 'Severo'
      },
      weight: {
        title: 'Registro de Peso',
        current: 'Peso Atual',
        initial: 'Peso Inicial',
        gain: 'Ganho Total',
        addEntry: 'Adicionar Peso',
        history: 'Histórico de Peso',
        chart: 'Gráfico de Peso',
        kg: 'kg',
        lbs: 'lbs'
      },
      reminders: {
        title: 'Lembretes',
        add: 'Adicionar Lembrete',
        time: 'Horário',
        message: 'Mensagem',
        repeat: 'Repetir',
        daily: 'Diário',
        weekly: 'Semanal',
        once: 'Uma vez',
        noReminders: 'Nenhum lembrete configurado'
      },
      settings: {
        title: 'Configurações',
        profile: 'Perfil',
        appearance: 'Aparência',
        darkMode: 'Modo Escuro',
        language: 'Idioma',
        notifications: 'Notificações',
        backup: 'Backup de Dados',
        restore: 'Restaurar Dados',
        privacy: 'Política de Privacidade',
        terms: 'Termos de Uso',
        premium: 'Status Premium',
        removeAds: 'Remover Anúncios',
        version: 'Versão'
      },
      premium: {
        title: 'Atualizar para Premium',
        benefits: 'Benefícios Premium',
        symptomTracking: 'Registro Completo de Sintomas',
        weightTracking: 'Registro de Peso e Gráficos',
        reminders: 'Lembretes Ilimitados',
        backup: 'Backup na Nuvem',
        noAds: 'Sem Anúncios',
        history: 'Histórico Completo',
        price: 'Compra única',
        buy: 'Comprar Premium',
        restore: 'Restaurar Compra'
      },
      fruits: {
        poppy: 'semente de papoula',
        sesame: 'semente de gergelim',
        lentil: 'lentilha',
        blueberry: 'mirtilo',
        raspberry: 'framboesa',
        cherry: 'cereja',
        grape: 'uva',
        olive: 'azeitona',
        prune: 'ameixa seca',
        lime: 'limão',
        plum: 'ameixa',
        lemon: 'limão siciliano',
        apple: 'maçã',
        avocado: 'abacate',
        orange: 'laranja',
        pear: 'pera',
        mango: 'manga',
        banana: 'banana',
        pomegranate: 'romã',
        papaya: 'mamão',
        grapefruit: 'toranja',
        coconut: 'coco',
        cantaloupe: 'melão',
        cauliflower: 'couve-flor',
        lettuce: 'alface',
        cabbage: 'repolho',
        pineapple: 'abacaxi',
        butternut: 'abóbora',
        honeydew: 'melão honeydew',
        watermelon: 'melancia pequena',
        pumpkin: 'abóbora grande'
      },
      symptomNames: {
        nausea: 'Náusea',
        fatigue: 'Fadiga',
        headache: 'Dor de Cabeça',
        backPain: 'Dor nas Costas',
        cramping: 'Cólicas',
        bloating: 'Inchaço',
        moodSwings: 'Alterações de Humor',
        insomnia: 'Insônia',
        heartburn: 'Azia',
        swelling: 'Inchaço',
        constipation: 'Constipação',
        dizziness: 'Tontura',
        breastTenderness: 'Sensibilidade nos Seios',
        frequentUrination: 'Micção Frequente',
        foodCravings: 'Desejos Alimentares',
        foodAversions: 'Aversões Alimentares'
      }
    }
  },
  'es': {
    translation: {
      disclaimer: {
        title: 'Aviso Médico',
        text: 'Esta aplicación proporciona información educativa sobre el embarazo.\nNo reemplaza el consejo médico, diagnóstico o consulta profesional de salud.\n\nSiempre consulte a un profesional de salud calificado antes de tomar decisiones relacionadas con su salud o la salud de su bebé.\n\nEl desarrollador no es responsable de las decisiones tomadas basándose en la información proporcionada en esta aplicación.',
        accept: 'Aceptar y Continuar',
        exit: 'Salir'
      },
      consent: {
        title: 'Consentimiento de Privacidad',
        localStorage: 'Consiento el almacenamiento local de datos',
        ads: 'Consiento anuncios personalizados',
        continue: 'Continuar',
        required: 'Ambos consentimientos son necesarios'
      },
      common: {
        week: 'Semana',
        weeks: 'semanas',
        day: 'día',
        days: 'días',
        save: 'Guardar',
        cancel: 'Cancelar',
        delete: 'Eliminar',
        edit: 'Editar',
        add: 'Añadir',
        back: 'Volver',
        next: 'Siguiente',
        premium: 'Premium',
        free: 'Gratis',
        locked: 'Bloqueado',
        upgrade: 'Actualizar a Premium',
        trialDays: 'Días de prueba restantes',
        trialExpired: 'Prueba expirada'
      },
      nav: {
        home: 'Inicio',
        week: 'Esta Semana',
        symptoms: 'Síntomas',
        weight: 'Peso',
        reminders: 'Recordatorios',
        settings: 'Ajustes'
      },
      onboarding: {
        title: 'Bienvenida a BloomMom',
        subtitle: 'Configuremos tu seguimiento de embarazo',
        lmpLabel: 'Fecha de Última Menstruación (FUM)',
        lmpHelp: 'Selecciona el primer día de tu última menstruación',
        calculate: 'Calcular Fecha Probable',
        dueDate: 'Fecha Probable de Parto',
        currentWeek: 'Semana Actual',
        start: 'Comenzar Seguimiento'
      },
      home: {
        welcome: 'Bienvenida',
        yourBaby: 'Tu Bebé',
        daysUntilDue: 'Días hasta el parto',
        weekOf: 'Semana {{week}} de 40',
        babySize: 'Tamaño del Bebé',
        compareToFruit: 'Comparable a',
        development: 'Desarrollo Esta Semana'
      }
    }
  },
  'fr': {
    translation: {
      disclaimer: {
        title: 'Avis Médical',
        text: 'Cette application fournit des informations éducatives sur la grossesse.\nElle ne remplace pas les conseils médicaux, le diagnostic ou la consultation professionnelle.\n\nConsultez toujours un professionnel de santé qualifié avant de prendre des décisions concernant votre santé ou celle de votre bébé.\n\nLe développeur n\'est pas responsable des décisions prises sur la base des informations fournies.',
        accept: 'Accepter et Continuer',
        exit: 'Quitter'
      },
      common: {
        week: 'Semaine',
        weeks: 'semaines',
        save: 'Enregistrer',
        cancel: 'Annuler',
        premium: 'Premium',
        upgrade: 'Passer à Premium'
      },
      nav: {
        home: 'Accueil',
        week: 'Cette Semaine',
        symptoms: 'Symptômes',
        weight: 'Poids',
        reminders: 'Rappels',
        settings: 'Paramètres'
      }
    }
  },
  'de': {
    translation: {
      disclaimer: {
        title: 'Medizinischer Hinweis',
        text: 'Diese Anwendung bietet Bildungsinformationen über Schwangerschaft.\nSie ersetzt keine medizinische Beratung, Diagnose oder professionelle Gesundheitsberatung.\n\nKonsultieren Sie immer einen qualifizierten Gesundheitsdienstleister.\n\nDer Entwickler ist nicht verantwortlich für Entscheidungen, die auf den bereitgestellten Informationen basieren.',
        accept: 'Akzeptieren und Fortfahren',
        exit: 'Beenden'
      },
      common: {
        week: 'Woche',
        weeks: 'Wochen',
        save: 'Speichern',
        cancel: 'Abbrechen',
        premium: 'Premium'
      },
      nav: {
        home: 'Startseite',
        week: 'Diese Woche',
        symptoms: 'Symptome',
        weight: 'Gewicht',
        reminders: 'Erinnerungen',
        settings: 'Einstellungen'
      }
    }
  },
  'it': {
    translation: {
      disclaimer: {
        title: 'Avviso Medico',
        text: 'Questa applicazione fornisce informazioni educative sulla gravidanza.\nNon sostituisce consigli medici, diagnosi o consulenza sanitaria professionale.\n\nConsulta sempre un operatore sanitario qualificato.\n\nLo sviluppatore non è responsabile per le decisioni prese sulla base delle informazioni fornite.',
        accept: 'Accetta e Continua',
        exit: 'Esci'
      },
      common: {
        week: 'Settimana',
        weeks: 'settimane',
        save: 'Salva',
        cancel: 'Annulla',
        premium: 'Premium'
      },
      nav: {
        home: 'Home',
        week: 'Questa Settimana',
        symptoms: 'Sintomi',
        weight: 'Peso',
        reminders: 'Promemoria',
        settings: 'Impostazioni'
      }
    }
  },
  'pt-PT': {
    translation: {
      disclaimer: {
        title: 'Aviso Médico',
        text: 'Esta aplicação fornece informações educacionais sobre gravidez.\nNão substitui aconselhamento médico, diagnóstico ou consulta profissional de saúde.\n\nConsulte sempre um profissional de saúde qualificado.\n\nO programador não é responsável por decisões tomadas com base nas informações fornecidas.',
        accept: 'Aceitar e Continuar',
        exit: 'Sair'
      },
      common: {
        week: 'Semana',
        weeks: 'semanas',
        save: 'Guardar',
        cancel: 'Cancelar',
        premium: 'Premium'
      },
      nav: {
        home: 'Início',
        week: 'Esta Semana',
        symptoms: 'Sintomas',
        weight: 'Peso',
        reminders: 'Lembretes',
        settings: 'Definições'
      }
    }
  },
  'hi': {
    translation: {
      disclaimer: {
        title: 'चिकित्सा अस्वीकरण',
        text: 'यह एप्लिकेशन गर्भावस्था के बारे में शैक्षिक जानकारी प्रदान करता है।\nयह चिकित्सा सलाह, निदान या पेशेवर स्वास्थ्य परामर्श की जगह नहीं लेता।\n\nहमेशा एक योग्य स्वास्थ्य देखभाल प्रदाता से परामर्श करें।',
        accept: 'स्वीकार करें और जारी रखें',
        exit: 'बाहर निकलें'
      },
      common: {
        week: 'सप्ताह',
        weeks: 'सप्ताह',
        save: 'सहेजें',
        cancel: 'रद्द करें',
        premium: 'प्रीमियम'
      },
      nav: {
        home: 'होम',
        week: 'इस सप्ताह',
        symptoms: 'लक्षण',
        weight: 'वजन',
        reminders: 'अनुस्मारक',
        settings: 'सेटिंग्स'
      }
    }
  },
  'zh-CN': {
    translation: {
      disclaimer: {
        title: '医疗免责声明',
        text: '本应用程序提供有关怀孕的教育信息。\n它不能替代医疗建议、诊断或专业医疗咨询。\n\n在做出与您或宝宝健康相关的决定之前，请务必咨询合格的医疗保健提供者。\n\n开发者对基于本应用程序提供的信息所做的决定不承担责任。',
        accept: '接受并继续',
        exit: '退出'
      },
      common: {
        week: '周',
        weeks: '周',
        save: '保存',
        cancel: '取消',
        premium: '高级版'
      },
      nav: {
        home: '首页',
        week: '本周',
        symptoms: '症状',
        weight: '体重',
        reminders: '提醒',
        settings: '设置'
      }
    }
  }
};

// Detect browser language
const detectLanguage = (): string => {
  const browserLang = navigator.language;
  const supportedLanguages = ['en-US', 'pt-BR', 'es', 'fr', 'de', 'it', 'pt-PT', 'hi', 'zh-CN'];
  
  // Exact match
  if (supportedLanguages.includes(browserLang)) {
    return browserLang;
  }
  
  // Partial match (e.g., 'en' matches 'en-US')
  const langPrefix = browserLang.split('-')[0];
  const match = supportedLanguages.find(lang => lang.startsWith(langPrefix));
  
  return match || 'en-US';
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: detectLanguage(),
    fallbackLng: 'en-US',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
