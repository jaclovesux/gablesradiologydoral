(function () {
  var STORAGE_KEY = "gra-lang";
  var NAMES = { en: "English", es: "Español", ht: "Creole" };
  var HTML_LANG = { en: "en", es: "es", ht: "ht" };
  var ATTRS = ["alt", "title", "aria-label", "placeholder", "data-tooltip"];
  var SKIP_TAGS = {
    SCRIPT: 1,
    STYLE: 1,
    SVG: 1,
    PATH: 1,
    CIRCLE: 1,
    RECT: 1,
    LINE: 1,
    POLYLINE: 1,
    IFRAME: 1,
  };

  function norm(value) {
    return String(value || "")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim();
  }

  var es = {
    Home: "Inicio",
    "About us": "Sobre nosotros",
    Staff: "Personal",
    Physicians: "Médicos",
    Facility: "Instalaciones",
    Technology: "Tecnología",
    "Insurance Providers": "Aseguradoras",
    Services: "Servicios",
    "Interventional Radiology": "Radiología intervencionista",
    "PET/CT": "PET/CT",
    "Nuclear Medicine": "Medicina nuclear",
    "Ultrasound/Echo": "Ultrasonido/Eco",
    Contact: "Contacto",
    "Book an appointment": "Reserve una cita",
    "Contact details": "Datos de contacto",
    "Book your appointment now": "Reserve su cita ahora",
    "See full profile on U.S. News": "Ver perfil completo en U.S. News",
    "Jump to section": "Ir a la sección",
    "Jump to Physician": "Ir al médico",
    "Diagnostic & Interventional Radiology Specialist":
      "Especialista en radiología diagnóstica e intervencionista",
    "Fellowship-trained, 2011-2012 MedStar Georgetown University Hospital (Washington, DC)":
      "Formación en fellowship, 2011-2012, MedStar Georgetown University Hospital (Washington, DC)",
    "Expertise in peripheral arterial disease, dialysis access, central venous reconstruction, men's health, prostate artery embolization, varicocele, urinary & biliary diversion, interventional oncology and genicular artery embolization.":
      "Experiencia en enfermedad arterial periférica, acceso para diálisis, reconstrucción venosa central, salud masculina, embolización de arteria prostática, varicocele, derivación urinaria y biliar, oncología intervencionista y embolización de arteria genicular.",
    "Back to top": "Volver arriba",
    "9 AM to 5 PM": "9 AM a 5 PM",
    Pages: "Páginas",
    Language: "Idioma",
    Primary: "Principal",
    "Gables Radiology Associates P.A. in Doral":
      "Gables Radiology Associates P.A. en Doral",
    "Offers compassionate patient care, specializing in:":
      "Ofrece atención compasiva, con especialidad en:",
    "Cardiac PET": "PET cardíaco",
    "CT Angiogram": "Angiografía por CT",
    "Imaging Studies": "Estudios de imagen",
    "Interventional Pain Management": "Manejo intervencionista del dolor",
    "Nuclear Medicine Studies": "Estudios de medicina nuclear",
    "Oncology PET": "PET oncológico",
    "Peripheral Vascular Studies": "Estudios vasculares periféricos",
    "PET/CT Scans": "Estudios PET/CT",
    Ultrasound: "Ultrasonido",
    "Vascular Studies": "Estudios vasculares",
    "Photo / video": "Foto / video",
    "Photo or video placeholder": "Espacio para foto o video",
    "Contact us": "Contáctenos",
    "Office hours": "Horario de oficina",
    "Partner centers": "Centros asociados",
    "Monday to Friday": "Lunes a viernes",
    "6 AM to 6 PM for office hours": "6 AM a 6 PM horario de oficina",
    "9 AM to 5 PM for deliveries": "9 AM a 5 PM para entregas",
    "Gables PET Imaging Center - Cardiac services":
      "Gables PET Imaging Center - Servicios cardíacos",
    "Opens in a new tab": "Se abre en una pestaña nueva",
    "Open in Google Maps": "Abrir en Google Maps",
    Fax: "Fax",
    "ACR Diagnostic Imaging Center of Excellence":
      "Centro de Excelencia en Imagen Diagnóstica del ACR",
    "ACR accredited facility": "Centro acreditado por el ACR",
    "Ultrasounds & X-Rays": "Ultrasonidos y rayos X",
    "Our staff at Gables Radiology Associates include our interventional radiologists, nurses, CT Techs, and clerical assistants. But they all share one thing in common: compassion.":
      "Nuestro equipo en Gables Radiology Associates incluye radiólogos intervencionistas, enfermeras, técnicos de CT y personal administrativo. Todos comparten una misma cualidad: la compasión.",
    "We understand that patients struggling with vascular diseases (PAD), or other potential diagnoses want to receive their treatment pain-free, and with complete comfort. So we aim to provide upmost patient care with the least invasive technology possible.":
      "Entendemos que las personas con enfermedad vascular periférica (PAD) u otros diagnósticos posibles quieren un tratamiento sin dolor y con total comodidad. Por eso buscamos la mejor atención con la tecnología menos invasiva posible.",
    "Here, our physicians have more than 20 years of experience in doing just that. We provide a variety of services, which include:":
      "Nuestros médicos tienen más de 20 años de experiencia en eso. Ofrecemos una variedad de servicios, entre ellos:",
    Biopsies: "Biopsias",
    "Dialysis access declots": "Desobstrucción de acceso de diálisis",
    Kyphoplasty: "Cifoplastia",
    "Nuclear medicine studies": "Estudios de medicina nuclear",
    "Oncology PET/CT": "PET/CT oncológico",
    "Peripheral vascular intervention": "Intervención vascular periférica",
    "Our aim is to see our patient’s health get better with no unnecessary stress, and no more pain.":
      "Nuestro objetivo es que la salud de cada paciente mejore, sin estrés innecesario y sin más dolor.",
    "If you have any questions or concerns, our staff’s doors are open everyday to help support you toward better health.":
      "Si tiene preguntas o inquietudes, las puertas de nuestro equipo están abiertas todos los días para acompañarle hacia una mejor salud.",
    "Gables Radiology Associates is located at a 7000 sq ft. facility that includes separate rooms for vascular surgery, patient consultations, and PET / CT scans.":
      "Gables Radiology Associates está en un centro de 7,000 pies cuadrados, con salas separadas para cirugía vascular, consultas y estudios PET/CT.",
    "Each room is situated separately for patient comfort and privacy. At the same time, our facility is set up to facilitate direct communication between the patients and staff.":
      "Cada sala está aparte para brindar comodidad y privacidad. Al mismo tiempo, el centro está organizado para facilitar la comunicación directa entre pacientes y personal.",
    "We know that those struggling with PAD want to have quick, compassionate, and effective treatment. Our office’s set up provides just that, and includes extra space to accommodate unique patient needs. So you can be confident that you will receive treatment with minimum risk and faster results.":
      "Sabemos que quienes viven con PAD quieren un tratamiento rápido, humano y eficaz. Así está organizado nuestro consultorio, con espacio adicional para necesidades particulares. Puede confiar en un tratamiento con menor riesgo y resultados más rápidos.",
    "Facility gallery": "Galería del centro",
    Reception: "Recepción",
    "Patient waiting room.": "Sala de espera.",
    "Front desk reception": "Recepción",
    "Consult rooms": "Consultorios",
    "Consult room 1": "Consultorio 1",
    "Consult room 2": "Consultorio 2",
    "Scan waiting room": "Sala de espera de escáner",
    "Treatment rooms": "Salas de tratamiento",
    "CT reading room": "Sala de lectura de CT",
    "PET/CT room": "Sala de PET/CT",
    "Ultrasound room": "Sala de ultrasonido",
    "Surgery room": "Quirófano",
    "Surgery room.": "Quirófano.",
    "Recovery areas": "Áreas de recuperación",
    "Recovery room, next to nurse station":
      "Sala de recuperación, junto a la estación de enfermería",
    "Nurse station": "Estación de enfermería",
    "Recovery room.": "Sala de recuperación.",
    "Enlarged photo": "Foto ampliada",
    "Photo viewer": "Visor de fotos",
    "Close photo": "Cerrar foto",
    "Previous photo": "Foto anterior",
    "Next photo": "Foto siguiente",
    Equipment: "Equipos",
    "To be added.": "Por añadir.",
    "The OEC 9900 Elite is designed to deliver superb clinical images during both simple and challenging imaging cases, with fast and easy positioning.":
      "El OEC 9900 Elite está diseñado para ofrecer imágenes clínicas excelentes en casos sencillos y complejos, con un posicionamiento rápido y fácil.",
    "Imaging profiles optimize your captures to compensate for bone and tissue. With the exclusive SmartView pivot joint, you can capture true lateral views regardless of the imaging angle, minimizing the need for repeated exposures. Features like articulating hi def monitors, SmartMetal distortion control, and patented DRM technology mean any OEC 9900 Elite you choose will provide superb images.":
      "Los perfiles de imagen optimizan las capturas para compensar hueso y tejido. Con la articulación exclusiva SmartView, puede obtener vistas laterales verdaderas sin importar el ángulo, y reducir exposiciones repetidas. Monitores articulado de alta definición, control de distorsión SmartMetal y la tecnología patentada DRM hacen que cualquier OEC 9900 Elite ofrezca imágenes excelentes.",
    "The GE Millennium MG is a modular, general purpose imaging system capable of static, dynamic, whole body (WB), multi-gated cardiac, tomographic, and gated tomographic nuclear medicine procedures. The Millennium MG features optional real-time body-contoured SPECT whole body scans, as well as ACuscan, an optional transmission attenuation correction system for SPECT and Gated SPECT scans.":
      "El GE Millennium MG es un sistema modular de imagen de uso general para procedimientos de medicina nuclear estáticos, dinámicos, de cuerpo entero, cardíacos sincronizados, tomográficos y tomográficos sincronizados. Incluye SPECT de cuerpo entero con contorno corporal en tiempo real opcional, y ACuscan, un sistema opcional de corrección de atenuación por transmisión para SPECT y SPECT sincronizado.",
    "The Vivid 9 quickly brings you information with high contrast and spatial resolution - even for patients with body types or conditions that make them difficult to scan. Our probe technology pairs with our new imaging platform to capture data from every channel in the probe. Navigate smooth, continuous and detailed images with ease via new enhancements in both color and clarity.":
      "El Vivid 9 ofrece información con alto contraste y resolución espacial, incluso en pacientes difíciles de explorar. La tecnología del transductor, junto con la plataforma de imagen, capta datos de cada canal. Recorra imágenes fluidas, continuas y detalladas gracias a mejoras de color y nitidez.",
    "As a result, now you can empower your care team with the expanded advantages and artificial intelligence of the Vivid 9 ultrasound system. Diagnose more confidently with the help of enhanced 2D and color image quality. Accelerate exams via extended automatic Doppler measurements for TEE and TTE. Gain reproducible results with advanced capabilities for quantifying heart function and ejection fraction. All so you can make every moment count with patients – seeing problems clearly and quickly, performing procedures with great precision … and providing Patient Care. Elevated.":
      "Así, su equipo de atención cuenta con las ventajas ampliadas y la inteligencia artificial del ultrasonido Vivid 9. Diagnostique con más confianza gracias a mejor calidad 2D y en color. Acelere los estudios con mediciones Doppler automáticas ampliadas para ETE y ETT. Obtenga resultados reproducibles al cuantificar la función cardíaca y la fracción de eyección. Para que cada momento con el paciente cuente: ver con claridad, actuar con precisión y ofrecer una atención elevada.",
    "Vascular & Interventional Radiology Specialist":
      "Especialista en radiología vascular e intervencionista",
    "Dr. Aldo Gonzalez-Beicos, MD, is a highly skilled Vascular and Interventional Radiology Specialist with extensive training and experience in advanced image-guided procedures. He is a dedicated member of the Society of Interventional Radiology, demonstrating his commitment to excellence and innovation in the field.":
      "El Dr. Aldo Gonzalez-Beicos, MD, es un especialista en radiología vascular e intervencionista, con amplia formación y experiencia en procedimientos guiados por imagen. Es miembro de la Society of Interventional Radiology, lo que refleja su compromiso con la excelencia y la innovación.",
    "Dr. Gonzalez-Beicos earned his medical degree from the Luis Razetti School of Medicine in Caracas, Venezuela. He continued his medical training with an internship at St. Elizabeth Medical Center–Tufts University in Boston, Massachusetts. He then completed his residency at St. Raphael–Yale School of Medicine in New Haven, Connecticut, where he honed his expertise in diagnostic and interventional imaging. Further advancing his specialization, he pursued a fellowship at New York University Langone Medical Center in New York, New York, where he received comprehensive training in complex vascular and interventional radiology procedures.":
      "El Dr. Gonzalez-Beicos se graduó en la Escuela de Medicina Luis Razetti en Caracas, Venezuela. Hizo su internado en St. Elizabeth Medical Center–Tufts University, en Boston, Massachusetts. Completó la residencia en St. Raphael–Yale School of Medicine, en New Haven, Connecticut, donde profundizó en imagen diagnóstica e intervencionista. Luego realizó un fellowship en NYU Langone Medical Center, en Nueva York, con formación completa en procedimientos vasculares e intervencionistas complejos.",
    "With a strong academic background and a passion for patient-centered care, Dr. Gonzalez-Beicos is dedicated to providing cutting-edge, minimally invasive treatments that improve patient outcomes. His expertise covers a wide range of vascular and interventional radiology procedures, utilizing the latest technologies to ensure the highest standard of care.":
      "Con una sólida formación académica y vocación por una atención centrada en el paciente, el Dr. Gonzalez-Beicos ofrece tratamientos de vanguardia y mínimamente invasivos. Su experiencia abarca un amplio rango de procedimientos vasculares e intervencionistas, con las tecnologías más actuales.",
    "Diagnostic Radiologist": "Radiólogo diagnóstico",
    "Dr. Kambiz Hassanzadeh, MD is a Diagnostic Radiologist with a Fellowship in Nuclear Medicine and PET. He has been practicing for over 19 years, and he graduated from the University of Hamburg School of Medicine in Germany in 1993. Since then, he has worked in several prestigious fellowships, including as an intern at Johns Hopkins University, and with Doctors without Borders.":
      "El Dr. Kambiz Hassanzadeh, MD, es radiólogo diagnóstico con fellowship en medicina nuclear y PET. Ejerce desde hace más de 19 años. Se graduó en la Facultad de Medicina de la Universidad de Hamburgo, Alemania, en 1993. Ha realizado fellowships de prestigio, incluido un internado en Johns Hopkins, y ha trabajado con Médicos Sin Fronteras.",
    "Following his work with Johns Hopkins, he studied Nuclear Medicine at the University of Utah, and Diagnostic Radiology at both the University of Minnesota and Jackson Memorial Hospital. He is widely inclusive in his scope, speaking English, German, Farsi, Azari and Turkish.":
      "Después de Johns Hopkins, estudió medicina nuclear en la University of Utah, y radiología diagnóstica en la University of Minnesota y en Jackson Memorial Hospital. Atiende de forma inclusiva y habla inglés, alemán, farsi, azarí y turco.",
    "We accept the following insurance providers. If your provider is not shown here, we can still work with you to verify if you’re eligible via out of network benefits.":
      "Aceptamos las siguientes aseguradoras. Si la suya no aparece, igual podemos verificar si califica por beneficios fuera de la red.",
    "Search insurance providers": "Buscar aseguradoras",
    "No matching insurance providers.": "No hay aseguradoras que coincidan.",
    "If you believe you may be eligible for an appointment, feel free to contact us and our team will help you verify your policy.":
      "Si cree que puede calificar para una cita, contáctenos y le ayudaremos a verificar su póliza.",
    "Interventional Radiology & Pain Management":
      "Radiología intervencionista y manejo del dolor",
    "What is it?": "¿Qué es?",
    "We specialize in Peripheral Artery Disease (PAD) and our physicians have more than 20 years managing PAD. Interventional Radiology (IR) is a minimally invasive medical specialty that treats such painful conditions without major surgery.":
      "Nos especializamos en enfermedad arterial periférica (PAD) y nuestros médicos tienen más de 20 años de experiencia. La radiología intervencionista (IR) es una especialidad mínimamente invasiva que trata esas condiciones dolorosas sin una cirugía mayor.",
    "Some IR procedures we provide include catheter insertion, stent replacement. We also offer needle biopsies, which involves taking soft tissue through the needle to study it for disease. In addition, pain and neck pain can be healed through kyphoplasty, wherein the doctor injects a cement mixture into the spine to increase its strength and reduce pain.":
      "Algunos procedimientos de IR que ofrecemos incluyen colocación de catéter y reemplazo de stent. También hacemos biopsias con aguja, tomando tejido blando para estudiarlo. El dolor y el dolor de cuello pueden tratarse con cifoplastia, en la que el médico inyecta una mezcla de cemento en la columna para fortalecerla y reducir el dolor.",
    "Due to its noninvasive nature, the recovery time or IR is much shorter than for surgery. This makes it an efficient way to treat and manage pain with less risks of complications.":
      "Por su carácter poco invasivo, la recuperación de la IR es mucho más corta que la de una cirugía. Es una forma eficaz de tratar y manejar el dolor, con menos riesgo de complicaciones.",
    "IR Procedures": "Procedimientos de IR",
    "Interventional radiology contains a wide range of different procedures. Your preparation instructions for your procedure may vary. Below, we provide a list of all the interventional radiology & pain management procedures we provide:":
      "La radiología intervencionista incluye muchos procedimientos. Las indicaciones de preparación pueden variar. Esta es la lista de los procedimientos de radiología intervencionista y manejo del dolor que ofrecemos:",
    "Abdominal Angiograms": "Angiografías abdominales",
    "Catheter Placements": "Colocación de catéteres",
    "Endovenous Ablation": "Ablación endovenosa",
    "PAD & Pain Management": "PAD y manejo del dolor",
    "PET Scans": "Estudios PET",
    "Positron Emission Tomography (PET) is a medical imaging technology that allows physicians to visualize the body's abnormal cellular activity. PET scans produce digital pictures that can, in many cases, aid the physician in identifying several forms of cancer, damaged heart tissue and brain disorders.":
      "La tomografía por emisión de positrones (PET) permite ver la actividad celular anormal. Las imágenes digitales pueden ayudar a identificar varios tipos de cáncer, tejido cardíaco dañado y trastornos cerebrales.",
    "A PET scan is very different from ultrasound, X-ray, MRI, or computerized tomography (CT) scans, which detect changes in the body structure or anatomy, such as a sizeable tumor or musculoskeletal injury. A PET scan can help physicians distinguish between living and dead tissue or between benign and malignant disorders, whereas other imaging technologies merely confirm the presence of a mass or abnormality.":
      "Un PET es muy distinto del ultrasonido, los rayos X, la resonancia o el CT, que detectan cambios de estructura, como un tumor o una lesión musculoesquelética. El PET ayuda a distinguir tejido vivo de tejido muerto, o trastornos benignos de malignos, mientras que otras técnicas solo confirman que hay una masa o una anomalía.",
    "Since a PET scan images the biology of disorders at the molecular level, it can help the physician detect irregularities in cellular activity at a very early stage, generally before anatomic changes are visible. A PET scan can, in many cases, help identify disease earlier and more specifically than ultrasound, X-ray, MRI or CT scans.":
      "Como el PET muestra la biología a nivel molecular, puede detectar irregularidades celulares muy temprano, a menudo antes de que se vean cambios anatómicos. En muchos casos identifica la enfermedad antes y con más precisión que el ultrasonido, los rayos X, la resonancia o el CT.",
    "PET / CT Scans": "Estudios PET/CT",
    "A Computed Topography (CT) scan is a medical procedure that uses a series of X Ray beams to take a “sliced” image of the body. When these images are combined, it provides a 3D model for doctors to observe the patient’s soft tissues, bones, and organs for abnormalities.":
      "Un CT usa haces de rayos X para obtener imágenes en cortes del cuerpo. Al combinarlas, se forma un modelo 3D para ver tejidos blandos, huesos y órganos en busca de anomalías.",
    "While PET scans can detect molecular changes, CT scans are better equipped to detect large-scale details of the patient’s anatomy. By combining both scans into one procedure, doctors can both examine a patient’s health in more depth as well as monitor progress.":
      "El PET detecta cambios moleculares; el CT muestra mejor los detalles anatómicos. Al combinarlos en un solo estudio, los médicos evalúan con más profundidad y pueden seguir la evolución.",
    "Preparing for your PET or PET/CT Scan":
      "Preparación para su PET o PET/CT",
    "You must fast for 4-6 hours prior to the diagnostic exam. If you are diabetic, you should speak to our office for specific instructions. To begin the PET part of the exam, your technician will give you a radiopharmaceutical injection. PET radiopharmaceuticals lose their radioactivity very quickly (between 2 minutes to 2 hours), and we apply a minimal amount. Within 10 minutes to 6 hours, all traces of radioactivity will be gone from your body. After the radiopharmaceutical is administered, our provider will advise you to wait between 30 minutes to an hour. This gives time for the medicine to distribute itself through your body. This typically takes 30 minutes to one hour, and you may relax in a soft chair as you wait. Once this period is over, your provider will take you to the PET/CT machine to begin the exam.":
      "Debe ayunar 4 a 6 horas antes del estudio. Si tiene diabetes, llame a la oficina para indicaciones específicas. Para la parte PET, el técnico le aplicará una inyección de radiofármaco. Estos pierden la radiactividad muy rápido (de 2 minutos a 2 horas) y usamos una cantidad mínima. Entre 10 minutos y 6 horas ya no quedarán rastros en el cuerpo. Después de la inyección, esperará de 30 minutos a una hora para que el medicamento se distribuya. Puede descansar en un sillón. Luego le llevarán al equipo PET/CT para iniciar el estudio.",
    "During the Scan": "Durante el estudio",
    "Your technician will help you lie down on the scanner’s cushioned table. The table will move slowly through the tube-shaped scanner as it acquires the information needed to generate diagnostic images. You will be asked to lie very still during the scan because movement can interfere with the results.":
      "El técnico le ayudará a recostarse en la mesa acolchada. La mesa se moverá despacio por el túnel mientras se obtienen las imágenes. Debe permanecer muy quieto, porque el movimiento puede afectar los resultados.",
    "During the CT portion of the exam you may be asked to hold your breath for a few seconds to minimize body movements. You may hear a humming noise during the exam, but you will not feel anything unusual. It is normal to feel the table vibrate while certain image locations are taken, but you can rest assured that the technician will monitor your progress at all times.":
      "En la parte de CT puede que le pidan contener la respiración unos segundos. Es posible que oiga un zumbido, pero no sentirá nada extraño. Es normal que la mesa vibre en algunos momentos; el técnico le vigilará en todo momento.",
    "The average PET/CT scan lasts from 35 to 45 minutes. To prepare adequately, allot 2 to 3 hours for your appointment to allow the radiopharmaceutical to distribute evenly.":
      "Un PET/CT suele durar de 35 a 45 minutos. Reserve de 2 a 3 horas para la cita, para que el radiofármaco se distribuya bien.",
    "After the Exam": "Después del estudio",
    "Once the PET/CT exam is complete, you may resume normal activity. You may help flush out the radiopharmaceuticals from your system by drinking plenty of water. You do not have to worry about extended radiation because radiopharmaceuticals exit the body within 10 hours.":
      "Cuando termine el PET/CT puede retomar su actividad normal. Beber mucha agua ayuda a eliminar el radiofármaco. No hay radiación prolongada: sale del cuerpo en unas 10 horas.",
    "In the meantime, our technician and provider will prepare your exam results to provide a detailed diagnosis and report. Our office may call to schedule a follow up so you can be fully informed on your health results.":
      "Mientras tanto, el técnico y el médico prepararán los resultados y un informe detallado. Es posible que le llamemos para una cita de seguimiento y explicarle los hallazgos.",
    "What is Nuclear Medicine?": "¿Qué es la medicina nuclear?",
    "Nuclear medicine is a specialty that uses radioactive tracers called radiopharmaceuticals to diagnose, treat, and analyze the body. Our PET and Single Photon Emission Computed Tomography (SPECT) scan technologies both use nuclear medicine to detect disease. When nuclear medicine is combined with special cameras, doctors can track how the tracers react with abnormalities in the body.":
      "La medicina nuclear usa trazadores radiactivos (radiofármacos) para diagnosticar, tratar y analizar el cuerpo. Nuestros equipos PET y SPECT usan medicina nuclear para detectar enfermedad. Con cámaras especiales, los médicos ven cómo reaccionan los trazadores ante anomalías.",
    "A SPECT helps doctors track and diagnose heart, bone, and gall bladder diseases. It can also detect internal bleeding. This makes it different from PET scans, which are used to observe tumors or cancer.":
      "El SPECT ayuda a diagnosticar enfermedades del corazón, los huesos y la vesícula, y puede detectar sangrado interno. Se diferencia del PET, que se usa más para tumores o cáncer.",
    "Some patients are concerned with the small exposure to radiation involved in nuclear medicine. However, the benefits of its ability to detect early stage diseases outweigh the small risk imposed by radiation. Our doctors and nurses will make sure to use as little radiation as possible to treat you.":
      "Algunos pacientes se preocupan por la pequeña exposición a radiación. Los beneficios de detectar enfermedades tempranas superan ese riesgo. Médicos y enfermeras usarán la menor radiación posible.",
    "Preparing for your SPECT Exam": "Preparación para su SPECT",
    "A SPECT scan is usually done at the same time as other types of scans that use a nuclear medicine gamma camera, so no extra preparation is required.":
      "El SPECT suele hacerse junto con otros estudios de cámara gamma, así que no se requiere una preparación extra.",
    "During your SPECT Exam": "Durante su SPECT",
    "You must fast for 4-6 hours prior to the diagnostic test.":
      "Debe ayunar 4 a 6 horas antes de la prueba.",
    "If you are diabetic, you should speak to our office for specific instructions.":
      "Si tiene diabetes, hable con nuestra oficina para indicaciones específicas.",
    "To begin the SPECT part of the exam, your technician will give you a radiopharmaceutical injection. PET radiopharmaceuticals lose their radioactivity very quickly (between 2 minutes to 2 hours), and we apply a minimal amount. Within 10 minutes to 6 hours, all traces of radioactivity will be gone from your body.":
      "Para la parte SPECT, el técnico le aplicará una inyección de radiofármaco. Estos pierden la radiactividad muy rápido (de 2 minutos a 2 horas) y usamos una cantidad mínima. Entre 10 minutos y 6 horas ya no quedarán rastros en el cuerpo.",
    "After the radiopharmaceutical is administered, our provider will advise you to wait between 30 minutes to an hour. This gives time for the medicine to distribute itself through your body.":
      "Después de la inyección, esperará de 30 minutos a una hora para que el medicamento se distribuya.",
    "For most studies, you will have to wait for the radiopharmaceutical to distribute itself through your body. This typically takes 30 minutes to one hour, and you may relax in a soft chair as you wait.":
      "En la mayoría de los estudios hay que esperar a que el radiofármaco se distribuya. Suele tomar de 30 minutos a una hora; puede descansar en un sillón.",
    "Once this period is over, your provider will take you to the SPECT machine to begin the exam.":
      "Cuando termine esa espera, le llevarán al equipo SPECT para iniciar el estudio.",
    "Once the SPECT exam is complete, you may resume normal activity. You may help flush out the radiopharmaceuticals from your system by drinking plenty of water.":
      "Cuando termine el SPECT puede retomar su actividad normal. Beber mucha agua ayuda a eliminar el radiofármaco.",
    "Our technician and provider will be ready to prepare your exam results to provide a detailed diagnosis and report. Our office may call to schedule a follow up so you can be fully informed on your health results.":
      "El técnico y el médico prepararán los resultados y un informe detallado. Es posible que le llamemos para una cita de seguimiento.",
    "Nuclear medicine machine.": "Equipo de medicina nuclear.",
    "Ultrasound & Echo": "Ultrasonido y eco",
    "Ultrasound and echo machine.": "Equipo de ultrasonido y eco.",
    "What is an Ultrasound & Echo?": "¿Qué es un ultrasonido y eco?",
    "An Ultrasound, also known as a Sonography or Ultrasonography, is a diagnostic procedure that allows doctors to view soft tissues in the body without radiation. The technology transmits high-frequency sound waves through the body. The resulting images can be turned into both photos and videos.":
      "El ultrasonido, también llamado sonografía o ultrasonografía, permite ver tejidos blandos sin radiación. Envía ondas de sonido de alta frecuencia a través del cuerpo. Las imágenes pueden ser fotos y videos.",
    "Ultrasounds capture scans of soft tissues like the gall bladder, liver, and kidneys. Unlike CT, PET, or SPECT scans, they only provide 2D images.":
      "El ultrasonido muestra tejidos blandos como vesícula, hígado y riñones. A diferencia del CT, PET o SPECT, las imágenes son en 2D.",
    "An echocardiogram (echo) is a special type of ultrasound to view the heart muscles and valves. It allows doctors to detect heart disease at its early stages and determine steps for further treatment. As a noninvasive procedure, it’s the preferred recommendation for patients who only need cardiac treatment.":
      "El ecocardiograma (eco) es un ultrasonido especial para ver músculos y válvulas del corazón. Permite detectar enfermedad cardíaca temprana y decidir el tratamiento. Al ser no invasivo, suele ser la opción preferida cuando solo se necesita evaluación cardíaca.",
    "Preparing for an Ultrasound & Echo": "Preparación para ultrasonido y eco",
    "To perform an Ultrasound & Echo exam, bring any previous radiology examinations you have had with you (such as ultrasound, MRI, X-ray or CT scans), so that they can be used for comparison and assessment.":
      "Para el ultrasonido y eco, traiga estudios de imagen previos (ultrasonido, resonancia, rayos X o CT) para compararlos.",
    "If you have diabetes or you are on any medications prescribed by your doctor, please contact your primary care provider or our office for any special preparation instructions.":
      "Si tiene diabetes o toma medicamentos recetados, hable con su médico de cabecera o con nuestra oficina para indicaciones especiales.",
    "Depending on the area of your body being examined, you may have more specific procedures. Do not hesitate to call our office, and we will guide you through your individual preparation plan.":
      "Según la zona a estudiar, puede haber indicaciones más específicas. Llámenos y le guiaremos en su preparación.",
    "During an Ultrasound & Echo": "Durante el ultrasonido y eco",
    "Our technician will ask you to lie down on a bed and the area to be examined is exposed while the rest of the body is covered. Clear gel is applied to the skin, so that the sound waves can pass easily into the area being examined. The sonographer will place the ‘transducer’ (a smooth hand-held device) onto this area using gentle pressure. The transducer is moved across the area with a sliding and rotating action to allow the image to project onto the screen.":
      "El técnico le pedirá recostarse; se descubre la zona a estudiar y el resto se cubre. Se aplica gel transparente para que pasen las ondas. El sonografista coloca el transductor (un dispositivo suave de mano) con presión suave y lo desliza y gira para proyectar la imagen en la pantalla.",
    "The sonographer takes still photographs from the moving images on the screen.":
      "El sonografista toma fotografías de las imágenes en movimiento de la pantalla.",
    "During the examination, you might be asked to do some simple movements to improve the quality of the imaging, such as taking in a deeper breath to view an organ in greater depth.":
      "Puede que le pidan movimientos simples para mejorar la imagen, como inspirar más profundo para ver un órgano con más detalle.",
    "On average, an Ultrasound & Echo takes 30 minutes to complete. After, you are free to resume normal activity.":
      "En promedio, el ultrasonido y eco dura 30 minutos. Después puede retomar su actividad normal.",
    "After the Ultrasound & Echo": "Después del ultrasonido y eco",
  };

  var ht = {
    Home: "Akèy",
    "About us": "Sou nou",
    Staff: "Anplwaye",
    Physicians: "Doktè",
    Facility: "Etablisman",
    Technology: "Teknoloji",
    "Insurance Providers": "Konpayi asirans",
    Services: "Sèvis",
    "Interventional Radiology": "Radyoloji entèvansyonèl",
    "PET/CT": "PET/CT",
    "Nuclear Medicine": "Medsin nikleyè",
    "Ultrasound/Echo": "Itrason/Eko",
    Contact: "Kontak",
    "Book an appointment": "Pran yon randevou",
    "Contact details": "Detay kontak",
    "Book your appointment now": "Pran randevou ou kounye a",
    "See full profile on U.S. News": "Gade pwofil konplè sou U.S. News",
    "Jump to section": "Ale nan seksyon",
    "Jump to Physician": "Ale nan doktè",
    "Diagnostic & Interventional Radiology Specialist":
      "Espesyalis radyoloji dyagnostik ak entèvansyonèl",
    "Fellowship-trained, 2011-2012 MedStar Georgetown University Hospital (Washington, DC)":
      "Fòmasyon fellowship, 2011-2012, MedStar Georgetown University Hospital (Washington, DC)",
    "Expertise in peripheral arterial disease, dialysis access, central venous reconstruction, men's health, prostate artery embolization, varicocele, urinary & biliary diversion, interventional oncology and genicular artery embolization.":
      "Ekspètiz nan maladi atè periferal, aksè dyaliz, rekonstrisyon venn santral, sante gason, embolizasyon atè pwostat, varikosèl, diversion urinè ak bilyè, onkoloji entèvansyonèl, ak embolizasyon atè jenikilè.",
    "Back to top": "Tounen anwo",
    "9 AM to 5 PM": "9 AM rive 5 PM",
    Pages: "Paj",
    Language: "Lang",
    Primary: "Prensipal",
    "Gables Radiology Associates P.A. in Doral":
      "Gables Radiology Associates P.A. nan Doral",
    "Offers compassionate patient care, specializing in:":
      "Ofri swen pasyan ak konpasyon, espesyalize nan:",
    "Cardiac PET": "PET kadyak",
    "CT Angiogram": "Anjyogram CT",
    "Imaging Studies": "Etid imaj",
    "Interventional Pain Management": "Jesyon doulè entèvansyonèl",
    "Nuclear Medicine Studies": "Etid medsin nikleyè",
    "Oncology PET": "PET onkoloji",
    "Peripheral Vascular Studies": "Etid vaskilè periferik",
    "PET/CT Scans": "Eskan PET/CT",
    Ultrasound: "Itrason",
    "Vascular Studies": "Etid vaskilè",
    "Photo / video": "Foto / videyo",
    "Photo or video placeholder": "Espas pou foto oswa videyo",
    "Contact us": "Kontakte nou",
    "Office hours": "Orè biwo",
    "Partner centers": "Sant patnè",
    "Monday to Friday": "Lendi rive vandredi",
    "6 AM to 6 PM for office hours": "6 AM rive 6 PM pou orè biwo",
    "9 AM to 5 PM for deliveries": "9 AM rive 5 PM pou livrezon",
    "Gables PET Imaging Center - Cardiac services":
      "Gables PET Imaging Center - Sèvis kadyak",
    "Opens in a new tab": "Ouvri nan yon nouvo onglet",
    "Open in Google Maps": "Ouvri nan Google Maps",
    Fax: "Faks",
    "ACR Diagnostic Imaging Center of Excellence":
      "Sant Ekselans Imaj Dyagnostik ACR",
    "ACR accredited facility": "Etablisman akredite pa ACR",
    "Ultrasounds & X-Rays": "Itrason ak reyon X",
    "Our staff at Gables Radiology Associates include our interventional radiologists, nurses, CT Techs, and clerical assistants. But they all share one thing in common: compassion.":
      "Ekip Gables Radiology Associates gen radyològ entèvansyonèl, enfimyè, teknisyen CT, ak asistan administratif. Yo tout gen yon bagay an komen: konpasyon.",
    "We understand that patients struggling with vascular diseases (PAD), or other potential diagnoses want to receive their treatment pain-free, and with complete comfort. So we aim to provide upmost patient care with the least invasive technology possible.":
      "Nou konprann pasyan ki gen maladi vaskilè (PAD) oswa lòt dyagnostik vle trete san doulè, ak tout konfò. Se pou sa nou chèche pi bon swen ak teknoloji ki pi mwens envazif.",
    "Here, our physicians have more than 20 years of experience in doing just that. We provide a variety of services, which include:":
      "Doktè nou yo gen plis pase 20 ane eksperyans nan sa. Nou ofri plizyè sèvis, tankou:",
    Biopsies: "Byopsi",
    "Dialysis access declots": "Debloke aksè dyaliz",
    Kyphoplasty: "Kifoplastie",
    "Nuclear medicine studies": "Etid medsin nikleyè",
    "Oncology PET/CT": "PET/CT onkoloji",
    "Peripheral vascular intervention": "Entèvansyon vaskilè periferik",
    "Our aim is to see our patient’s health get better with no unnecessary stress, and no more pain.":
      "Objektif nou se wè sante pasyan an amelyore, san estrès initil, epi san plis doulè.",
    "If you have any questions or concerns, our staff’s doors are open everyday to help support you toward better health.":
      "Si ou gen kesyon oswa enkyetid, pòt ekip nou an ouvri chak jou pou ede w rive nan pi bon sante.",
    "Gables Radiology Associates is located at a 7000 sq ft. facility that includes separate rooms for vascular surgery, patient consultations, and PET / CT scans.":
      "Gables Radiology Associates nan yon etablisman 7,000 pye kare, ak chanm separe pou chiriji vaskilè, konsiltasyon, ak eskan PET/CT.",
    "Each room is situated separately for patient comfort and privacy. At the same time, our facility is set up to facilitate direct communication between the patients and staff.":
      "Chak chanm separe pou konfò ak vi prive pasyan an. An menm tan, etablisman an fèt pou fasilite kominikasyon dirèk ant pasyan ak anplwaye.",
    "We know that those struggling with PAD want to have quick, compassionate, and effective treatment. Our office’s set up provides just that, and includes extra space to accommodate unique patient needs. So you can be confident that you will receive treatment with minimum risk and faster results.":
      "Nou konnen moun ki gen PAD vle trete rapid, ak konpasyon, epi efikas. Biwo a òganize konsa, ak espas siplemantè pou bezwen espesyal. Ou ka gen konfyans w ap trete ak mwens risk epi pi vit rezilta.",
    "Facility gallery": "Galeri etablisman an",
    Reception: "Resepsyon",
    "Patient waiting room.": "Sal datant.",
    "Front desk reception": "Resepsyon",
    "Consult rooms": "Chanm konsiltasyon",
    "Consult room 1": "Chanm konsiltasyon 1",
    "Consult room 2": "Chanm konsiltasyon 2",
    "Scan waiting room": "Sal datant eskàn",
    "Treatment rooms": "Chanm trete",
    "CT reading room": "Chanm lekti CT",
    "PET/CT room": "Chanm PET/CT",
    "Ultrasound room": "Chanm itrason",
    "Surgery room": "Sal operasyon",
    "Surgery room.": "Sal operasyon.",
    "Recovery areas": "Zòn rekiperasyon",
    "Recovery room, next to nurse station":
      "Chanm rekiperasyon, bò estasyon enfimyè",
    "Nurse station": "Estasyon enfimyè",
    "Recovery room.": "Chanm rekiperasyon.",
    "Enlarged photo": "Foto agrandi",
    "Photo viewer": "Gadè foto",
    "Close photo": "Fèmen foto",
    "Previous photo": "Foto anvan",
    "Next photo": "Pwochen foto",
    Equipment: "Ekipman",
    "To be added.": "Pou ajoute.",
    "The OEC 9900 Elite is designed to deliver superb clinical images during both simple and challenging imaging cases, with fast and easy positioning.":
      "OEC 9900 Elite fèt pou bay imaj klinik ekselan nan ka senp ak ka difisil, ak yon pozisyon rapid epi fasil.",
    "Imaging profiles optimize your captures to compensate for bone and tissue. With the exclusive SmartView pivot joint, you can capture true lateral views regardless of the imaging angle, minimizing the need for repeated exposures. Features like articulating hi def monitors, SmartMetal distortion control, and patented DRM technology mean any OEC 9900 Elite you choose will provide superb images.":
      "Pwofil imaj yo optimize kaptire pou konpanse zo ak tisi. Ak jwenti SmartView, ou ka pran vre vi lateral kèlkeswa ang lan, epi redwi ekspoze repeté. Monitè wo definisyon ki atikile, kontwòl distòsyon SmartMetal, ak teknoloji DRM vle di nenpòt OEC 9900 Elite ap bay imaj ekselan.",
    "The GE Millennium MG is a modular, general purpose imaging system capable of static, dynamic, whole body (WB), multi-gated cardiac, tomographic, and gated tomographic nuclear medicine procedures. The Millennium MG features optional real-time body-contoured SPECT whole body scans, as well as ACuscan, an optional transmission attenuation correction system for SPECT and Gated SPECT scans.":
      "GE Millennium MG se yon sistèm imaj modilè pou pwosedi medsin nikleyè estatik, dinamik, tout kò, kadyak senkronize, tomografik, ak tomografik senkronize. Li ofri SPECT tout kò ak kontou kò an tan reyèl, ansanm ak ACuscan, yon sistèm opsyonèl pou korije atenuasyon nan SPECT ak SPECT senkronize.",
    "The Vivid 9 quickly brings you information with high contrast and spatial resolution - even for patients with body types or conditions that make them difficult to scan. Our probe technology pairs with our new imaging platform to capture data from every channel in the probe. Navigate smooth, continuous and detailed images with ease via new enhancements in both color and clarity.":
      "Vivid 9 ba ou enfòmasyon rapid ak gwo kontras ak rezolisyon espas, menm pou pasyan ki difisil pou eskane. Teknoloji pwòb la ak platfòm imaj la pran done nan chak chanèl. Ou ka gade imaj lis, kontinyèl, ak detay gras a amelyorasyon koulè ak klète.",
    "As a result, now you can empower your care team with the expanded advantages and artificial intelligence of the Vivid 9 ultrasound system. Diagnose more confidently with the help of enhanced 2D and color image quality. Accelerate exams via extended automatic Doppler measurements for TEE and TTE. Gain reproducible results with advanced capabilities for quantifying heart function and ejection fraction. All so you can make every moment count with patients – seeing problems clearly and quickly, performing procedures with great precision … and providing Patient Care. Elevated.":
      "Konsa, ekip swen an ka itilize avantaj ak entèlijans atifisyèl sistèm itrason Vivid 9. Fè dyagnostik ak plis konfyans gras a pi bon kalite imaj 2D ak koulè. Pi vit egzamen yo ak mezi Doppler otomatik pou TEE ak TTE. Jwenn rezilta ki repwodib pou mezire fonksyon kè ak fraksyon ejèksyon. Pou chak moman ak pasyan an konte: wè pwoblèm klè, fè pwosedi avèk presizyon, epi ofri swen ki wo nivo.",
    "Vascular & Interventional Radiology Specialist":
      "Espesyalis radyoloji vaskilè ak entèvansyonèl",
    "Dr. Aldo Gonzalez-Beicos, MD, is a highly skilled Vascular and Interventional Radiology Specialist with extensive training and experience in advanced image-guided procedures. He is a dedicated member of the Society of Interventional Radiology, demonstrating his commitment to excellence and innovation in the field.":
      "Dr. Aldo Gonzalez-Beicos, MD, se yon espesyalis radyoloji vaskilè ak entèvansyonèl, ak anpil fòmasyon nan pwosedi gide pa imaj. Li se manm Society of Interventional Radiology, ki montre angajman li pou ekselans ak inovasyon.",
    "Dr. Gonzalez-Beicos earned his medical degree from the Luis Razetti School of Medicine in Caracas, Venezuela. He continued his medical training with an internship at St. Elizabeth Medical Center–Tufts University in Boston, Massachusetts. He then completed his residency at St. Raphael–Yale School of Medicine in New Haven, Connecticut, where he honed his expertise in diagnostic and interventional imaging. Further advancing his specialization, he pursued a fellowship at New York University Langone Medical Center in New York, New York, where he received comprehensive training in complex vascular and interventional radiology procedures.":
      "Dr. Gonzalez-Beicos pran diplòm medikal li nan lekòl medsin Luis Razetti nan Caracas, Venezyela. Li fè entèn li nan St. Elizabeth Medical Center–Tufts University nan Boston, Massachusetts. Apre sa, li fini rezidans li nan St. Raphael–Yale School of Medicine nan New Haven, Connecticut, kote li ranfòse ekspètiz li nan imaj dyagnostik ak entèvansyonèl. Li fè yon fellowship nan NYU Langone Medical Center nan New York, ak fòmasyon konplè nan pwosedi vaskilè ak entèvansyonèl konplèks.",
    "With a strong academic background and a passion for patient-centered care, Dr. Gonzalez-Beicos is dedicated to providing cutting-edge, minimally invasive treatments that improve patient outcomes. His expertise covers a wide range of vascular and interventional radiology procedures, utilizing the latest technologies to ensure the highest standard of care.":
      "Avèk yon fòmasyon akademik solid ak pasyon pou swen ki mete pasyan an nan sant, Dr. Gonzalez-Beicos ofri trete modèn ki pa anpil envazif. Ekspètiz li kouvri anpil pwosedi vaskilè ak entèvansyonèl, ak dènye teknoloji yo.",
    "Diagnostic Radiologist": "Radyològ dyagnostik",
    "Dr. Kambiz Hassanzadeh, MD is a Diagnostic Radiologist with a Fellowship in Nuclear Medicine and PET. He has been practicing for over 19 years, and he graduated from the University of Hamburg School of Medicine in Germany in 1993. Since then, he has worked in several prestigious fellowships, including as an intern at Johns Hopkins University, and with Doctors without Borders.":
      "Dr. Kambiz Hassanzadeh, MD, se yon radyològ dyagnostik ak fellowship nan medsin nikleyè ak PET. Li pratike depi plis pase 19 ane. Li gradye nan Inivèsite Hamburg nan Almay an 1993. Depi lè sa a, li fè plizyè fellowship prestijye, tankou entèn nan Johns Hopkins, epi li travay ak Medsen San Fwontyè.",
    "Following his work with Johns Hopkins, he studied Nuclear Medicine at the University of Utah, and Diagnostic Radiology at both the University of Minnesota and Jackson Memorial Hospital. He is widely inclusive in his scope, speaking English, German, Farsi, Azari and Turkish.":
      "Apre Johns Hopkins, li etidye medsin nikleyè nan University of Utah, ak radyoloji dyagnostik nan University of Minnesota ak Jackson Memorial Hospital. Li pale angle, alman, farsi, azari, ak tik.",
    "We accept the following insurance providers. If your provider is not shown here, we can still work with you to verify if you’re eligible via out of network benefits.":
      "Nou aksepte konpayi asirans sa yo. Si pa w la pa parèt, nou ka toujou verifye si w kalifye ak benefis andeyò rezo a.",
    "Search insurance providers": "Chèche konpayi asirans",
    "No matching insurance providers.": "Pa gen konpayi asirans ki koresponn.",
    "If you believe you may be eligible for an appointment, feel free to contact us and our team will help you verify your policy.":
      "Si ou panse ou ka kalifye pou yon randevou, kontakte nou epi ekip la ap ede w verifye kontra asirans ou.",
    "Interventional Radiology & Pain Management":
      "Radyoloji entèvansyonèl ak jesyon doulè",
    "What is it?": "Kisa sa ye?",
    "We specialize in Peripheral Artery Disease (PAD) and our physicians have more than 20 years managing PAD. Interventional Radiology (IR) is a minimally invasive medical specialty that treats such painful conditions without major surgery.":
      "Nou espesyalize nan maladi atè periferik (PAD) epi doktè nou yo gen plis pase 20 ane eksperyans. Radyoloji entèvansyonèl (IR) se yon espesyalite ki trete kondisyon douloure sa yo san gwo operasyon.",
    "Some IR procedures we provide include catheter insertion, stent replacement. We also offer needle biopsies, which involves taking soft tissue through the needle to study it for disease. In addition, pain and neck pain can be healed through kyphoplasty, wherein the doctor injects a cement mixture into the spine to increase its strength and reduce pain.":
      "Kèk pwosedi IR nou ofri: mete katetè, ranplase stent. Nou fè byopsi ak zegwi tou, pou pran tisi mou epi etidye li. Doulè ak doulè nan kou ka trete ak kifoplastie, kote doktè a enjekte yon melanj siman nan kolòn vètebral la pou ranfòse li epi diminye doulè.",
    "Due to its noninvasive nature, the recovery time or IR is much shorter than for surgery. This makes it an efficient way to treat and manage pain with less risks of complications.":
      "Paske li pa anpil envazif, tan rekiperasyon IR pi kout pase chiriji. Se yon fason efikas pou trete doulè, ak mwens risk konplikasyon.",
    "IR Procedures": "Pwosedi IR",
    "Interventional radiology contains a wide range of different procedures. Your preparation instructions for your procedure may vary. Below, we provide a list of all the interventional radiology & pain management procedures we provide:":
      "Radyoloji entèvansyonèl gen anpil pwosedi diferan. Enstriksyon preparasyon yo ka varye. Men lis pwosedi radyoloji entèvansyonèl ak jesyon doulè nou ofri:",
    "Abdominal Angiograms": "Anjyogram abdominal",
    "Catheter Placements": "Mete katetè",
    "Endovenous Ablation": "Ablasyon andovenèz",
    "PAD & Pain Management": "PAD ak jesyon doulè",
    "PET Scans": "Eskan PET",
    "Positron Emission Tomography (PET) is a medical imaging technology that allows physicians to visualize the body's abnormal cellular activity. PET scans produce digital pictures that can, in many cases, aid the physician in identifying several forms of cancer, damaged heart tissue and brain disorders.":
      "Tomografi emisyon pozitron (PET) pèmèt doktè yo wè aktivite selilè ki pa nòmal. Imaj dijital yo ka ede idantifye plizyè fòm kansè, tisi kè ki domaje, ak pwoblèm nan sèvo.",
    "A PET scan is very different from ultrasound, X-ray, MRI, or computerized tomography (CT) scans, which detect changes in the body structure or anatomy, such as a sizeable tumor or musculoskeletal injury. A PET scan can help physicians distinguish between living and dead tissue or between benign and malignant disorders, whereas other imaging technologies merely confirm the presence of a mass or abnormality.":
      "Yon PET trè diferan de itrason, reyon X, MRI, oswa CT, ki detekte chanjman nan estrikti kò a, tankou yon timè oswa yon blesi. PET ede distenge tisi vivan ak tisi mouri, oswa pwoblèm beneny ak maleny, pandan lòt teknoloji jis konfime gen yon mas oswa yon anomali.",
    "Since a PET scan images the biology of disorders at the molecular level, it can help the physician detect irregularities in cellular activity at a very early stage, generally before anatomic changes are visible. A PET scan can, in many cases, help identify disease earlier and more specifically than ultrasound, X-ray, MRI or CT scans.":
      "Paske PET montre byoloji a nan nivo molekilè, li ka detekte iregilarite selilè trè bonè, souvan anvan chanjman anatomik vizib. Nan anpil ka, li idantifye maladi pi bonè epi pi presizeman pase itrason, reyon X, MRI oswa CT.",
    "PET / CT Scans": "Eskan PET/CT",
    "A Computed Topography (CT) scan is a medical procedure that uses a series of X Ray beams to take a “sliced” image of the body. When these images are combined, it provides a 3D model for doctors to observe the patient’s soft tissues, bones, and organs for abnormalities.":
      "Yon CT itilize reyon X pou pran imaj an tranche nan kò a. Lè yo mete yo ansanm, yo fòme yon modèl 3D pou wè tisi mou, zo, ak ògàn pou chèche anomali.",
    "While PET scans can detect molecular changes, CT scans are better equipped to detect large-scale details of the patient’s anatomy. By combining both scans into one procedure, doctors can both examine a patient’s health in more depth as well as monitor progress.":
      "PET detekte chanjman molekilè; CT pi bon pou detay anatomi. Lè yo konbine tou de nan yon sèl pwosedi, doktè yo ka egzamine pi byen epi swiv pwogrè.",
    "Preparing for your PET or PET/CT Scan": "Preparasyon pou PET oswa PET/CT ou",
    "You must fast for 4-6 hours prior to the diagnostic exam. If you are diabetic, you should speak to our office for specific instructions. To begin the PET part of the exam, your technician will give you a radiopharmaceutical injection. PET radiopharmaceuticals lose their radioactivity very quickly (between 2 minutes to 2 hours), and we apply a minimal amount. Within 10 minutes to 6 hours, all traces of radioactivity will be gone from your body. After the radiopharmaceutical is administered, our provider will advise you to wait between 30 minutes to an hour. This gives time for the medicine to distribute itself through your body. This typically takes 30 minutes to one hour, and you may relax in a soft chair as you wait. Once this period is over, your provider will take you to the PET/CT machine to begin the exam.":
      "Ou dwe fè jèn 4 a 6 èdtan anvan egzamen an. Si ou gen dyabèt, pale ak biwo a pou enstriksyon espesyal. Pou pati PET, teknisyen an ap ba ou yon piki radyo-famasetik. Yo pèdi radyoaktivite yo trè vit (2 minit rive 2 èdtan), epi nou itilize yon ti kantite. Ant 10 minit ak 6 èdtan, tout tras ap disparèt. Apre piki a, w ap tann 30 minit rive inèdtan pou medikaman an gaye nan kò a. Ou ka poze nan yon chèz. Apre sa, yo mennen w nan machin PET/CT la.",
    "During the Scan": "Pandan eskan an",
    "Your technician will help you lie down on the scanner’s cushioned table. The table will move slowly through the tube-shaped scanner as it acquires the information needed to generate diagnostic images. You will be asked to lie very still during the scan because movement can interfere with the results.":
      "Teknisyen an ap ede w kouche sou tab ki gen kousen. Tab la ap deplase dousman nan tinèl la pandan l pran imaj. Ou dwe rete trè trankil, paske mouvman ka afekte rezilta yo.",
    "During the CT portion of the exam you may be asked to hold your breath for a few seconds to minimize body movements. You may hear a humming noise during the exam, but you will not feel anything unusual. It is normal to feel the table vibrate while certain image locations are taken, but you can rest assured that the technician will monitor your progress at all times.":
      "Pandan pati CT a, yo ka mande w kenbe souf ou kèk segonn. Ou ka tande yon bri, men ou p ap santi anyen etranj. Li nòmal pou tab la vibre pafwa; teknisyen an ap sipèvize w tout tan.",
    "The average PET/CT scan lasts from 35 to 45 minutes. To prepare adequately, allot 2 to 3 hours for your appointment to allow the radiopharmaceutical to distribute evenly.":
      "Yon PET/CT an mwayèn dire 35 a 45 minit. Rezève 2 a 3 èdtan pou randevou a, pou radyo-famasetik la gaye byen.",
    "After the Exam": "Apre egzamen an",
    "Once the PET/CT exam is complete, you may resume normal activity. You may help flush out the radiopharmaceuticals from your system by drinking plenty of water. You do not have to worry about extended radiation because radiopharmaceuticals exit the body within 10 hours.":
      "Lè PET/CT a fini, ou ka rekòmanse aktivite nòmal. Bwè anpil dlo ede retire radyo-famasetik la. Pa gen radyasyon ki dire lontan: li soti nan kò a anndan 10 èdtan.",
    "In the meantime, our technician and provider will prepare your exam results to provide a detailed diagnosis and report. Our office may call to schedule a follow up so you can be fully informed on your health results.":
      "Pandan tan sa a, teknisyen ak doktè a ap prepare rezilta yo ak yon rapò detaye. Biwo a ka rele w pou yon swivi pou eksplike w rezilta sante ou.",
    "What is Nuclear Medicine?": "Kisa medsin nikleyè ye?",
    "Nuclear medicine is a specialty that uses radioactive tracers called radiopharmaceuticals to diagnose, treat, and analyze the body. Our PET and Single Photon Emission Computed Tomography (SPECT) scan technologies both use nuclear medicine to detect disease. When nuclear medicine is combined with special cameras, doctors can track how the tracers react with abnormalities in the body.":
      "Medsin nikleyè sèvi ak trasè radyoaktif (radyo-famasetik) pou dyagnostike, trete, ak analize kò a. PET ak SPECT nou yo itilize medsin nikleyè pou detekte maladi. Avèk kamera espesyal, doktè yo ka swiv kijan trasè yo reyaji ak anomali.",
    "A SPECT helps doctors track and diagnose heart, bone, and gall bladder diseases. It can also detect internal bleeding. This makes it different from PET scans, which are used to observe tumors or cancer.":
      "SPECT ede doktè yo dyagnostike maladi kè, zo, ak vesik, epi li ka detekte senyen andedan. Li diferan de PET, ki plis pou timè oswa kansè.",
    "Some patients are concerned with the small exposure to radiation involved in nuclear medicine. However, the benefits of its ability to detect early stage diseases outweigh the small risk imposed by radiation. Our doctors and nurses will make sure to use as little radiation as possible to treat you.":
      "Kèk pasyan enkyete pou ti ekspoze radyasyon nan medsin nikleyè. Men benefis detekte maladi byen bonè pi gwo pase ti risk sa a. Doktè ak enfimyè yo ap itilize pi piti radyasyon posib.",
    "Preparing for your SPECT Exam": "Preparasyon pou SPECT ou",
    "A SPECT scan is usually done at the same time as other types of scans that use a nuclear medicine gamma camera, so no extra preparation is required.":
      "SPECT anjeneral fèt an menm tan ak lòt eskan kamera gama, kidonk pa bezwen preparasyon siplemantè.",
    "During your SPECT Exam": "Pandan SPECT ou",
    "You must fast for 4-6 hours prior to the diagnostic test.":
      "Ou dwe fè jèn 4 a 6 èdtan anvan tès la.",
    "If you are diabetic, you should speak to our office for specific instructions.":
      "Si ou gen dyabèt, pale ak biwo nou an pou enstriksyon espesyal.",
    "To begin the SPECT part of the exam, your technician will give you a radiopharmaceutical injection. PET radiopharmaceuticals lose their radioactivity very quickly (between 2 minutes to 2 hours), and we apply a minimal amount. Within 10 minutes to 6 hours, all traces of radioactivity will be gone from your body.":
      "Pou pati SPECT, teknisyen an ap ba ou yon piki radyo-famasetik. Yo pèdi radyoaktivite yo trè vit (2 minit rive 2 èdtan), epi nou itilize yon ti kantite. Ant 10 minit ak 6 èdtan, tout tras ap disparèt.",
    "After the radiopharmaceutical is administered, our provider will advise you to wait between 30 minutes to an hour. This gives time for the medicine to distribute itself through your body.":
      "Apre piki a, w ap tann 30 minit rive inèdtan pou medikaman an gaye nan kò a.",
    "For most studies, you will have to wait for the radiopharmaceutical to distribute itself through your body. This typically takes 30 minutes to one hour, and you may relax in a soft chair as you wait.":
      "Pou pifò etid, w ap tann radyo-famasetik la gaye. Sa pran 30 minit rive inèdtan; ou ka poze nan yon chèz.",
    "Once this period is over, your provider will take you to the SPECT machine to begin the exam.":
      "Lè tan sa a fini, yo mennen w nan machin SPECT la pou kòmanse egzamen an.",
    "Once the SPECT exam is complete, you may resume normal activity. You may help flush out the radiopharmaceuticals from your system by drinking plenty of water.":
      "Lè SPECT la fini, ou ka rekòmanse aktivite nòmal. Bwè anpil dlo ede retire radyo-famasetik la.",
    "Our technician and provider will be ready to prepare your exam results to provide a detailed diagnosis and report. Our office may call to schedule a follow up so you can be fully informed on your health results.":
      "Teknisyen ak doktè a ap prepare rezilta yo ak yon rapò detaye. Biwo a ka rele w pou yon swivi.",
    "Nuclear medicine machine.": "Machin medsin nikleyè.",
    "Ultrasound & Echo": "Itrason ak eko",
    "Ultrasound and echo machine.": "Machin itrason ak eko.",
    "What is an Ultrasound & Echo?": "Kisa itrason ak eko ye?",
    "An Ultrasound, also known as a Sonography or Ultrasonography, is a diagnostic procedure that allows doctors to view soft tissues in the body without radiation. The technology transmits high-frequency sound waves through the body. The resulting images can be turned into both photos and videos.":
      "Itrason, yo rele tou sonografi, pèmèt doktè yo wè tisi mou san radyasyon. Teknoloji a voye ond son wo frekans nan kò a. Imaj yo ka vin foto ak videyo.",
    "Ultrasounds capture scans of soft tissues like the gall bladder, liver, and kidneys. Unlike CT, PET, or SPECT scans, they only provide 2D images.":
      "Itrason montre tisi mou tankou vesik, fwa, ak ren. Kontrèman ak CT, PET, oswa SPECT, imaj yo se 2D sèlman.",
    "An echocardiogram (echo) is a special type of ultrasound to view the heart muscles and valves. It allows doctors to detect heart disease at its early stages and determine steps for further treatment. As a noninvasive procedure, it’s the preferred recommendation for patients who only need cardiac treatment.":
      "Ekokadyogram (eko) se yon itrason espesyal pou wè misk ak valv kè a. Li pèmèt detekte maladi kè byen bonè epi deside trete. Kòm li pa envazif, se souvan chwa pi bon pou pasyan ki bezwen evalyasyon kadyak sèlman.",
    "Preparing for an Ultrasound & Echo": "Preparasyon pou itrason ak eko",
    "To perform an Ultrasound & Echo exam, bring any previous radiology examinations you have had with you (such as ultrasound, MRI, X-ray or CT scans), so that they can be used for comparison and assessment.":
      "Pou itrason ak eko, pote ansyen etid radyoloji (itrason, MRI, reyon X oswa CT) pou konparezon.",
    "If you have diabetes or you are on any medications prescribed by your doctor, please contact your primary care provider or our office for any special preparation instructions.":
      "Si ou gen dyabèt oswa w ap pran medikaman, pale ak doktè prensipal ou oswa biwo nou an pou enstriksyon espesyal.",
    "Depending on the area of your body being examined, you may have more specific procedures. Do not hesitate to call our office, and we will guide you through your individual preparation plan.":
      "Selon zòn kò a y ap egzamine, ka gen enstriksyon pi espesifik. Rele biwo a, n ap gide w.",
    "During an Ultrasound & Echo": "Pandan itrason ak eko",
    "Our technician will ask you to lie down on a bed and the area to be examined is exposed while the rest of the body is covered. Clear gel is applied to the skin, so that the sound waves can pass easily into the area being examined. The sonographer will place the ‘transducer’ (a smooth hand-held device) onto this area using gentle pressure. The transducer is moved across the area with a sliding and rotating action to allow the image to project onto the screen.":
      "Teknisyen an ap mande w kouche; yo dekouvri zòn nan epi kouvri rès kò a. Yo mete jèl transparan pou ond yo pase. Sonografis la mete transdiktè a (yon ti aparèy nan men) ak presyon dous, epi li glise ak vire l pou imaj la parèt sou ekran an.",
    "The sonographer takes still photographs from the moving images on the screen.":
      "Sonografis la pran foto nan imaj k ap deplase sou ekran an.",
    "During the examination, you might be asked to do some simple movements to improve the quality of the imaging, such as taking in a deeper breath to view an organ in greater depth.":
      "Pandan egzamen an, yo ka mande w fè mouvman senp pou amelyore imaj la, tankou pran yon gwo souf pou wè yon ògàn pi byen.",
    "On average, an Ultrasound & Echo takes 30 minutes to complete. After, you are free to resume normal activity.":
      "An mwayèn, itrason ak eko pran 30 minit. Apre sa, ou ka rekòmanse aktivite nòmal.",
    "After the Ultrasound & Echo": "Apre itrason ak eko",
  };

  var STRINGS = { es: es, ht: ht };

  function inLangChrome(el) {
    return el.closest && el.closest(".lang-select");
  }

  function translateValue(lang, original) {
    var key = norm(original);
    if (!key) {
      return original;
    }
    if (lang === "en") {
      return original;
    }
    var dict = STRINGS[lang] || {};
    if (dict[key]) {
      return dict[key];
    }
    return original;
  }

  function applyText(el, lang) {
    if (!el.hasAttribute("data-i18n-orig")) {
      el.setAttribute("data-i18n-orig", el.innerHTML);
    }
    var original = el.getAttribute("data-i18n-orig");
    var next = translateValue(lang, norm(original));
    if (lang === "en") {
      if (el.innerHTML !== original) {
        el.innerHTML = original;
      }
      return;
    }
    if (next !== norm(original)) {
      if (original.indexOf("<br") !== -1) {
        el.innerHTML = next;
      } else {
        el.textContent = next;
      }
    }
  }

  function applyAttr(el, attr, lang) {
    var flag = "data-i18n-orig-" + attr;
    if (!el.hasAttribute(flag)) {
      var current = el.getAttribute(attr);
      if (current == null) {
        return;
      }
      el.setAttribute(flag, current);
    }
    var original = el.getAttribute(flag);
    el.setAttribute(attr, translateValue(lang, original));
  }

  function walk(el, lang) {
    if (!el || el.nodeType !== 1 || SKIP_TAGS[el.tagName]) {
      return;
    }
    if (inLangChrome(el) && el !== document.documentElement) {
      var kids = el.children;
      for (var i = 0; i < kids.length; i += 1) {
        walk(kids[i], lang);
      }
      return;
    }

    for (var a = 0; a < ATTRS.length; a += 1) {
      if (el.hasAttribute(ATTRS[a]) || el.hasAttribute("data-i18n-orig-" + ATTRS[a])) {
        applyAttr(el, ATTRS[a], lang);
      }
    }

    var childEls = el.children;
    var hasComplex = false;
    for (var c = 0; c < childEls.length; c += 1) {
      var tag = childEls[c].tagName;
      if (tag !== "BR" && tag !== "WBR" && !SKIP_TAGS[tag]) {
        hasComplex = true;
        break;
      }
    }

    if (!hasComplex && norm(el.textContent)) {
      applyText(el, lang);
      return;
    }

    for (var n = 0; n < childEls.length; n += 1) {
      walk(childEls[n], lang);
    }
  }

  function setLang(lang) {
    if (!NAMES[lang]) {
      lang = "en";
    }
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {}
    document.documentElement.lang = HTML_LANG[lang];
    if (document.title) {
      if (!document.documentElement.hasAttribute("data-i18n-orig-title")) {
        document.documentElement.setAttribute(
          "data-i18n-orig-title",
          document.title
        );
      }
      document.title = translateValue(
        lang,
        document.documentElement.getAttribute("data-i18n-orig-title")
      );
    }
    walk(document.body, lang);

    var label = document.querySelector(".lang-toggle-main > span");
    if (label) {
      label.textContent = NAMES[lang];
    }
    var buttons = document.querySelectorAll(".lang-menu [data-lang]");
    for (var i = 0; i < buttons.length; i += 1) {
      if (buttons[i].getAttribute("data-lang") === lang) {
        buttons[i].setAttribute("aria-current", "true");
      } else {
        buttons[i].removeAttribute("aria-current");
      }
    }
  }

  function current() {
    try {
      return localStorage.getItem(STORAGE_KEY) || "en";
    } catch (err) {
      return "en";
    }
  }

  window.GRAI18n = {
    setLang: setLang,
    current: current,
    names: NAMES,
  };

  setLang(current());
})();
