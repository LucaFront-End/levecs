// Contenido editorial de las fichas. Los casos describen situaciones ilustrativas.
type Pair = [string, string];

interface ServiceGuide {
  accent: string;
  intro: string;
  signals: [string, string, string, string];
  stages: [Pair, Pair, Pair, Pair];
  before: string;
  after: string;
  questions: [Pair, Pair, Pair];
}

export const serviceGuides = {
  fwaas: {
    accent: '(FWaaS)',
    intro: 'Decide qué conexiones necesita cada sede. LEVECS administra tus firewalls, mantiene las licencias al día y revisa los accesos a medida que cambia tu negocio.',
    signals: ['Usuarios', 'Sucursales', 'Aplicaciones', 'Acceso autorizado'],
    stages: [
      ['Equipo y licencias', 'Revisamos cómo se conectan tus oficinas, el centro de datos y la nube. Con ese mapa definimos dónde conviene un equipo físico, uno virtual o un firewall en la nube, y qué licencias requiere cada uno.'],
      ['Cambios de acceso', 'Cuando un área incorpora una aplicación o deja de usarla, gestionamos el alta, la modificación o la baja de sus reglas. La solicitud parte de una necesidad concreta y de quién debe tener acceso.'],
      ['Revisión de permisos', 'Un acceso temporal puede quedar vigente después de terminar un proyecto. Revisamos las políticas existentes, identificamos permisos obsoletos y proponemos separar áreas con necesidades distintas.'],
      ['Disponibilidad del perímetro', 'Vigilamos el estado de los equipos y los eventos críticos. Si una sede reporta una interrupción, el equipo puede revisar qué componente está afectado y coordinar la atención con TI.'],
    ],
    before: 'La sede nueva comparte una sola red. Cada vez que cambia un permiso, TI tiene que reconstruir quién usa el sistema comercial.',
    after: 'El área de ventas conserva acceso a su aplicación. Los visitantes tienen salida a internet y las excepciones se revisan junto con el responsable de la sede.',
    questions: [
      ['¿Puedo conservar mis firewalls actuales?', 'Primero revisamos modelo, licencias, soporte y capacidad. Si cubren las necesidades del proyecto, podemos incorporarlos a la administración. El diagnóstico señala dónde haría falta renovar.'],
      ['¿Qué pasa cuando abre o cierra una sucursal?', 'Se revisan las conexiones y aplicaciones de esa sede. La operación contempla crear, ajustar y retirar reglas conforme cambian los accesos que requiere el negocio.'],
      ['¿Qué diferencia hay entre FWaaS y WAF?', 'FWaaS administra las conexiones entre redes y sedes. Un WAF se especializa en las solicitudes que reciben tus portales y API. Ambos servicios pueden complementarse.'],
    ],
  },
  edr: {
    accent: 'as a Service',
    intro: 'Protege computadoras y servidores, incluso fuera de la oficina. Un equipo especializado revisa las alertas y coordina la atención de los dispositivos afectados.',
    signals: ['Laptops', 'Escritorios', 'Servidores', 'Alerta validada'],
    stages: [
      ['Cobertura por dispositivo', 'Identificamos los equipos que requieren protección y sus aplicaciones críticas. El despliegue del agente se organiza por grupos para comprobar que los usuarios puedan trabajar con normalidad.'],
      ['Análisis de actividad', 'El agente registra actividad inusual y genera alertas. Los especialistas las revisan en el contexto del dispositivo, el usuario y la aplicación para distinguir un incidente de una tarea habitual.'],
      ['Contención coordinada', 'Si un equipo representa un riesgo, se evalúa su aislamiento conforme a las autorizaciones acordadas. Para un servidor compartido también se considera qué procesos del negocio dependen de él.'],
      ['Seguimiento del caso', 'El equipo reúne el contexto del incidente, comunica las acciones realizadas y escala lo que requiere intervención adicional. Las exclusiones se revisan para que sigan respondiendo a una necesidad válida.'],
    ],
    before: 'La alerta llega después del cierre de la oficina. El personal de guardia desconoce si la laptop sigue conectada a recursos de la empresa.',
    after: 'El responsable recibe el contexto del evento y el estado del dispositivo. Con esa información puede coordinar con soporte cuándo y cómo reincorporar al usuario.',
    questions: [
      ['¿Se puede incluir a quienes trabajan desde casa?', 'Sí. La cobertura se define por dispositivo. Se revisan la compatibilidad del equipo, su conectividad y las condiciones para que el agente se mantenga operativo.'],
      ['¿Qué pasa si una herramienta de trabajo genera alertas?', 'Se analiza su comportamiento con TI y, cuando corresponde, se ajusta la política o se registra una exclusión controlada para esa aplicación.'],
      ['¿EDR también cubre servidores?', 'Sí. Conviene identificarlos por separado porque la atención de un servidor puede afectar a varios equipos de trabajo y requiere un acuerdo de respuesta específico.'],
    ],
  },
  ndr: {
    accent: 'as a Service',
    intro: 'Entiende qué ocurre entre tus equipos, incluso en entornos donde no puedes instalar un agente. LEVECS analiza el tráfico interno y relaciona las señales de red con las de otros sistemas.',
    signals: ['Plantas', 'Oficinas', 'Servidores', 'Evento de red'],
    stages: [
      ['Visibilidad entre áreas', 'Identificamos qué segmentos conectan los procesos críticos y qué comunicaciones forman parte de su actividad habitual. Esta referencia ayuda a interpretar los cambios de comportamiento.'],
      ['Detección de anomalías', 'Se revisan variaciones en el tráfico entre equipos y conexiones fuera de los patrones esperados. El análisis considera el horario y la función del área para dar contexto a cada aviso.'],
      ['Contexto compartido', 'Una señal de red se contrasta con los eventos disponibles en los dispositivos y el perímetro. Así, el equipo puede reconocer cuándo varias alertas se refieren al mismo incidente.'],
      ['Recomendaciones para TI', 'Los especialistas explican qué áreas podrían verse afectadas y proponen acciones de contención o mejoras de segmentación. Las detecciones se ajustan con base en lo aprendido.'],
    ],
    before: 'La planta y la oficina usan herramientas distintas. Cuando hay una anomalía, cada equipo ve solo una parte del problema.',
    after: 'TI puede revisar las comunicaciones entre ambos entornos junto con los eventos de los equipos compatibles y decidir qué área atender primero.',
    questions: [
      ['¿Qué significa tráfico este-oeste?', 'Es la comunicación interna entre equipos, servidores y aplicaciones. Por ejemplo, la consulta de un sistema de producción a una base de datos de la misma empresa.'],
      ['¿En qué se diferencia de EDR?', 'EDR observa la actividad de un dispositivo con agente. NDR observa las comunicaciones de los segmentos de red incluidos en el servicio. Las dos perspectivas se complementan.'],
      ['¿Podemos empezar por una sola planta?', 'El alcance puede priorizar una sede o un proceso crítico. Primero se revisa qué tráfico es visible en ese entorno y qué información aporta al equipo de TI.'],
    ],
  },
  waf: {
    accent: 'as a Service',
    intro: 'Mantén accesibles tus portales y API para las personas que los necesitan. LEVECS opera las políticas de protección web y revisa los bloqueos que afectan a usuarios legítimos.',
    signals: ['Portal', 'Tienda', 'API', 'Solicitud evaluada'],
    stages: [
      ['Aplicaciones prioritarias', 'Revisamos con tu equipo los portales publicados y las acciones que más importan, como iniciar sesión, completar una compra o consultar un pedido. Cada aplicación tiene necesidades distintas.'],
      ['Políticas por aplicación', 'Combinamos reglas administradas con criterios propios de cada portal. Los cambios se coordinan con los responsables de la aplicación para considerar integraciones y servicios externos.'],
      ['Ajuste de falsos positivos', 'Si una operación válida queda bloqueada, revisamos el evento con el equipo de desarrollo. El ajuste se limita a lo que necesita esa función y se comprueba su efecto sobre los usuarios.'],
      ['Cambios y seguimiento', 'El monitoreo continúa después de publicar una nueva versión. Los eventos del WAF ayudan a distinguir incidentes de protección de problemas que requieren atención del equipo de aplicación.'],
    ],
    before: 'El equipo de comercio electrónico recibe quejas sobre compras interrumpidas, pero desconoce si el origen está en la tienda o en una política de acceso.',
    after: 'La tienda y el equipo de protección revisan el mismo evento. Pueden identificar la operación afectada y comprobar juntos que una compra válida se complete.',
    questions: [
      ['¿Funciona si mi portal está alojado fuera de la empresa?', 'Se contemplan aplicaciones en infraestructura propia o en la nube. La propuesta depende de la forma en que publicas cada portal y de sus integraciones.'],
      ['¿Pueden incluirse las API de una aplicación móvil?', 'Sí. Conviene identificarlas por separado, ya que sus solicitudes y sus patrones de uso suelen diferir de los de una página web.'],
      ['¿Cómo se atienden los cambios de versión?', 'El responsable de la aplicación comparte las funciones que cambian. Con esa referencia se revisan las políticas aplicables y se da seguimiento a posibles bloqueos después de la publicación.'],
    ],
  },
  'cybersoc-mdr': {
    accent: 'MDR Avanzado',
    intro: 'Dale a tu equipo una sola vista de las alertas que importan. El CyberSOC mantiene la vigilancia y los especialistas de MDR investigan los eventos y coordinan la respuesta.',
    signals: ['Red', 'Dispositivos', 'Nube', 'Caso priorizado'],
    stages: [
      ['Fuentes de información', 'Acordamos qué aplicaciones, dispositivos y servicios se incorporan a la vigilancia. También identificamos a las personas que conocen cada proceso y pueden tomar decisiones durante un incidente.'],
      ['Priorización de alertas', 'Los analistas del CyberSOC agrupan señales relacionadas. La prioridad considera tanto la evidencia disponible como el efecto que tendría una interrupción sobre tus clientes y colaboradores.'],
      ['Investigación y respuesta', 'El equipo MDR determina qué ocurrió y qué activos podrían verse afectados. Ejecuta o coordina las acciones de contención según el alcance y las autorizaciones establecidos con tu empresa.'],
      ['Información para decidir', 'Los informes reúnen los incidentes relevantes, las decisiones tomadas y los pendientes. Esa revisión también permite ajustar detecciones que generan avisos repetitivos.'],
    ],
    before: 'Tres herramientas notifican el mismo evento. El equipo interno invierte tiempo en reconstruir la secuencia y averiguar a quién acudir.',
    after: 'El equipo recibe un caso con prioridad, contexto y acciones coordinadas. Los responsables de negocio pueden decidir sobre el servicio afectado sin interpretar cada alerta individual.',
    questions: [
      ['¿Qué aporta MDR al monitoreo del SOC?', 'El SOC centraliza, detecta y prioriza eventos. MDR profundiza en la investigación y participa en la respuesta, desde la validación inicial hasta la coordinación de la contención.'],
      ['¿Quién autoriza una acción que afecta la operación?', 'La empresa y LEVECS definen qué acciones pueden ejecutarse directamente y cuáles requieren aprobación. Es importante dejar contactos y suplentes para cada escenario crítico.'],
      ['¿Necesito un SOC interno?', 'Puedes usar el equipo de LEVECS como capacidad externa. Tu área de TI aporta el contexto del negocio y participa en las decisiones que requieren autoridad interna.'],
    ],
  },
  'va-pentest': {
    accent: 'Pentesting',
    intro: 'Convierte una lista de hallazgos en prioridades de trabajo. Una evaluación acordada con tu equipo permite entender el impacto para el negocio y organizar las correcciones.',
    signals: ['Sistemas', 'Aplicaciones', 'Servicios', 'Prioridades de TI'],
    stages: [
      ['Definición del alcance', 'Tu equipo identifica los activos autorizados, los procesos que dependen de ellos y los límites de la revisión. El calendario se acuerda con los responsables de la operación.'],
      ['Tipo de evaluación', 'La evaluación de vulnerabilidades aporta una visión periódica de la exposición. Una revisión especializada y autorizada permite valorar el impacto de determinados hallazgos dentro del alcance acordado.'],
      ['Prioridad de negocio', 'Se ordenan los hallazgos según la importancia de los activos y las consecuencias para la operación. Esto ayuda a asignar el tiempo de los equipos de corrección donde más se necesita.'],
      ['Plan de seguimiento', 'Dirección recibe una lectura ejecutiva del riesgo y TI cuenta con recomendaciones de corrección. El equipo puede utilizar esta información para definir responsables y revisar avances.'],
    ],
    before: 'Varias áreas tienen listas de pendientes con criterios diferentes. Dirección necesita saber cuáles requieren atención antes de una auditoría.',
    after: 'El equipo cuenta con una vista común de las prioridades y puede relacionar cada recomendación con el proceso de negocio que busca proteger.',
    questions: [
      ['¿Cómo elijo el tipo de evaluación?', 'Si necesitas una visión recurrente del conjunto de activos, considera una evaluación de vulnerabilidades. Si buscas valorar el impacto en un alcance concreto, consulta por una evaluación especializada.'],
      ['¿Quién define qué se puede revisar?', 'El propietario de los activos establece el alcance autorizado, las exclusiones, el periodo y los contactos responsables antes de comenzar.'],
      ['¿Sirve para preparar una auditoría?', 'Los informes pueden respaldar el seguimiento de hallazgos y la toma de decisiones. Los requisitos de evidencia y cualquier certificación dependen de la auditoría correspondiente.'],
    ],
  },
  'lv-cloud': {
    accent: 'Privada & Híbrida',
    intro: 'Dale a cada aplicación el entorno que necesita. Combina cómputo, almacenamiento y redes en la nube de LEVECS con las plataformas que ya utilizas.',
    signals: ['Producción', 'Pruebas', 'Desarrollo', 'Recursos de nube'],
    stages: [
      ['Capacidad por aplicación', 'Revisamos cuánta memoria, cómputo y capacidad de almacenamiento requiere cada carga. Según su uso y criticidad, definimos si le convienen recursos dedicados o compartidos.'],
      ['Conexión con tus sedes', 'Organizamos las redes virtuales y definimos qué usuarios y aplicaciones necesitan comunicarse. La arquitectura puede integrar oficinas, infraestructura local y servicios en AWS o Azure.'],
      ['Entornos independientes', 'Separamos producción, pruebas y desarrollo para que cada equipo disponga de los recursos que necesita. Una nueva versión puede validarse en su propio entorno antes de pasar a producción.'],
      ['Respaldo y crecimiento', 'Revisamos disponibilidad, capacidad y necesidades de respaldo. Cuando aumenta la demanda de una aplicación, el equipo identifica qué recursos conviene ampliar y cuáles pueden mantenerse.'],
    ],
    before: 'Las pruebas de una nueva versión compiten con las tareas diarias por la capacidad del mismo servidor.',
    after: 'El equipo prepara un ambiente de pruebas independiente y reserva los recursos de producción para los usuarios que dependen de la aplicación.',
    questions: [
      ['¿Puedo mantener parte de mi infraestructura en la oficina?', 'Sí. El modelo híbrido conecta recursos de LV-CLOUD con tu centro de datos, oficinas y sedes remotas. Se revisan las dependencias de cada aplicación antes de decidir su ubicación.'],
      ['¿Qué diferencia hay entre recursos dedicados y compartidos?', 'Los dedicados reservan capacidad para tu entorno. Los compartidos aprovechan una plataforma común con separación lógica. La elección depende de desempeño, criticidad y presupuesto.'],
      ['¿Puedo combinar LV-CLOUD con nube pública?', 'Sí. Una opción es operar una aplicación en nube privada y utilizar servicios de nube pública para necesidades puntuales. La distribución se define según conectividad, costo y continuidad.'],
    ],
  },
  'aws-azure': {
    accent: 'Microsoft Azure',
    intro: 'Organiza el crecimiento de tu nube pública. LEVECS acompaña el diseño, la migración y la operación de tus recursos en AWS y Azure con visibilidad del consumo.',
    signals: ['Cuentas', 'Proyectos', 'Consumo', 'Capacidad ajustada'],
    stages: [
      ['Estructura de cuentas', 'Ordenamos cuentas o suscripciones por proyecto y entorno. Esto facilita saber a quién pertenece cada recurso, qué aplicaciones se comunican entre sí y cómo se distribuye el gasto.'],
      ['Migración por etapas', 'Definimos grupos de aplicaciones según sus dependencias. Preparamos cómputo, conectividad, almacenamiento y respaldo para que el equipo de negocio pueda validar cada etapa.'],
      ['Revisión del consumo', 'Contrastamos lo que utiliza cada carga con la capacidad contratada. El análisis ayuda a identificar recursos ociosos y periodos de alta demanda antes de realizar ajustes.'],
      ['Operación diaria', 'Monitoreamos disponibilidad, atendemos incidentes y acompañamos cambios de capacidad. Las revisiones periódicas permiten incorporar nuevos proyectos al mismo modelo de administración.'],
    ],
    before: 'La factura crece cada mes. Los responsables de cada proyecto desconocen qué parte corresponde a sus pruebas y qué parte a los clientes activos.',
    after: 'La revisión por entorno permite distinguir el gasto de producción, identificar recursos de prueba que quedaron activos y acordar ajustes con cada equipo.',
    questions: [
      ['¿Pueden administrar una cuenta que ya está en uso?', 'Sí. Se revisan las suscripciones existentes, la arquitectura y los responsables antes de proponer cambios o nuevas cuentas.'],
      ['¿Tengo que migrar todas las aplicaciones juntas?', 'La migración puede ser gradual. Conviene agrupar aplicaciones que dependen unas de otras y conservar temporalmente los componentes que deban permanecer en su ubicación actual.'],
      ['¿Cómo se evalúa una oportunidad de ahorro?', 'Se compara el consumo histórico con la capacidad reservada y las necesidades previstas. El efecto económico depende del proveedor, la región y el perfil de uso.'],
    ],
  },
  'onprem-hci': {
    accent: 'Hiperconvergencia',
    intro: 'Renueva los servidores de tu empresa sin perder de vista las aplicaciones que dependen de ellos. Diseñamos, suministramos y acompañamos la infraestructura que permanece en tus instalaciones.',
    signals: ['Cómputo', 'Almacenamiento', 'Virtualización', 'Plataforma local'],
    stages: [
      ['Inventario y capacidad', 'Revisamos servidores, almacenamiento y aplicaciones críticas. El diagnóstico considera el estado de soporte de los equipos, los límites actuales y el crecimiento previsto.'],
      ['Elección de arquitectura', 'Comparamos una plataforma convencional con una hiperconvergente que reúne cómputo y almacenamiento en varios nodos. La decisión considera disponibilidad, administración y posibilidades de expansión.'],
      ['Consolidación de cargas', 'Organizamos la transición de aplicaciones por grupos y acordamos las ventanas de trabajo. Los responsables de cada sistema participan en la validación de la nueva plataforma.'],
      ['Soporte durante el ciclo de vida', 'Acompañamos la operación después de instalar los equipos. El seguimiento de capacidad y de los incidentes ayuda a programar ampliaciones y futuras renovaciones.'],
    ],
    before: 'Cada aplicación utiliza un servidor de distinta antigüedad. El mantenimiento de un equipo obliga a coordinar varios proveedores y áreas.',
    after: 'La empresa puede planear la transición por grupos de aplicaciones, prever capacidad para el crecimiento y acordar una sola ruta de soporte.',
    questions: [
      ['¿Qué significa HCI?', 'Es infraestructura hiperconvergente. Integra cómputo, almacenamiento y virtualización en una plataforma que puede crecer mediante la incorporación de nodos compatibles.'],
      ['¿LEVECS también suministra el hardware?', 'Sí. El alcance puede integrar selección y suministro de equipos, implementación, modernización y acompañamiento técnico durante su vida útil.'],
      ['¿Pueden convivir sistemas locales y servicios en la nube?', 'Sí. El diseño puede mantener aplicaciones en tus instalaciones y conectar otras cargas con LV-CLOUD, AWS o Azure según las necesidades del proyecto.'],
    ],
  },
  baas: {
    accent: '(BaaS)',
    intro: 'Ten claro qué información puedes recuperar y de qué fecha. LEVECS ejecuta y supervisa tus respaldos en su nube y acompaña la restauración cuando la necesitas.',
    signals: ['Archivos', 'Aplicaciones', 'Servidores', 'Copia resguardada'],
    stages: [
      ['Información prioritaria', 'Identificamos qué datos necesita cada área para volver a trabajar. Definimos qué se respalda en LV-CLOUD y con qué frecuencia según la velocidad a la que cambia la información.'],
      ['Conservación de versiones', 'Acordamos durante cuánto tiempo conservar cada copia y cuándo se requiere almacenamiento inmutable. El historial necesario para un cierre mensual puede diferir del de una carpeta de trabajo.'],
      ['Recuperación bajo demanda', 'Ante un borrado o una versión dañada, se identifica la copia disponible más adecuada y el destino de recuperación. El área solicitante valida que la información restaurada sea la que necesita.'],
      ['Supervisión de respaldos', 'El equipo revisa la ejecución de las tareas y atiende las incidencias que puedan afectar las copias. Los cambios de volumen o de aplicación se contemplan al revisar la política.'],
    ],
    before: 'La carpeta se sincronizó después de sobrescribir los archivos. El equipo desconoce qué versión conserva la información correcta.',
    after: 'El área indica la fecha que necesita. Con el historial disponible, TI puede solicitar la restauración y validar el contenido antes de volver a utilizarlo.',
    questions: [
      ['¿Dónde se guardan las copias?', 'El servicio utiliza la infraestructura de nube de LEVECS. El alcance identifica qué información se incluye, la retención y las condiciones de recuperación.'],
      ['¿Puedo pedir un archivo de hace varios meses?', 'Depende de la política de conservación. Si una versión de esa fecha sigue disponible, el equipo puede gestionar su recuperación. Por eso conviene definir la retención por tipo de información.'],
      ['¿Qué diferencia hay entre respaldo y sincronización?', 'La sincronización replica cambios entre ubicaciones. Un respaldo conserva copias de distintos momentos para poder recuperar una versión anterior dentro del plazo acordado.'],
    ],
  },
  'backup-storage': {
    accent: 'Gestionado',
    intro: 'Separa la información de uso diario de las copias y los archivos históricos. LEVECS administra el espacio, la conservación y la recuperación según las necesidades de cada área.',
    signals: ['Datos activos', 'Respaldos', 'Históricos', 'Archivo organizado'],
    stages: [
      ['Datos de uso cotidiano', 'Revisamos qué información usan las aplicaciones y los equipos todos los días. La plataforma se dimensiona considerando el espacio actual, el crecimiento y la frecuencia de consulta.'],
      ['Retención por área', 'Clasificamos los documentos según su periodo de conservación. Las áreas responsables definen qué debe mantenerse disponible, qué pasa al archivo histórico y qué versiones se respaldan.'],
      ['Evolución de capacidad', 'El seguimiento distingue el crecimiento de los datos activos del que corresponde a las copias y los archivos históricos. Esa separación ayuda a elegir dónde ampliar capacidad.'],
      ['Pruebas de recuperación', 'Las pruebas periódicas permiten verificar que la información conservada se pueda localizar y recuperar. El usuario responsable comprueba que la versión obtenida responda a su necesidad.'],
    ],
    before: 'Los archivos de años anteriores ocupan el mismo espacio que los documentos de trabajo y resulta difícil estimar cuándo será necesario ampliarlo.',
    after: 'Cada área conserva los documentos históricos según su política. TI puede planear por separado la capacidad de trabajo, las copias y el archivo.',
    questions: [
      ['¿Cómo se diferencia de BaaS?', 'BaaS se concentra en las copias y su recuperación. Backup & Storage también abarca el almacenamiento operativo, el archivado y la evolución de la capacidad.'],
      ['¿Cada departamento puede tener su propio plazo de conservación?', 'Sí. Los plazos se acuerdan según el tipo de información y los requisitos que comunica cada área. Conviene designar a una persona responsable de validarlos.'],
      ['¿Cómo se calcula el espacio necesario?', 'Se toma en cuenta el volumen inicial, cuánto cambia la información, cuántas versiones se conservan y la proyección de crecimiento. Estos datos permiten dimensionar el servicio.'],
    ],
  },
  'lan-wifi': {
    accent: 'Gestionada',
    intro: 'Conecta usuarios, equipos y dispositivos desde la oficina hasta la planta. LEVECS diseña la cobertura y administra la red cableada e inalámbrica de tus sedes.',
    signals: ['Oficinas', 'Plantas', 'Campus', 'Acceso por perfil'],
    stages: [
      ['Cobertura según el espacio', 'Revisamos la distribución del inmueble, dónde se concentran los usuarios y qué aplicaciones necesitan conexión constante. Una sala de reuniones y un almacén plantean necesidades diferentes.'],
      ['Acceso por perfil', 'Organizamos el acceso para colaboradores, visitantes y dispositivos de operación. La separación por perfiles permite que cada grupo utilice los recursos que le corresponden.'],
      ['Administración de sedes', 'Gestionamos la infraestructura de acceso desde una vista común. Al abrir una sucursal se pueden reutilizar criterios de operación y adaptarlos a las condiciones físicas de la nueva sede.'],
      ['Seguimiento de desempeño', 'Supervisamos la disponibilidad y los cambios en el rendimiento de la red. Si un área reporta lentitud, se contrasta el problema con la ocupación y la actividad del resto de la sede.'],
    ],
    before: 'Después de reorganizar el almacén, los lectores pierden conexión en algunos pasillos y el equipo debe repetir registros.',
    after: 'La distribución de la red se revisa con las rutas reales de trabajo. El responsable de almacén puede validar la cobertura en las zonas donde utiliza los lectores.',
    questions: [
      ['¿Por qué importa la cantidad de usuarios si ya conocemos la superficie?', 'La superficie orienta la cobertura y la cantidad de usuarios simultáneos orienta la capacidad. Dos oficinas del mismo tamaño pueden tener necesidades muy distintas.'],
      ['¿Pueden administrar varias sucursales?', 'Sí. El servicio permite centralizar la administración y el monitoreo, manteniendo criterios de acceso y cobertura propios de cada ubicación.'],
      ['¿Se revisa también la red cableada?', 'Sí. La propuesta integra LAN y WiFi. Se consideran los equipos que trabajan por cable y la infraestructura que conecta los puntos de acceso.'],
    ],
  },
  ucaas: {
    accent: 'Comunicaciones Unificadas',
    intro: 'Lleva la extensión de la oficina a donde trabaja tu equipo. Integra llamadas, mensajes, presencia y reuniones en una plataforma administrada en la nube.',
    signals: ['Llamadas', 'Mensajes', 'Reuniones', 'Usuario conectado'],
    stages: [
      ['Comunicación por área', 'Identificamos quién atiende llamadas externas, qué equipos organizan reuniones y cómo se comunican las sucursales. Con esa información definimos perfiles de uso y necesidades de telefonía.'],
      ['Movilidad del equipo', 'Preparamos la experiencia para quienes alternan entre oficina, casa y otras sedes. Las funciones de presencia y mensajería ayudan a localizar a la persona disponible antes de transferir una llamada.'],
      ['Transición de telefonía', 'Revisamos la central actual, las extensiones y los servicios que deben mantenerse. El cambio se organiza por grupos para que cada área pueda validar la atención a sus clientes.'],
      ['Altas y crecimiento', 'La administración centraliza altas, bajas y cambios de usuarios. Cuando se incorpora una sucursal, el equipo puede planear sus perfiles de comunicación y el soporte requerido.'],
    ],
    before: 'Las llamadas llegan al teléfono del escritorio. Para encontrar a un compañero que trabaja en casa, recepción utiliza un canal distinto.',
    after: 'Recepción consulta la disponibilidad del colaborador y puede transferir la conversación a su extensión corporativa aunque trabaje desde otra sede.',
    questions: [
      ['¿Qué herramientas se integran?', 'La plataforma reúne telefonía, videoconferencia, mensajería, presencia y colaboración. Las funciones se seleccionan según el perfil de cada grupo de usuarios.'],
      ['¿Qué pasa con la central telefónica que ya tenemos?', 'Se revisan las líneas, extensiones y dependencias actuales. El proyecto puede contemplar una modernización por etapas según la compatibilidad de los servicios existentes.'],
      ['¿Qué necesito para sumar una sucursal?', 'Conviene identificar cuántos usuarios y extensiones requiere, cómo se reciben las llamadas y qué conectividad está disponible en la nueva ubicación.'],
    ],
  },
  workplace: {
    accent: 'Workplace Management',
    intro: 'Acompaña a cada colaborador desde su primer día. Centraliza el soporte de equipos, accesos, herramientas de productividad y actualizaciones durante toda su vida útil.',
    signals: ['Personas', 'Dispositivos', 'Herramientas', 'Soporte al usuario'],
    stages: [
      ['Atención centralizada', 'Organizamos las solicitudes de los usuarios por dispositivo, aplicación e impacto. La mesa de ayuda distingue una consulta individual de un problema que afecta a varias personas.'],
      ['Altas, cambios y bajas', 'Coordinamos con los responsables del área los equipos y accesos que requiere cada rol. Los cambios de puesto y las salidas también forman parte del ciclo de atención.'],
      ['Mantenimiento de equipos', 'Revisamos las versiones del sistema operativo y las actualizaciones necesarias. El mantenimiento considera las herramientas de trabajo y las ventanas disponibles para cada grupo de usuarios.'],
      ['Soporte híbrido', 'Damos seguimiento a los incidentes de productividad, colaboración y acceso de quienes trabajan en distintas ubicaciones. El historial ayuda a identificar problemas que se repiten.'],
    ],
    before: 'Cada incorporación genera solicitudes independientes de equipo, aplicaciones y acceso. El nuevo colaborador debe averiguar con quién resolver cada pendiente.',
    after: 'La mesa de ayuda coordina las solicitudes por perfil y el área responsable puede revisar qué falta para que la persona comience a trabajar.',
    questions: [
      ['¿El servicio cubre aplicaciones además de equipos?', 'Puede incluir sistemas operativos, herramientas de productividad, colaboración y accesos. El catálogo de aplicaciones compatibles se acuerda al definir el alcance.'],
      ['¿Cómo se atiende a quienes trabajan a distancia?', 'La mesa de ayuda recibe la solicitud y coordina el apoyo según el dispositivo, la ubicación y la modalidad contratada. Es útil identificar de antemano los casos que requieren presencia física.'],
      ['¿Cuándo conviene contratar también un NOC?', 'Workplace atiende al usuario y su entorno. El NOC supervisa enlaces, infraestructura y plataformas compartidas. Se complementan cuando una falla de red afecta a varias personas.'],
    ],
  },
  polizas: {
    accent: '8×5 y 24×7',
    intro: 'Elige el horario de atención que necesita cada plataforma. Una póliza establece a quién acudir, qué cubre el soporte y cómo se escala una incidencia crítica.',
    signals: ['Solicitud', 'Prioridad', 'Horario', 'Atención técnica'],
    stages: [
      ['Horario de cobertura', 'Relacionamos las plataformas con los horarios reales del negocio. Una aplicación de oficina puede requerir atención en días hábiles, mientras que una planta con turnos nocturnos puede necesitar cobertura continua.'],
      ['Atención correctiva', 'Los especialistas revisan el incidente, las funciones afectadas y el contexto de la falla. Con esa información coordinan la atención y el seguimiento con los responsables de la plataforma.'],
      ['Escalamiento por impacto', 'Se acuerda qué situaciones son críticas, a qué personas debe avisarse y cuándo intervienen otros especialistas. El objetivo es que cada área conozca la ruta de atención antes del incidente.'],
      ['Acompañamiento operativo', 'El historial de casos permite reconocer problemas recurrentes. La asesoría técnica ayuda a priorizar acciones de mantenimiento y revisar si el nivel de cobertura sigue siendo adecuado.'],
    ],
    before: 'Una incidencia nocturna en la planta sigue el mismo proceso que una consulta de oficina y el personal del turno desconoce quién está disponible.',
    after: 'El responsable del turno identifica qué plataforma cubre la póliza, el canal de atención y a quién corresponde escalar según la afectación.',
    questions: [
      ['¿Cuál es la diferencia entre 8×5 y 24×7?', '8×5 contempla ocho horas al día durante cinco días de la semana, en la ventana acordada. 24×7 contempla atención continua todos los días.'],
      ['¿Cobertura y tiempo de solución significan lo mismo?', 'La cobertura indica cuándo está disponible el soporte. Los objetivos de respuesta y las condiciones de resolución se definen aparte según la prioridad y el alcance contratado.'],
      ['¿Qué ocurre si cambian los turnos de mi empresa?', 'Se revisan los nuevos horarios de operación, la criticidad de cada plataforma y los contactos de guardia para acordar los cambios necesarios en la póliza.'],
    ],
  },
  noc: {
    accent: '(NOC)',
    intro: 'Conoce el estado de tus enlaces, infraestructura y servicios de nube a cualquier hora. El NOC detecta degradaciones, coordina la atención y da seguimiento a cada incidente.',
    signals: ['Enlaces', 'Servidores', 'Nube', 'Incidente asignado'],
    stages: [
      ['Servicios bajo supervisión', 'Identificamos los enlaces, equipos y plataformas que sostienen cada proceso de negocio. El alcance relaciona esos componentes con sus sedes, responsables y horarios críticos.'],
      ['Señales de degradación', 'La supervisión continua permite reconocer cambios de desempeño además de interrupciones completas. Una variación repetida puede investigarse antes de que afecte a más usuarios.'],
      ['Coordinación del incidente', 'El equipo evalúa el impacto y dirige el caso al responsable interno, al especialista o al proveedor que corresponda. La prioridad distingue una sede aislada de una afectación general.'],
      ['Registro de disponibilidad', 'El seguimiento reúne el momento del aviso, las acciones de atención y el estado final. El historial y los reportes de disponibilidad ayudan a revisar recurrencias por enlace o sede.'],
    ],
    before: 'Los reportes de lentitud llegan por canales separados. Cuando interviene el proveedor, el problema ya desapareció y resulta difícil ubicar los horarios afectados.',
    after: 'El historial del enlace concentra los periodos de degradación y el seguimiento de cada caso. TI dispone de referencias concretas para coordinar la revisión con el proveedor.',
    questions: [
      ['¿Qué diferencia hay entre NOC y CyberSOC?', 'El NOC vigila la salud y disponibilidad de infraestructura y servicios. El CyberSOC se especializa en eventos de ciberseguridad. Un mismo evento puede requerir coordinación entre ambos.'],
      ['¿Pueden supervisar recursos de nube además de enlaces?', 'Sí. El alcance puede integrar conectividad, infraestructura local y plataformas en la nube. Se revisa qué información está disponible para cada servicio.'],
      ['¿Qué sucede cuando la falla depende de un tercero?', 'Se identifica al proveedor responsable y se escala el incidente según la ruta acordada. El NOC conserva el seguimiento del caso y su evolución hasta el cierre.'],
    ],
  },
} satisfies Record<string, ServiceGuide>;

export type ServiceId = keyof typeof serviceGuides;
