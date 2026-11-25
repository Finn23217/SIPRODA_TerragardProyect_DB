use("SiprodaDB");

db.Usuario.insertMany([
  {
    ID_Usuario: Int32(1),
    ID_Institucion: Int32(1),
    Correo: "admin.siproda@minjus.gob.pe",
    Contrasena: "Hash$2026AdminSiproda01",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(1),
      Nombre_Rol: "Administrador"
    }
  },
  {
    ID_Usuario: Int32(2),
    ID_Institucion: Int32(1),
    Correo: "ernesto.rodriguez@minjus.gob.pe",
    Contrasena: "Hash$2026ErnestoMinjus02",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(8),
      Nombre_Rol: "Especialista MINJUSDH"
    }
  },
  {
    ID_Usuario: Int32(3),
    ID_Institucion: Int32(19),
    Correo: "estefanie.verde@regionpiura.gob.pe",
    Contrasena: "Hash$2026EstefaniePiura03",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(12),
      Nombre_Rol: "Analista GORE Piura"
    }
  },
  {
    ID_Usuario: Int32(4),
    ID_Institucion: Int32(2),
    Correo: "cmdte.paredes@policia.gob.pe",
    Contrasena: "Hash$2026DirmeambPnp04",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(6),
      Nombre_Rol: "Comisario PNP"
    }
  },
  {
    ID_Usuario: Int32(5),
    ID_Institucion: Int32(3),
    Correo: "fiscal.vega@mpfn.gob.pe",
    Contrasena: "Hash$2026FemaAmbiental05",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(5),
      Nombre_Rol: "Fiscal FEMA"
    }
  },
  {
    ID_Usuario: Int32(6),
    ID_Institucion: Int32(4),
    Correo: "p.quispe@defensoria.gob.pe",
    Contrasena: "Hash$2026Defensoria06",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(13),
      Nombre_Rol: "Enlace Defensoría del Pueblo"
    }
  },
  {
    ID_Usuario: Int32(7),
    ID_Institucion: Int32(5),
    Correo: "j.huaman@sernanp.gob.pe",
    Contrasena: "Hash$2026SernanpGuard07",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(14),
      Nombre_Rol: "Guardaparque SERNANP"
    }
  },
  {
    ID_Usuario: Int32(8),
    ID_Institucion: Int32(6),
    Correo: "r.salazar@serfor.gob.pe",
    Contrasena: "Hash$2026SerforForestal08",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(15),
      Nombre_Rol: "Especialista SERFOR"
    }
  },
  {
    ID_Usuario: Int32(9),
    ID_Institucion: Int32(7),
    Correo: "l.valdivia@minam.gob.pe",
    Contrasena: "Hash$2026MinamGeobosques09",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(16),
      Nombre_Rol: "Analista Geoespacial GIS"
    }
  },
  {
    ID_Usuario: Int32(10),
    ID_Institucion: Int32(8),
    Correo: "a.mendoza@oefa.gob.pe",
    Contrasena: "Hash$2026OefaEvidencia10",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(20),
      Nombre_Rol: "Gestor de Evidencia Digital"
    }
  },
  {
    ID_Usuario: Int32(11),
    ID_Institucion: Int32(9),
    Correo: "k.tuesta@cultura.gob.pe",
    Contrasena: "Hash$2026MinculLenguas11",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(18),
      Nombre_Rol: "Intérprete Intercultural"
    }
  },
  {
    ID_Usuario: Int32(12),
    ID_Institucion: Int32(10),
    Correo: "e.chavez@devida.gob.pe",
    Contrasena: "Hash$2026DevidaVraem12",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(2),
      Nombre_Rol: "Analista"
    }
  },
  {
    ID_Usuario: Int32(13),
    ID_Institucion: Int32(11),
    Correo: "m.torres@pcm.gob.pe",
    Contrasena: "Hash$2026PcmDialogo13",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(7),
      Nombre_Rol: "Coordinador Mecanismo Intersectorial"
    }
  },
  {
    ID_Usuario: Int32(14),
    ID_Institucion: Int32(12),
    Correo: "c.ramos@mimp.gob.pe",
    Contrasena: "Hash$2026MimpCem14",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(23),
      Nombre_Rol: "Especialista MIMP / CEM"
    }
  },
  {
    ID_Usuario: Int32(15),
    ID_Institucion: Int32(16),
    Correo: "enlace.padreabad@regionucayali.gob.pe",
    Contrasena: "Hash$2026GoreUcayali15",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(9),
      Nombre_Rol: "Analista GORE Ucayali"
    }
  },
  {
    ID_Usuario: Int32(16),
    ID_Institucion: Int32(17),
    Correo: "enlace.tambopata@regionmadrededios.gob.pe",
    Contrasena: "Hash$2026GoreMdd16",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(10),
      Nombre_Rol: "Analista GORE Madre de Dios"
    }
  },
  {
    ID_Usuario: Int32(17),
    ID_Institucion: Int32(18),
    Correo: "enlace.maynas@regionloreto.gob.pe",
    Contrasena: "Hash$2026GoreLoreto17",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(11),
      Nombre_Rol: "Analista GORE Loreto"
    }
  },
  {
    ID_Usuario: Int32(18),
    ID_Institucion: Int32(1),
    Correo: "enlace.orau@aidesep.org.pe",
    Contrasena: "Hash$2026OrauAidesep18",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(21),
      Nombre_Rol: "Enlace AIDESEP / ORAU"
    }
  },
  {
    ID_Usuario: Int32(19),
    ID_Institucion: Int32(1),
    Correo: "enlace.tamaya@apacta.org.pe",
    Contrasena: "Hash$2026ApactaTamaya19",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(22),
      Nombre_Rol: "Enlace APACTA"
    }
  },
  {
    ID_Usuario: Int32(20),
    ID_Institucion: Int32(1),
    Correo: "central247@minjus.gob.pe",
    Contrasena: "Hash$2026CentralAlerta20",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(17),
      Nombre_Rol: "Operador Central 24/7"
    }
  },
  {
    ID_Usuario: Int32(21),
    ID_Institucion: Int32(1),
    Correo: "auditoria.seguridad@minjus.gob.pe",
    Contrasena: "Hash$2026AuditoriaRls21",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(19),
      Nombre_Rol: "Auditor de Seguridad"
    }
  },
  {
    ID_Usuario: Int32(22),
    ID_Institucion: Int32(1),
    Correo: "sync.offline@minjus.gob.pe",
    Contrasena: "Hash$2026SyncOffline22",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(24),
      Nombre_Rol: "Administrador Sincronización"
    }
  },
  {
    ID_Usuario: Int32(23),
    ID_Institucion: Int32(20),
    Correo: "operador.tocache@regionsanmartin.gob.pe",
    Contrasena: "Hash$2026GoreSanMartin23",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(3),
      Nombre_Rol: "Operador Estatal"
    }
  },
  {
    ID_Usuario: Int32(24),
    ID_Institucion: Int32(22),
    Correo: "operador.satipo@regionjunin.gob.pe",
    Contrasena: "Hash$2026GoreJunin24",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(3),
      Nombre_Rol: "Operador Estatal"
    }
  },
  {
    ID_Usuario: Int32(25),
    ID_Institucion: Int32(1),
    Correo: "soporte.terragard@siproda.pe",
    Contrasena: "Hash$2026SoporteTerragard25",
    Estado: "Activo",
    Rol: {
      ID_Rol: Int32(25),
      Nombre_Rol: "Soporte Técnico SIPRODA"
    }
  }
]);

db.Incidente.insertMany([
  {
    ID_Incidente: Int32(1),
    ID_Defensor: Int32(1),
    Fecha_Hora_Incidente: new Date("2026-10-05T14:20:00Z"),
    Descripcion: "Amenazas de muerte y seguimiento tras reportar invasión de tierras en Padre Abad.",
    Canal_Atencion: "App Móvil Offline SIPRODA",
    Ubicacion: { Latitud: Double(-9.038611), Longitud: Double(-75.507222), Comunidad_Referencia: "Comunidad Nativa Santa Rosa de Aguaytía - Padre Abad" },
    Evidencias: [{ Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-10-05T14:22:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Invasores del Sector Aguaytía", Actividad_Ilegal: "Tráfico de tierras" }]
  },
  {
    ID_Incidente: Int32(2),
    ID_Defensor: Int32(2),
    Fecha_Hora_Incidente: new Date("2026-10-06T09:30:00Z"),
    Descripcion: "Interceptación fluvial por madereros ilegales en la cuenca del Alto Tamaya.",
    Canal_Atencion: "Asociación Indígena APACTA",
    Ubicacion: { Latitud: Double(-8.379145), Longitud: Double(-74.553872), Comunidad_Referencia: "Comunidad Nativa Alto Tamaya - Saweto" },
    Evidencias: [{ Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-10-06T09:32:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Los Madereros del Alto Tamaya", Actividad_Ilegal: "Tala ilegal de madera" }]
  },
  {
    ID_Incidente: Int32(3),
    ID_Defensor: Int32(3),
    Fecha_Hora_Incidente: new Date("2026-10-07T16:15:00Z"),
    Descripcion: "Destrucción de hitos comunales con maquinaria pesada de minería ilegal en Inambari.",
    Canal_Atencion: "Línea Emergencia MINJUSDH",
    Ubicacion: { Latitud: Double(-12.92341), Longitud: Double(-70.11452), Comunidad_Referencia: "Comunidad Nativa Kotsimba - La Pampa" },
    Evidencias: [{ Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-10-07T16:18:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Frente Minero La Pampa", Actividad_Ilegal: "Minería ilegal aurífera" }]
  },
  {
    ID_Incidente: Int32(4),
    ID_Defensor: Int32(4),
    Fecha_Hora_Incidente: new Date("2026-10-08T11:45:00Z"),
    Descripcion: "Hostigamiento armado desde dragas auríferas ilegales en el Alto Nanay.",
    Canal_Atencion: "Radio HF Comunal",
    Ubicacion: { Latitud: Double(-3.74912), Longitud: Double(-73.25383), Comunidad_Referencia: "Comunidad Ribereña Santa María de Nanay" },
    Evidencias: [{ Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-10-08T11:46:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Draga Negra del Río Nanay", Actividad_Ilegal: "Minería ilegal aluvial" }]
  },
  {
    ID_Incidente: Int32(5),
    ID_Defensor: Int32(5),
    Fecha_Hora_Incidente: new Date("2026-10-09T10:00:00Z"),
    Descripcion: "Amenazas telefónicas contra dirigente indígena tras audiencia en Lima.",
    Canal_Atencion: "Federación Indígena AIDESEP",
    Ubicacion: { Latitud: Double(-12.075833), Longitud: Double(-77.048889), Comunidad_Referencia: "Sede Central Coordinación MINJUSDH - Jesús María" },
    Evidencias: [{ Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-10-09T10:05:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Los Topógrafos Fantasma de Pucallpa", Actividad_Ilegal: "Falsificación y tráfico de tierras" }]
  },
  {
    ID_Incidente: Int32(6),
    ID_Defensor: Int32(6),
    Fecha_Hora_Incidente: new Date("2026-10-10T15:20:00Z"),
    Descripcion: "Intimidación a ronderos campesinos que decomisaron carbón de tala ilegal.",
    Canal_Atencion: "Ronda Campesina Zonal",
    Ubicacion: { Latitud: Double(-5.19449), Longitud: Double(-80.63282), Comunidad_Referencia: "Base Regional Monitoreo Ambiental Piura" },
    Evidencias: [{ Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-10-10T15:25:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Carboneros Clandestinos de Piura", Actividad_Ilegal: "Tala ilegal de bosque seco" }]
  },
  {
    ID_Incidente: Int32(7),
    ID_Defensor: Int32(7),
    Fecha_Hora_Incidente: new Date("2026-10-11T08:40:00Z"),
    Descripcion: "Incursión de mineros ilegales transfronterizos en territorio comunal de Imaza.",
    Canal_Atencion: "Teléfono Satelital Comunal",
    Ubicacion: { Latitud: Double(-5.161944), Longitud: Double(-78.286944), Comunidad_Referencia: "Comunidad Nativa Chipe Kusu - Imaza" },
    Evidencias: [{ Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-10-11T08:42:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Traficantes del Corredor Cenepa", Actividad_Ilegal: "Minería ilegal transfronteriza" }]
  },
  {
    ID_Incidente: Int32(8),
    ID_Defensor: Int32(8),
    Fecha_Hora_Incidente: new Date("2026-10-12T13:10:00Z"),
    Descripcion: "Quema de puesto de control comunal por extractores ilegales en Río Tambo.",
    Canal_Atencion: "App Móvil Offline SIPRODA",
    Ubicacion: { Latitud: Double(-11.166667), Longitud: Double(-74.233333), Comunidad_Referencia: "Comunidad Nativa Poyeni - Río Tambo" },
    Evidencias: [{ Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-10-12T13:12:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Aserradores Nocturnos de Satipo", Actividad_Ilegal: "Tala ilegal en territorio Asháninka" }]
  },
  {
    ID_Incidente: Int32(9),
    ID_Defensor: Int32(9),
    Fecha_Hora_Incidente: new Date("2026-10-13T17:05:00Z"),
    Descripcion: "Amenazas de grupos vinculados a cultivos ilícitos de coca en Puerto Bermúdez.",
    Canal_Atencion: "Mesa de Partes FEMA",
    Ubicacion: { Latitud: Double(-10.296944), Longitud: Double(-74.936944), Comunidad_Referencia: "Comunidad Nativa Unión Siria - Pichis" },
    Evidencias: [{ Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-10-13T17:08:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Clan Cocalero del Pichis", Actividad_Ilegal: "Cultivos ilícitos de coca y narcotráfico" }]
  },
  {
    ID_Incidente: Int32(10),
    ID_Defensor: Int32(10),
    Fecha_Hora_Incidente: new Date("2026-10-14T07:50:00Z"),
    Descripcion: "Apertura ilegal de trocha forestal dentro de reserva comunal en Echarate.",
    Canal_Atencion: "Puesto de Vigilancia SERNANP",
    Ubicacion: { Latitud: Double(-12.766667), Longitud: Double(-72.583333), Comunidad_Referencia: "Comunidad Nativa Camisea - Bajo Urubamba" },
    Evidencias: [{ Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-10-14T07:52:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Madereros Furtivos del Urubamba", Actividad_Ilegal: "Tala ilegal en reserva territorial" }]
  },
  {
    ID_Incidente: Int32(11),
    ID_Defensor: Int32(11),
    Fecha_Hora_Incidente: new Date("2026-10-15T12:30:00Z"),
    Descripcion: "Usurpación violenta de parcelas tituladas de comunidad Kakataibo.",
    Canal_Atencion: "Federación Indígena ORAU",
    Ubicacion: { Latitud: Double(-9.295278), Longitud: Double(-75.9975), Comunidad_Referencia: "Comunidad Nativa Bella - Tingo María" },
    Evidencias: [{ Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-10-15T12:35:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Invasores del Sector Aguaytía", Actividad_Ilegal: "Tráfico de tierras" }]
  },
  {
    ID_Incidente: Int32(12),
    ID_Defensor: Int32(12),
    Fecha_Hora_Incidente: new Date("2026-10-16T16:40:00Z"),
    Descripcion: "Hostigamiento y violencia contra defensora ambiental en sector Uchiza.",
    Canal_Atencion: "Centro Emergencia Mujer CEM",
    Ubicacion: { Latitud: Double(-8.458889), Longitud: Double(-76.463333), Comunidad_Referencia: "Sector Alto Huallaga - Uchiza" },
    Evidencias: [{ Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-10-16T16:42:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Invasores Agrarios del Huallaga", Actividad_Ilegal: "Tráfico de tierras y deforestación" }]
  },
  {
    ID_Incidente: Int32(13),
    ID_Defensor: Int32(13),
    Fecha_Hora_Incidente: new Date("2026-10-17T09:15:00Z"),
    Descripcion: "Contaminación de bofedales y amenazas por minería informal en Macusani.",
    Canal_Atencion: "Ronda Campesina Zonal",
    Ubicacion: { Latitud: Double(-14.068056), Longitud: Double(-70.431389), Comunidad_Referencia: "Comunidad Campesina Tantamaco - Macusani" },
    Evidencias: [{ Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-10-17T09:18:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Mineros Informales de Ananea Alto", Actividad_Ilegal: "Minería ilegal en cabecera de cuenca" }]
  },
  {
    ID_Incidente: Int32(14),
    ID_Defensor: Int32(14),
    Fecha_Hora_Incidente: new Date("2026-10-18T18:20:00Z"),
    Descripcion: "Detonaciones y amenazas armadas contra comité ambiental en Pataz.",
    Canal_Atencion: "Comisaría Sectorial PNP",
    Ubicacion: { Latitud: Double(-8.026389), Longitud: Double(-77.498611), Comunidad_Referencia: "Comunidad Campesina Llacuabamba - Pataz" },
    Evidencias: [{ Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-10-18T18:25:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Mineros Furtivos de Pataz", Actividad_Ilegal: "Minería ilegal subterránea" }]
  },
  {
    ID_Incidente: Int32(15),
    ID_Defensor: Int32(15),
    Fecha_Hora_Incidente: new Date("2026-10-19T10:50:00Z"),
    Descripcion: "Deforestación reciente detectada por GEOBOSQUES con bloqueo armado de acceso.",
    Canal_Atencion: "Alerta Satelital GEOBOSQUES",
    Ubicacion: { Latitud: Double(-5.145833), Longitud: Double(-79.001389), Comunidad_Referencia: "Comunidad Nativa Naranjos - San Ignacio" },
    Evidencias: [{ Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-10-19T10:51:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Los Madereros del Alto Tamaya", Actividad_Ilegal: "Tala ilegal de madera" }]
  },
  {
    ID_Incidente: Int32(16),
    ID_Defensor: Int32(16),
    Fecha_Hora_Incidente: new Date("2026-10-20T14:00:00Z"),
    Descripcion: "Represalias por denuncia de vertimientos tóxicos en cabecera de cuenca.",
    Canal_Atencion: "Oficina Defensoría del Pueblo",
    Ubicacion: { Latitud: Double(-9.516667), Longitud: Double(-77.516667), Comunidad_Referencia: "Comunidad Campesina Cordillera Blanca" },
    Evidencias: [{ Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-10-20T14:05:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Dragueros del Bajo Marañón", Actividad_Ilegal: "Minería ilegal en cauce amazónico" }]
  },
  {
    ID_Incidente: Int32(17),
    ID_Defensor: Int32(17),
    Fecha_Hora_Incidente: new Date("2026-10-21T11:25:00Z"),
    Descripcion: "Amenazas durante inspección hídrica en comunidad campesina de Curahuasi.",
    Canal_Atencion: "Subprefectura Distrital",
    Ubicacion: { Latitud: Double(-13.541389), Longitud: Double(-72.703333), Comunidad_Referencia: "Comunidad Campesina Antilla - Curahuasi" },
    Evidencias: [{ Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-10-21T11:28:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Banda El Dorado de Inambari", Actividad_Ilegal: "Minería ilegal y extorsión" }]
  },
  {
    ID_Incidente: Int32(18),
    ID_Defensor: Int32(18),
    Fecha_Hora_Incidente: new Date("2026-10-22T15:35:00Z"),
    Descripcion: "Intimidación a lideresa quechua por oposición a ocupación ilegal de tierras.",
    Canal_Atencion: "Portal Web Ligero SIPRODA",
    Ubicacion: { Latitud: Double(-15.638333), Longitud: Double(-71.601111), Comunidad_Referencia: "Comunidad Campesina Yanque Urinsaya" },
    Evidencias: [{ Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-10-22T15:38:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Usurpadores Quebrada Yanayacu", Actividad_Ilegal: "Tráfico de tierras comunales" }]
  },
  {
    ID_Incidente: Int32(19),
    ID_Defensor: Int32(19),
    Fecha_Hora_Incidente: new Date("2026-10-23T09:05:00Z"),
    Descripcion: "Hostigamiento tras participación en mesa técnica de diálogo socioambiental.",
    Canal_Atencion: "Mesa Técnica PCM",
    Ubicacion: { Latitud: Double(-13.048611), Longitud: Double(-74.138889), Comunidad_Referencia: "Comunidad Campesina Moya - Quinua" },
    Evidencias: [{ Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-10-23T09:10:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Grupo Armado VRAEM Norte", Actividad_Ilegal: "Narcotráfico y amenazas armadas" }]
  },
  {
    ID_Incidente: Int32(20),
    ID_Defensor: Int32(20),
    Fecha_Hora_Incidente: new Date("2026-10-24T16:50:00Z"),
    Descripcion: "Quema de totorales y amenazas de traficantes de terrenos en humedales.",
    Canal_Atencion: "Portal Web Ligero SIPRODA",
    Ubicacion: { Latitud: Double(-11.876389), Longitud: Double(-77.1275), Comunidad_Referencia: "Asociación Pescadores Artesanales Ventanilla" },
    Evidencias: [{ Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-10-24T16:52:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Usurpadores Quebrada Yanayacu", Actividad_Ilegal: "Tráfico de tierras comunales" }]
  },
  {
    ID_Incidente: Int32(21),
    ID_Defensor: Int32(21),
    Fecha_Hora_Incidente: new Date("2026-10-25T13:45:00Z"),
    Descripcion: "Agresión física a autoridad comunal durante patrullaje preventivo.",
    Canal_Atencion: "Comisaría Sectorial PNP",
    Ubicacion: { Latitud: Double(-12.395833), Longitud: Double(-74.868056), Comunidad_Referencia: "Comunidad Campesina Viñas - Tayacaja" },
    Evidencias: [{ Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-10-25T13:50:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Trocheros de Puerto Bermúdez", Actividad_Ilegal: "Apertura ilegal de vías y tráfico de tierras" }]
  },
  {
    ID_Incidente: Int32(22),
    ID_Defensor: Int32(22),
    Fecha_Hora_Incidente: new Date("2026-10-26T08:15:00Z"),
    Descripcion: "Incursión de embarcaciones furtivas en zona de amortiguamiento costera.",
    Canal_Atencion: "Puesto de Vigilancia SERNANP",
    Ubicacion: { Latitud: Double(-15.365278), Longitud: Double(-75.160278), Comunidad_Referencia: "Asociación Extractores Marisqueros San Juan" },
    Evidencias: [{ Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-10-26T08:18:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Invasores Zona Amortiguamiento Bahuaja", Actividad_Ilegal: "Minería ilegal y tala" }]
  },
  {
    ID_Incidente: Int32(23),
    ID_Defensor: Int32(23),
    Fecha_Hora_Incidente: new Date("2026-10-27T10:30:00Z"),
    Descripcion: "Amenazas por defensa de bosques reliquia y nacientes de agua en Incahuasi.",
    Canal_Atencion: "Enlace Intercultural MINCUL",
    Ubicacion: { Latitud: Double(-6.235833), Longitud: Double(-79.318611), Comunidad_Referencia: "Comunidad Campesina San Isidro Labrador" },
    Evidencias: [{ Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-10-27T10:33:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Sindicato Clandestino Shirambari", Actividad_Ilegal: "Tala ilegal de cedro y caoba" }]
  },
  {
    ID_Incidente: Int32(24),
    ID_Defensor: Int32(24),
    Fecha_Hora_Incidente: new Date("2026-10-28T14:55:00Z"),
    Descripcion: "Sabotaje a puntos de monitoreo de calidad de agua en cuenca Torata.",
    Canal_Atencion: "Correo Oficial Alerta Temprana",
    Ubicacion: { Latitud: Double(-17.076944), Longitud: Double(-70.843889), Comunidad_Referencia: "Comunidad Campesina Torata Alta" },
    Evidencias: [{ Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-10-28T14:58:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Frente Minero La Pampa", Actividad_Ilegal: "Minería ilegal aurífera" }]
  },
  {
    ID_Incidente: Int32(25),
    ID_Defensor: Int32(25),
    Fecha_Hora_Incidente: new Date("2026-10-29T11:10:00Z"),
    Descripcion: "Intimidación a dirigentes comunales tras presentar informe técnico ambiental.",
    Canal_Atencion: "Oficina Regional GORE",
    Ubicacion: { Latitud: Double(-17.421667), Longitud: Double(-70.513611), Comunidad_Referencia: "Comunidad Campesina Ilabaya" },
    Evidencias: [{ Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-10-29T11:15:00Z") }],
    Agresores: [{ Nombre_Grupo_Alias: "Los Peajeros del Río Tigre", Actividad_Ilegal: "Narcotráfico y extorsión fluvial" }]
  },
  {
    ID_Incidente: Int32(26),
    ID_Defensor: Int32(26),
    Fecha_Hora_Incidente: new Date("2026-11-01T08:30:00Z"),
    Descripcion: "Amedrentamiento con disparos al aire contra monitores comunales en Santa Rosa de Aguaytía.",
    Canal_Atencion: "App Móvil Offline SIPRODA",
    Ubicacion: { Latitud: Double(-9.038611), Longitud: Double(-75.507222), Comunidad_Referencia: "Comunidad Nativa Santa Rosa de Aguaytía - Padre Abad" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-01T08:35:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-01T08:36:00Z") },
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-01T08:40:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Frente Aurífero Alto Malinowski", Actividad_Ilegal: "Minería ilegal aluvial" },
      { Nombre_Grupo_Alias: "Invasores del Sector Aguaytía", Actividad_Ilegal: "Tráfico de tierras" }
    ]
  },
  {
    ID_Incidente: Int32(27),
    ID_Defensor: Int32(27),
    Fecha_Hora_Incidente: new Date("2026-11-02T10:15:00Z"),
    Descripcion: "Bloqueo fluvial y decomiso ilegal de embarcación comunitaria en el sector Alto Tamaya.",
    Canal_Atencion: "Asociación Indígena APACTA",
    Ubicacion: { Latitud: Double(-8.379145), Longitud: Double(-74.553872), Comunidad_Referencia: "Comunidad Nativa Alto Tamaya - Saweto" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-02T10:18:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-02T10:20:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-02T11:00:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Madereros Clandestinos del Abujao", Actividad_Ilegal: "Tala ilegal de madera" },
      { Nombre_Grupo_Alias: "Los Madereros del Alto Tamaya", Actividad_Ilegal: "Tala ilegal de madera" }
    ]
  },
  {
    ID_Incidente: Int32(28),
    ID_Defensor: Int32(28),
    Fecha_Hora_Incidente: new Date("2026-11-03T14:40:00Z"),
    Descripcion: "Vertimiento de mercurio y destrucción de quebrada comunal por dragas en Kotsimba.",
    Canal_Atencion: "Línea Emergencia MINJUSDH",
    Ubicacion: { Latitud: Double(-12.92341), Longitud: Double(-70.11452), Comunidad_Referencia: "Comunidad Nativa Kotsimba - La Pampa" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-03T14:45:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-03T14:46:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-03T15:30:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Invasores del Corredor Yurúa", Actividad_Ilegal: "Tráfico de tierras comunales" },
      { Nombre_Grupo_Alias: "Frente Minero La Pampa", Actividad_Ilegal: "Minería ilegal aurífera" }
    ]
  },
  {
    ID_Incidente: Int32(29),
    ID_Defensor: Int32(29),
    Fecha_Hora_Incidente: new Date("2026-11-04T09:20:00Z"),
    Descripcion: "Persecución de deslizadores armados tras denuncia ambiental en Santa María de Nanay.",
    Canal_Atencion: "Radio HF Comunal",
    Ubicacion: { Latitud: Double(-3.74912), Longitud: Double(-73.25383), Comunidad_Referencia: "Comunidad Ribereña Santa María de Nanay" },
    Evidencias: [
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-04T09:25:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-04T09:26:00Z") },
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-04T09:30:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Cartel Fluvial del Bajo Putumayo", Actividad_Ilegal: "Narcotráfico y extorsión fluvial" },
      { Nombre_Grupo_Alias: "Draga Negra del Río Nanay", Actividad_Ilegal: "Minería ilegal aluvial" }
    ]
  },
  {
    ID_Incidente: Int32(30),
    ID_Defensor: Int32(30),
    Fecha_Hora_Incidente: new Date("2026-11-05T16:00:00Z"),
    Descripcion: "Mensajes extorsivos enviados a dirigente amazónico durante gestiones ante el MINJUSDH.",
    Canal_Atencion: "Federación Indígena AIDESEP",
    Ubicacion: { Latitud: Double(-12.075833), Longitud: Double(-77.048889), Comunidad_Referencia: "Sede Central Coordinación MINJUSDH - Jesús María" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-05T16:05:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-05T16:20:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-05T16:22:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Dragueros Nocturnos del Río Santiago", Actividad_Ilegal: "Minería ilegal en cauce amazónico" },
      { Nombre_Grupo_Alias: "Los Topógrafos Fantasma de Pucallpa", Actividad_Ilegal: "Falsificación y tráfico de tierras" }
    ]
  },
  {
    ID_Incidente: Int32(31),
    ID_Defensor: Int32(31),
    Fecha_Hora_Incidente: new Date("2026-11-06T11:10:00Z"),
    Descripcion: "Quema de parcelas agroforestales tras intervención de ronda campesina en bosque seco.",
    Canal_Atencion: "Ronda Campesina Zonal",
    Ubicacion: { Latitud: Double(-5.19449), Longitud: Double(-80.63282), Comunidad_Referencia: "Base Regional Monitoreo Ambiental Piura" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-06T11:15:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-06T11:16:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-06T12:00:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Traficantes de Madera del Pachitea", Actividad_Ilegal: "Tala ilegal y blanqueo forestal" },
      { Nombre_Grupo_Alias: "Carboneros Clandestinos de Piura", Actividad_Ilegal: "Tala ilegal de bosque seco" }
    ]
  },
  {
    ID_Incidente: Int32(32),
    ID_Defensor: Int32(32),
    Fecha_Hora_Incidente: new Date("2026-11-07T07:45:00Z"),
    Descripcion: "Incursión nocturna de maquinaria minera en linderos de la comunidad nativa Chipe Kusu.",
    Canal_Atencion: "Teléfono Satelital Comunal",
    Ubicacion: { Latitud: Double(-5.161944), Longitud: Double(-78.286944), Comunidad_Referencia: "Comunidad Nativa Chipe Kusu - Imaza" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-07T07:50:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-07T07:51:00Z") },
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-07T08:05:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Clan Cocalero del Alto Ene", Actividad_Ilegal: "Cultivos ilícitos de coca y narcotráfico" },
      { Nombre_Grupo_Alias: "Traficantes del Corredor Cenepa", Actividad_Ilegal: "Minería ilegal transfronteriza" }
    ]
  },
  {
    ID_Incidente: Int32(33),
    ID_Defensor: Int32(33),
    Fecha_Hora_Incidente: new Date("2026-11-08T13:25:00Z"),
    Descripcion: "Retención temporal de comuneros que patrullaban trocha clandestina en Poyeni.",
    Canal_Atencion: "App Móvil Offline SIPRODA",
    Ubicacion: { Latitud: Double(-11.166667), Longitud: Double(-74.233333), Comunidad_Referencia: "Comunidad Nativa Poyeni - Río Tambo" },
    Evidencias: [
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-08T13:30:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-08T13:32:00Z") },
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-08T13:40:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Usurpadores de la Reserva Amarakaeri", Actividad_Ilegal: "Minería ilegal en área protegida" },
      { Nombre_Grupo_Alias: "Aserradores Nocturnos de Satipo", Actividad_Ilegal: "Tala ilegal en territorio Asháninka" }
    ]
  },
  {
    ID_Incidente: Int32(34),
    ID_Defensor: Int32(34),
    Fecha_Hora_Incidente: new Date("2026-11-09T15:50:00Z"),
    Descripcion: "Amenazas escritas dejadas en local comunal de Unión Siria por bandas de tráfico de tierras.",
    Canal_Atencion: "Mesa de Partes FEMA",
    Ubicacion: { Latitud: Double(-10.296944), Longitud: Double(-74.936944), Comunidad_Referencia: "Comunidad Nativa Unión Siria - Pichis" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-09T15:52:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-09T16:10:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-09T16:12:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Los Trocheros del Río Sepahua", Actividad_Ilegal: "Apertura ilegal de vías y tala ilegal" },
      { Nombre_Grupo_Alias: "Clan Cocalero del Pichis", Actividad_Ilegal: "Cultivos ilícitos de coca y narcotráfico" }
    ]
  },
  {
    ID_Incidente: Int32(35),
    ID_Defensor: Int32(35),
    Fecha_Hora_Incidente: new Date("2026-11-10T08:15:00Z"),
    Descripcion: "Tala selectiva de caoba detectada en zona intangible cercana a Camisea.",
    Canal_Atencion: "Puesto de Vigilancia SERNANP",
    Ubicacion: { Latitud: Double(-12.766667), Longitud: Double(-72.583333), Comunidad_Referencia: "Comunidad Nativa Camisea - Bajo Urubamba" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-10T08:20:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-10T08:21:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-10T09:00:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Banda Minera La Rinconada Sur", Actividad_Ilegal: "Minería ilegal subterránea" },
      { Nombre_Grupo_Alias: "Madereros Furtivos del Urubamba", Actividad_Ilegal: "Tala ilegal en reserva territorial" }
    ]
  },
  {
    ID_Incidente: Int32(36),
    ID_Defensor: Int32(36),
    Fecha_Hora_Incidente: new Date("2026-11-11T12:05:00Z"),
    Descripcion: "Destrucción de cultivos de panllevar como represalia contra lideresa Kakataibo.",
    Canal_Atencion: "Federación Indígena ORAU",
    Ubicacion: { Latitud: Double(-9.295278), Longitud: Double(-75.9975), Comunidad_Referencia: "Comunidad Nativa Bella - Tingo María" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-11T12:10:00Z") },
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-11T12:15:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-11T12:18:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Invasores Agrarios del Bajo Huallaga", Actividad_Ilegal: "Tráfico de tierras y deforestación" },
      { Nombre_Grupo_Alias: "Invasores del Sector Aguaytía", Actividad_Ilegal: "Tráfico de tierras" }
    ]
  },
  {
    ID_Incidente: Int32(37),
    ID_Defensor: Int32(37),
    Fecha_Hora_Incidente: new Date("2026-11-12T17:30:00Z"),
    Descripcion: "Hostigamiento domiciliario contra defensora ambiental del sector Alto Huallaga.",
    Canal_Atencion: "Centro Emergencia Mujer CEM",
    Ubicacion: { Latitud: Double(-8.458889), Longitud: Double(-76.463333), Comunidad_Referencia: "Sector Alto Huallaga - Uchiza" },
    Evidencias: [
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-12T17:35:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-12T18:00:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-12T18:02:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Extractora Furtiva del Río Curanja", Actividad_Ilegal: "Tala ilegal de cedro y caoba" },
      { Nombre_Grupo_Alias: "Invasores Agrarios del Huallaga", Actividad_Ilegal: "Tráfico de tierras y deforestación" }
    ]
  },
  {
    ID_Incidente: Int32(38),
    ID_Defensor: Int32(38),
    Fecha_Hora_Incidente: new Date("2026-11-13T09:40:00Z"),
    Descripcion: "Desvío ilegal de aguas de bofedal y agresión verbal a dirigentes de Tantamaco.",
    Canal_Atencion: "Ronda Campesina Zonal",
    Ubicacion: { Latitud: Double(-14.068056), Longitud: Double(-70.431389), Comunidad_Referencia: "Comunidad Campesina Tantamaco - Macusani" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-13T09:45:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-13T09:46:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-13T10:30:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Los Peajeros del Canal Puinahua", Actividad_Ilegal: "Extorsión y tráfico ilegal de fauna" },
      { Nombre_Grupo_Alias: "Mineros Informales de Ananea Alto", Actividad_Ilegal: "Minería ilegal en cabecera de cuenca" }
    ]
  },
  {
    ID_Incidente: Int32(39),
    ID_Defensor: Int32(39),
    Fecha_Hora_Incidente: new Date("2026-11-14T19:10:00Z"),
    Descripcion: "Ataque con explosivos contra caseta de vigilancia ambiental en Llacuabamba.",
    Canal_Atencion: "Comisaría Sectorial PNP",
    Ubicacion: { Latitud: Double(-8.026389), Longitud: Double(-77.498611), Comunidad_Referencia: "Comunidad Campesina Llacuabamba - Pataz" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-14T19:15:00Z") },
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-14T19:18:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-14T20:00:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Mineros Ilegales de Chinchipe Alto", Actividad_Ilegal: "Minería ilegal transfronteriza" },
      { Nombre_Grupo_Alias: "Mineros Furtivos de Pataz", Actividad_Ilegal: "Minería ilegal subterránea" }
    ]
  },
  {
    ID_Incidente: Int32(40),
    ID_Defensor: Int32(40),
    Fecha_Hora_Incidente: new Date("2026-11-15T10:25:00Z"),
    Descripcion: "Deforestación acelerada por apertura de trocha ilegal detectada vía alerta satelital.",
    Canal_Atencion: "Alerta Satelital GEOBOSQUES",
    Ubicacion: { Latitud: Double(-5.145833), Longitud: Double(-79.001389), Comunidad_Referencia: "Comunidad Nativa Naranjos - San Ignacio" },
    Evidencias: [
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-15T10:26:00Z") },
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-15T10:30:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-15T11:10:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Sindicato Clandestino de Carbón Olmos", Actividad_Ilegal: "Tala ilegal de bosque seco" },
      { Nombre_Grupo_Alias: "Red Maderera del Río Napo", Actividad_Ilegal: "Tala ilegal y blanqueo forestal" }
    ]
  },
  {
    ID_Incidente: Int32(41),
    ID_Defensor: Int32(41),
    Fecha_Hora_Incidente: new Date("2026-11-16T14:15:00Z"),
    Descripcion: "Amenazas tras presentar muestras de agua contaminada con relaves en Cordillera Blanca.",
    Canal_Atencion: "Oficina Defensoría del Pueblo",
    Ubicacion: { Latitud: Double(-9.516667), Longitud: Double(-77.516667), Comunidad_Referencia: "Comunidad Campesina Cordillera Blanca" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-16T14:20:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-16T14:22:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-16T15:00:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Frente de Invasores Lomas de Carabayllo", Actividad_Ilegal: "Tráfico de terrenos y amenazas" },
      { Nombre_Grupo_Alias: "Dragueros del Bajo Marañón", Actividad_Ilegal: "Minería ilegal en cauce amazónico" }
    ]
  },
  {
    ID_Incidente: Int32(42),
    ID_Defensor: Int32(42),
    Fecha_Hora_Incidente: new Date("2026-11-17T11:50:00Z"),
    Descripcion: "Intimidación a integrantes del comité de agua durante inspección en Curahuasi.",
    Canal_Atencion: "Subprefectura Distrital",
    Ubicacion: { Latitud: Double(-13.541389), Longitud: Double(-72.703333), Comunidad_Referencia: "Comunidad Campesina Antilla - Curahuasi" },
    Evidencias: [
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-17T11:55:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-17T11:56:00Z") },
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-17T12:05:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Red de Acopiadores del Río Apurímac", Actividad_Ilegal: "Narcotráfico y amenazas armadas" },
      { Nombre_Grupo_Alias: "Banda El Dorado de Inambari", Actividad_Ilegal: "Minería ilegal y extorsión" }
    ]
  },
  {
    ID_Incidente: Int32(43),
    ID_Defensor: Int32(43),
    Fecha_Hora_Incidente: new Date("2026-11-18T16:20:00Z"),
    Descripcion: "Usurpación de terrenos comunales y amenazas contra defensores del valle del Colca.",
    Canal_Atencion: "Portal Web Ligero SIPRODA",
    Ubicacion: { Latitud: Double(-15.638333), Longitud: Double(-71.601111), Comunidad_Referencia: "Comunidad Campesina Yanque Urinsaya" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-18T16:25:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-18T16:26:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-18T17:00:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Dragas Fantasma del Río Chambira", Actividad_Ilegal: "Minería ilegal aurífera" },
      { Nombre_Grupo_Alias: "Usurpadores Quebrada Yanayacu", Actividad_Ilegal: "Tráfico de tierras comunales" }
    ]
  },
  {
    ID_Incidente: Int32(44),
    ID_Defensor: Int32(44),
    Fecha_Hora_Incidente: new Date("2026-11-19T09:35:00Z"),
    Descripcion: "Hostigamiento tras denunciar tráfico de tierras en cabeceras de cuenca de Quinua.",
    Canal_Atencion: "Mesa Técnica PCM",
    Ubicacion: { Latitud: Double(-13.048611), Longitud: Double(-74.138889), Comunidad_Referencia: "Comunidad Campesina Moya - Quinua" },
    Evidencias: [
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-19T09:40:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-19T10:15:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-19T10:18:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Traficantes de Tierras de Nueva Requena", Actividad_Ilegal: "Falsificación y tráfico de tierras" },
      { Nombre_Grupo_Alias: "Grupo Armado VRAEM Norte", Actividad_Ilegal: "Narcotráfico y amenazas armadas" }
    ]
  },
  {
    ID_Incidente: Int32(45),
    ID_Defensor: Int32(45),
    Fecha_Hora_Incidente: new Date("2026-11-20T15:45:00Z"),
    Descripcion: "Relleno ilegal de humedales y amenazas contra pescadores artesanales de Ventanilla.",
    Canal_Atencion: "Portal Web Ligero SIPRODA",
    Ubicacion: { Latitud: Double(-11.876389), Longitud: Double(-77.1275), Comunidad_Referencia: "Asociación Pescadores Artesanales Ventanilla" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-20T15:50:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-20T15:52:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-20T16:30:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Madereros Armados del Alto Perené", Actividad_Ilegal: "Tala ilegal en territorio Asháninka" },
      { Nombre_Grupo_Alias: "Trocheros de Puerto Bermúdez", Actividad_Ilegal: "Apertura ilegal de vías y tráfico de tierras" }
    ]
  },
  {
    ID_Incidente: Int32(46),
    ID_Defensor: Int32(46),
    Fecha_Hora_Incidente: new Date("2026-11-21T13:00:00Z"),
    Descripcion: "Agresión física contra autoridad comunal durante defensa de fuentes hídricas en Tayacaja.",
    Canal_Atencion: "Comisaría Sectorial PNP",
    Ubicacion: { Latitud: Double(-12.395833), Longitud: Double(-74.868056), Comunidad_Referencia: "Comunidad Campesina Viñas - Tayacaja" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-21T13:05:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-21T13:40:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-21T13:42:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Mineros Informales de Huamachuco", Actividad_Ilegal: "Minería ilegal y contaminación hídrica" },
      { Nombre_Grupo_Alias: "Extractora Clandestina Tahuamanu", Actividad_Ilegal: "Tala ilegal de shihuahuaco" }
    ]
  },
  {
    ID_Incidente: Int32(47),
    ID_Defensor: Int32(47),
    Fecha_Hora_Incidente: new Date("2026-11-21T18:10:00Z"),
    Descripcion: "Extracción ilegal con explosivos en zona marina protegida frente a San Juan.",
    Canal_Atencion: "Puesto de Vigilancia SERNANP",
    Ubicacion: { Latitud: Double(-15.365278), Longitud: Double(-75.160278), Comunidad_Referencia: "Asociación Extractores Marisqueros San Juan" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-21T18:15:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-21T18:16:00Z") },
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-21T18:25:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Cazadores y Traficantes del Pacaya", Actividad_Ilegal: "Tráfico ilegal de fauna silvestre" },
      { Nombre_Grupo_Alias: "Invasores Zona Amortiguamiento Bahuaja", Actividad_Ilegal: "Minería ilegal y tala" }
    ]
  },
  {
    ID_Incidente: Int32(48),
    ID_Defensor: Int32(48),
    Fecha_Hora_Incidente: new Date("2026-11-22T10:05:00Z"),
    Descripcion: "Amenazas contra monitores quechuas que protegen bosques reliquia de Incahuasi.",
    Canal_Atencion: "Enlace Intercultural MINCUL",
    Ubicacion: { Latitud: Double(-6.235833), Longitud: Double(-79.318611), Comunidad_Referencia: "Comunidad Campesina San Isidro Labrador" },
    Evidencias: [
      { Tipo_Evidencia: "Audio", Fecha_Captura: new Date("2026-11-22T10:10:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-22T10:12:00Z") },
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-22T10:20:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Invasores de Bofedales de Carabaya", Actividad_Ilegal: "Minería ilegal en cabecera de cuenca" },
      { Nombre_Grupo_Alias: "Sindicato Clandestino Shirambari", Actividad_Ilegal: "Tala ilegal de cedro y caoba" }
    ]
  },
  {
    ID_Incidente: Int32(49),
    ID_Defensor: Int32(49),
    Fecha_Hora_Incidente: new Date("2026-11-22T14:30:00Z"),
    Descripcion: "Daño intencional a estaciones de monitoreo hídrico en la cuenca de Torata.",
    Canal_Atencion: "Correo Oficial Alerta Temprana",
    Ubicacion: { Latitud: Double(-17.076944), Longitud: Double(-70.843889), Comunidad_Referencia: "Comunidad Campesina Torata Alta" },
    Evidencias: [
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-22T14:35:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-22T14:36:00Z") },
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-22T15:10:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Clan Forestal del Río Morona", Actividad_Ilegal: "Tala ilegal de shihuahuaco" },
      { Nombre_Grupo_Alias: "Traficantes de Fauna Iquitos Sur", Actividad_Ilegal: "Tráfico ilegal de fauna silvestre" }
    ]
  },
  {
    ID_Incidente: Int32(50),
    ID_Defensor: Int32(50),
    Fecha_Hora_Incidente: new Date("2026-11-23T11:40:00Z"),
    Descripcion: "Coacción contra dirigentes comunales de Ilabaya por oposición a vertimientos mineros.",
    Canal_Atencion: "Oficina Regional GORE",
    Ubicacion: { Latitud: Double(-17.421667), Longitud: Double(-70.513611), Comunidad_Referencia: "Comunidad Campesina Ilabaya" },
    Evidencias: [
      { Tipo_Evidencia: "Denuncia", Fecha_Captura: new Date("2026-11-23T12:00:00Z") },
      { Tipo_Evidencia: "Coordenada GPS", Fecha_Captura: new Date("2026-11-23T12:02:00Z") },
      { Tipo_Evidencia: "Fotografía", Fecha_Captura: new Date("2026-11-23T12:10:00Z") }
    ],
    Agresores: [
      { Nombre_Grupo_Alias: "Banda El Socavón de Nazca", Actividad_Ilegal: "Minería ilegal aurífera" },
      { Nombre_Grupo_Alias: "Los Peajeros del Río Tigre", Actividad_Ilegal: "Narcotráfico y extorsión fluvial" }
    ]
  }
]);

db.Bitacora.insertMany([
  {
    ID_Bitacora: Int32(1),
    ID_Medida: Int32(1),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-08T10:00:00Z"),
    Observaciones: "Ronda policial ejecutada en Padre Abad con firma de lideresa.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(2),
    ID_Medida: Int32(2),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-09T11:30:00Z"),
    Observaciones: "Patrullaje fluvial conjunto en cuenca del río Tamaya sin novedad.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(3),
    ID_Medida: Int32(3),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-10-10T15:00:00Z"),
    Observaciones: "Notificación formal de garantías personales en Tambopata.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(4),
    ID_Medida: Int32(4),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-11T09:20:00Z"),
    Observaciones: "Operativo de control fluvial realizado en sector Alto Nanay.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(5),
    ID_Medida: Int32(5),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-12T14:00:00Z"),
    Observaciones: "Resguardo policial brindado durante diligencia fiscal en Lima.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(6),
    ID_Medida: Int32(6),
    ID_Usuario: Int32(3),
    Fecha_Diligencia: new Date("2026-10-13T16:10:00Z"),
    Observaciones: "Pendiente asignación de patrullero rural en sector bosque seco.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(7),
    ID_Medida: Int32(7),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-14T10:40:00Z"),
    Observaciones: "Visita de verificación policial en comunidad nativa de Imaza.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(8),
    ID_Medida: Int32(8),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-10-15T08:30:00Z"),
    Observaciones: "Traslado y alojamiento seguro ejecutado para defensor de Río Tambo.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(9),
    ID_Medida: Int32(9),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-16T12:15:00Z"),
    Observaciones: "Ronda preventiva realizada en comunidad Unión Siria - Pichis.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(10),
    ID_Medida: Int32(10),
    ID_Usuario: Int32(7),
    Fecha_Diligencia: new Date("2026-10-17T09:45:00Z"),
    Observaciones: "Patrullaje conjunto SERNANP-PNP ejecutado en sector Camisea.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(11),
    ID_Medida: Int32(11),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-10-18T11:00:00Z"),
    Observaciones: "En espera de oficio de coordinación con comisaría de Rupa-Rupa.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(12),
    ID_Medida: Int32(12),
    ID_Usuario: Int32(14),
    Fecha_Diligencia: new Date("2026-10-19T15:30:00Z"),
    Observaciones: "Ingreso a casa de acogida y asistencia psicosocial ejecutada.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(13),
    ID_Medida: Int32(13),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-20T10:20:00Z"),
    Observaciones: "Visita postergada por bloqueo climático en acceso a Macusani.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(14),
    ID_Medida: Int32(14),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-21T08:00:00Z"),
    Observaciones: "Puesto fijo de resguardo policial instalado en Pataz.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(15),
    ID_Medida: Int32(15),
    ID_Usuario: Int32(8),
    Fecha_Diligencia: new Date("2026-10-22T13:50:00Z"),
    Observaciones: "Inspección forestal georreferenciada ejecutada en San Ignacio.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(16),
    ID_Medida: Int32(16),
    ID_Usuario: Int32(6),
    Fecha_Diligencia: new Date("2026-10-23T16:00:00Z"),
    Observaciones: "Entrevista defensorial realizada; pendiente informe policial.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(17),
    ID_Medida: Int32(17),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-10-24T09:10:00Z"),
    Observaciones: "En evaluación de riesgo para emisión de resolución directoral.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(18),
    ID_Medida: Int32(18),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-25T11:40:00Z"),
    Observaciones: "Ronda preventiva ejecutada en comunidad Yanque Urinsaya.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(19),
    ID_Medida: Int32(19),
    ID_Usuario: Int32(13),
    Fecha_Diligencia: new Date("2026-10-26T14:25:00Z"),
    Observaciones: "Acompañamiento institucional cumplido en sesión de mesa PCM.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(20),
    ID_Medida: Int32(20),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-27T17:10:00Z"),
    Observaciones: "Patrullaje nocturno ejecutado en perímetro de humedales.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(21),
    ID_Medida: Int32(21),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-28T10:30:00Z"),
    Observaciones: "Verificación domiciliaria y ronda ejecutada en Tayacaja.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(22),
    ID_Medida: Int32(22),
    ID_Usuario: Int32(7),
    Fecha_Diligencia: new Date("2026-10-29T08:50:00Z"),
    Observaciones: "Pendiente disponibilidad de embarcación para patrullaje marino.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(23),
    ID_Medida: Int32(23),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-02T09:00:00Z"),
    Observaciones: "Medida venció sin solicitud oportuna de prórroga; requiere alerta.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(24),
    ID_Medida: Int32(24),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-03T11:15:00Z"),
    Observaciones: "Expediente en trámite inicial ante subprefectura de Torata.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(25),
    ID_Medida: Int32(25),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-06T10:00:00Z"),
    Observaciones: "Plazo culminado; se programa reevaluación de riesgo en Ilabaya.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(26),
    ID_Medida: Int32(1),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-15T09:10:00Z"),
    Observaciones: "Segunda ronda de patrullaje policial ejecutada en Santa Rosa de Aguaytía sin incidentes.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(27),
    ID_Medida: Int32(2),
    ID_Usuario: Int32(19),
    Fecha_Diligencia: new Date("2026-10-16T10:25:00Z"),
    Observaciones: "Verificación fluvial conjunta realizada en el tramo medio del río Tamaya con directiva APACTA.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(28),
    ID_Medida: Int32(3),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-10-18T11:40:00Z"),
    Observaciones: "Acta de garantía personal notificada en Tambopata; verificación domiciliaria ejecutada.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(29),
    ID_Medida: Int32(4),
    ID_Usuario: Int32(17),
    Fecha_Diligencia: new Date("2026-10-19T08:30:00Z"),
    Observaciones: "Patrullaje fluvial de control realizado en quebradas afluentes del Alto Nanay.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(30),
    ID_Medida: Int32(5),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-20T15:00:00Z"),
    Observaciones: "Escolta policial ejecutada durante traslado del dirigente hacia sede fiscal en Lima.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(31),
    ID_Medida: Int32(6),
    ID_Usuario: Int32(3),
    Fecha_Diligencia: new Date("2026-10-21T14:15:00Z"),
    Observaciones: "Coordinación con comisaría sectorial de Piura para programar ronda en bosque seco.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(32),
    ID_Medida: Int32(7),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-22T09:45:00Z"),
    Observaciones: "Patrullaje fronterizo ejecutado en inmediaciones de Chipe Kusu (Imaza) sin novedad.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(33),
    ID_Medida: Int32(8),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-10-23T10:20:00Z"),
    Observaciones: "Visita de seguimiento en albergue temporal; condiciones de seguridad verificadas.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(34),
    ID_Medida: Int32(9),
    ID_Usuario: Int32(24),
    Fecha_Diligencia: new Date("2026-10-24T11:35:00Z"),
    Observaciones: "Ronda preventiva ejecutada en Puerto Bermúdez con participación de autoridades locales.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(35),
    ID_Medida: Int32(10),
    ID_Usuario: Int32(7),
    Fecha_Diligencia: new Date("2026-10-25T08:50:00Z"),
    Observaciones: "Patrullaje conjunto ejecutado en puesto de vigilancia cercano a Camisea.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(36),
    ID_Medida: Int32(11),
    ID_Usuario: Int32(18),
    Fecha_Diligencia: new Date("2026-10-26T16:10:00Z"),
    Observaciones: "Revisión de expediente de saneamiento físico-legal en coordinación con ORAU.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(37),
    ID_Medida: Int32(12),
    ID_Usuario: Int32(14),
    Fecha_Diligencia: new Date("2026-10-27T12:00:00Z"),
    Observaciones: "Seguimiento psicosocial y verificación de resguardo ejecutados en centro de acogida CEM.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(38),
    ID_Medida: Int32(13),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-10-28T09:30:00Z"),
    Observaciones: "Solicitud derivada a comisaría de Macusani; pendiente disponibilidad de unidad móvil.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(39),
    ID_Medida: Int32(14),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-10-29T07:45:00Z"),
    Observaciones: "Relevo de guardia policial ejecutado en puesto de resguardo de Llacuabamba (Pataz).",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(40),
    ID_Medida: Int32(15),
    ID_Usuario: Int32(8),
    Fecha_Diligencia: new Date("2026-10-30T13:20:00Z"),
    Observaciones: "Diligencia de verificación forestal ejecutada en San Ignacio con levantamiento de coordenadas.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(41),
    ID_Medida: Int32(16),
    ID_Usuario: Int32(6),
    Fecha_Diligencia: new Date("2026-10-31T10:50:00Z"),
    Observaciones: "Entrevista de seguimiento defensorial realizada en Independencia; pendiente informe técnico.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(42),
    ID_Medida: Int32(17),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-01T11:15:00Z"),
    Observaciones: "Notificación de trámite remitida a subprefectura de Curahuasi; ejecución material pendiente.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(43),
    ID_Medida: Int32(18),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-02T09:05:00Z"),
    Observaciones: "Primera ronda preventiva ejecutada en anexos de Chivay conforme al cronograma.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(44),
    ID_Medida: Int32(19),
    ID_Usuario: Int32(13),
    Fecha_Diligencia: new Date("2026-11-03T15:40:00Z"),
    Observaciones: "Segunda sesión de acompañamiento ejecutada en mesa técnica de diálogo en Huamanga.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(45),
    ID_Medida: Int32(20),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-04T08:25:00Z"),
    Observaciones: "Patrullaje motorizado ejecutado en perímetro de humedales de Ventanilla.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(46),
    ID_Medida: Int32(21),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-05T10:10:00Z"),
    Observaciones: "Verificación de seguridad ejecutada en comunidad Viñas (Tayacaja) junto a directiva comunal.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(47),
    ID_Medida: Int32(22),
    ID_Usuario: Int32(7),
    Fecha_Diligencia: new Date("2026-11-06T14:30:00Z"),
    Observaciones: "Patrullaje marítimo-costero reprogramado por oleaje anómalo en reserva San Fernando.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(48),
    ID_Medida: Int32(23),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-07T09:20:00Z"),
    Observaciones: "Alerta emitida para apertura de nueva solicitud tras vencimiento de garantía en Incahuasi.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(49),
    ID_Medida: Int32(24),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-08T11:45:00Z"),
    Observaciones: "Evaluación documental concluida; pendiente resolución formal de garantía en Torata.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(50),
    ID_Medida: Int32(25),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-09T10:00:00Z"),
    Observaciones: "Reunión de coordinación ejecutada en Ilabaya para tramitar renovación de medida vencida.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(51),
    ID_Medida: Int32(26),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-03T08:40:00Z"),
    Observaciones: "Instalación de patrullaje policial permanente ejecutada en Santa Rosa de Aguaytía.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(52),
    ID_Medida: Int32(27),
    ID_Usuario: Int32(17),
    Fecha_Diligencia: new Date("2026-11-04T09:15:00Z"),
    Observaciones: "Operativo de control fluvial ejecutado por DICAPI en el sector Alto Tamaya.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(53),
    ID_Medida: Int32(28),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-05T11:30:00Z"),
    Observaciones: "Coordinación de ruta de vigilancia en Kotsimba; pendiente ingreso por crecida de río.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(54),
    ID_Medida: Int32(29),
    ID_Usuario: Int32(17),
    Fecha_Diligencia: new Date("2026-11-06T21:00:00Z"),
    Observaciones: "Patrullaje fluvial nocturno ejecutado en el tramo Santa María de Nanay sin novedades.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(55),
    ID_Medida: Int32(30),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-07T10:45:00Z"),
    Observaciones: "Entrega y prueba de botón de emergencia ejecutadas en sede central MINJUSDH.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(56),
    ID_Medida: Int32(31),
    ID_Usuario: Int32(3),
    Fecha_Diligencia: new Date("2026-11-08T15:10:00Z"),
    Observaciones: "Reunión de coordinación entre PNP y ronda campesina en Piura; patrullaje programado.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(57),
    ID_Medida: Int32(32),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-09T07:55:00Z"),
    Observaciones: "Despliegue policial ejecutado en puesto de vigilancia fronteriza de Imaza.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(58),
    ID_Medida: Int32(33),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-10T08:30:00Z"),
    Observaciones: "Traslado preventivo y alojamiento temporal ejecutados para defensor de Río Tambo.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(59),
    ID_Medida: Int32(34),
    ID_Usuario: Int32(24),
    Fecha_Diligencia: new Date("2026-11-11T13:40:00Z"),
    Observaciones: "Planificación de escolta policial en Puerto Bermúdez; pendiente confirmación de horario.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(60),
    ID_Medida: Int32(35),
    ID_Usuario: Int32(7),
    Fecha_Diligencia: new Date("2026-11-12T09:20:00Z"),
    Observaciones: "Patrullaje conjunto SERNANP-PNP ejecutado en sector limítrofe de Camisea.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(61),
    ID_Medida: Int32(36),
    ID_Usuario: Int32(14),
    Fecha_Diligencia: new Date("2026-11-13T16:05:00Z"),
    Observaciones: "Acogida temporal y evaluación integral ejecutadas en hogar refugio CEM.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(62),
    ID_Medida: Int32(37),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-14T10:15:00Z"),
    Observaciones: "Validación de contactos de emergencia realizada; pendiente notificación formal.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(63),
    ID_Medida: Int32(38),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-15T11:50:00Z"),
    Observaciones: "Solicitud ingresada a evaluación de urgencia del Mecanismo Intersectorial.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(64),
    ID_Medida: Int32(39),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-16T08:10:00Z"),
    Observaciones: "Puesto de resguardo fijo instalado y ejecutado en anexo comunal de Pataz.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(65),
    ID_Medida: Int32(40),
    ID_Usuario: Int32(8),
    Fecha_Diligencia: new Date("2026-11-17T14:25:00Z"),
    Observaciones: "Programación de inspección forestal en San Ignacio; diligencia aún no ejecutada.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(66),
    ID_Medida: Int32(1),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-01T09:30:00Z"),
    Observaciones: "Tercera ronda policial ejecutada en Padre Abad con reporte de normalidad comunitaria.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(67),
    ID_Medida: Int32(2),
    ID_Usuario: Int32(19),
    Fecha_Diligencia: new Date("2026-11-02T10:40:00Z"),
    Observaciones: "Patrullaje fluvial de seguimiento ejecutado en cuenca Tamaya junto a monitores locales.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(68),
    ID_Medida: Int32(3),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-03T12:15:00Z"),
    Observaciones: "Control telefónico y visita policial ejecutados para verificar garantía en Tambopata.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(69),
    ID_Medida: Int32(4),
    ID_Usuario: Int32(17),
    Fecha_Diligencia: new Date("2026-11-04T08:20:00Z"),
    Observaciones: "Inspección fluvial ejecutada por patrullera DICAPI en sector medio del río Nanay.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(70),
    ID_Medida: Int32(5),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-05T16:30:00Z"),
    Observaciones: "Resguardo policial ejecutado durante retorno del líder indígena hacia su comunidad.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(71),
    ID_Medida: Int32(6),
    ID_Usuario: Int32(3),
    Fecha_Diligencia: new Date("2026-11-06T09:50:00Z"),
    Observaciones: "Patrullaje preventivo ejecutado en sector de bosque seco con apoyo de ronda local.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(72),
    ID_Medida: Int32(7),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-07T11:10:00Z"),
    Observaciones: "Verificación de perímetro comunal ejecutada en Imaza sin presencia de terceros.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(73),
    ID_Medida: Int32(8),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-08T14:00:00Z"),
    Observaciones: "Evaluación de retorno seguro realizada en coordinación con líderes de Río Tambo.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(74),
    ID_Medida: Int32(9),
    ID_Usuario: Int32(24),
    Fecha_Diligencia: new Date("2026-11-09T10:35:00Z"),
    Observaciones: "Visita de constatación ejecutada en Unión Siria (Pichis) confirmando resguardo activo.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(75),
    ID_Medida: Int32(10),
    ID_Usuario: Int32(7),
    Fecha_Diligencia: new Date("2026-11-10T08:45:00Z"),
    Observaciones: "Recorrido de control ejecutado por guardaparques en quebradas de acceso a Camisea.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(76),
    ID_Medida: Int32(11),
    ID_Usuario: Int32(18),
    Fecha_Diligencia: new Date("2026-11-11T15:20:00Z"),
    Observaciones: "Mesa de trabajo ejecutada con autoridades agrarias para protección territorial Kakataibo.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(77),
    ID_Medida: Int32(12),
    ID_Usuario: Int32(14),
    Fecha_Diligencia: new Date("2026-11-12T11:00:00Z"),
    Observaciones: "Atención legal y acompañamiento ejecutados en favor de defensora acogida en Uchiza.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(78),
    ID_Medida: Int32(13),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-13T09:40:00Z"),
    Observaciones: "Reiteración de oficio enviada a comisaría de Macusani; patrullaje aún pendiente.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(79),
    ID_Medida: Int32(14),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-14T07:30:00Z"),
    Observaciones: "Patrullaje perimetral nocturno ejecutado en Llacuabamba sin incidentes reportados.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(80),
    ID_Medida: Int32(15),
    ID_Usuario: Int32(8),
    Fecha_Diligencia: new Date("2026-11-15T13:15:00Z"),
    Observaciones: "Segunda inspección forestal ejecutada en San Ignacio para verificar cese de tala.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(81),
    ID_Medida: Int32(16),
    ID_Usuario: Int32(6),
    Fecha_Diligencia: new Date("2026-11-16T10:25:00Z"),
    Observaciones: "Supervisión defensorial ejecutada ante gobierno local de Independencia.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(82),
    ID_Medida: Int32(17),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-17T12:40:00Z"),
    Observaciones: "Audiencia de garantías personales realizada en subprefectura de Curahuasi.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(83),
    ID_Medida: Int32(18),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-18T09:15:00Z"),
    Observaciones: "Segunda ronda preventiva ejecutada en valle del Colca con acta firmada por comuneros.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(84),
    ID_Medida: Int32(19),
    ID_Usuario: Int32(13),
    Fecha_Diligencia: new Date("2026-11-19T16:00:00Z"),
    Observaciones: "Acompañamiento preventivo ejecutado durante reunión comunal en Quinua (Huamanga).",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(85),
    ID_Medida: Int32(20),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-20T08:50:00Z"),
    Observaciones: "Patrullaje conjunto PNP y serenazgo ejecutado en zona de humedales de Ventanilla.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(86),
    ID_Medida: Int32(21),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-21T10:30:00Z"),
    Observaciones: "Ronda de verificación ejecutada en cabeceras de agua de Tayacaja sin novedades.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(87),
    ID_Medida: Int32(22),
    ID_Usuario: Int32(7),
    Fecha_Diligencia: new Date("2026-11-21T14:45:00Z"),
    Observaciones: "Patrullaje marítimo conjunto ejecutado en zona de amortiguamiento de San Fernando.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(88),
    ID_Medida: Int32(23),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-22T09:10:00Z"),
    Observaciones: "Expediente de renovación en trámite; sin ejecución operativa hasta nueva resolución.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(89),
    ID_Medida: Int32(24),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-22T11:20:00Z"),
    Observaciones: "Verificación preliminar en Torata pendiente de asignación de personal policial.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(90),
    ID_Medida: Int32(25),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-23T10:05:00Z"),
    Observaciones: "Informe de cierre emitido; a la espera de nueva evaluación de riesgo en Ilabaya.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(91),
    ID_Medida: Int32(26),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-10T08:35:00Z"),
    Observaciones: "Patrullaje de relevo ejecutado en Santa Rosa de Aguaytía con registro fotográfico.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(92),
    ID_Medida: Int32(27),
    ID_Usuario: Int32(17),
    Fecha_Diligencia: new Date("2026-11-11T09:50:00Z"),
    Observaciones: "Escolta fluvial ejecutada durante traslado de víveres y equipos en Alto Tamaya.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(93),
    ID_Medida: Int32(28),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-12T11:15:00Z"),
    Observaciones: "Primera ronda policial ejecutada en comunidad nativa Kotsimba tras mejora climática.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(94),
    ID_Medida: Int32(29),
    ID_Usuario: Int32(17),
    Fecha_Diligencia: new Date("2026-11-13T20:30:00Z"),
    Observaciones: "Vigilancia fluvial nocturna ejecutada en desembocadura de quebrada en Alto Nanay.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(95),
    ID_Medida: Int32(30),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-14T14:10:00Z"),
    Observaciones: "Prueba de conectividad y monitoreo de geolocalización ejecutados con el defensor.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(96),
    ID_Medida: Int32(31),
    ID_Usuario: Int32(3),
    Fecha_Diligencia: new Date("2026-11-15T10:20:00Z"),
    Observaciones: "Patrullaje preventivo ejecutado en sector rural de Piura junto a ronda campesina.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(97),
    ID_Medida: Int32(32),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-16T08:05:00Z"),
    Observaciones: "Control de identidad y patrullaje ejecutados en accesos terrestres a Chipe Kusu.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(98),
    ID_Medida: Int32(33),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-17T12:30:00Z"),
    Observaciones: "Seguimiento presencial ejecutado en sede de acogida temporal para defensor de Poyeni.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(99),
    ID_Medida: Int32(34),
    ID_Usuario: Int32(24),
    Fecha_Diligencia: new Date("2026-11-18T09:45:00Z"),
    Observaciones: "Resguardo policial ejecutado durante diligencia fiscal en Puerto Bermúdez.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(100),
    ID_Medida: Int32(35),
    ID_Usuario: Int32(7),
    Fecha_Diligencia: new Date("2026-11-19T13:55:00Z"),
    Observaciones: "Patrullaje fluvial y terrestre ejecutado en zona de amortiguamiento de Camisea.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(101),
    ID_Medida: Int32(36),
    ID_Usuario: Int32(14),
    Fecha_Diligencia: new Date("2026-11-20T15:30:00Z"),
    Observaciones: "Sesión de contención psicológica y verificación de seguridad ejecutadas en CEM.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(102),
    ID_Medida: Int32(37),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-21T10:40:00Z"),
    Observaciones: "Coordinación telefónica con comisaría sectorial; visita domiciliaria programada.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(103),
    ID_Medida: Int32(38),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-21T16:15:00Z"),
    Observaciones: "Calificación de riesgo en proceso por analista territorial; medida aún no ejecutada.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(104),
    ID_Medida: Int32(39),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-22T08:25:00Z"),
    Observaciones: "Ronda de vigilancia ejecutada en perímetro minero cercano a Llacuabamba.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(105),
    ID_Medida: Int32(40),
    ID_Usuario: Int32(8),
    Fecha_Diligencia: new Date("2026-11-23T11:00:00Z"),
    Observaciones: "Inspección técnica forestal pendiente de autorización de ingreso en San Ignacio.",
    Ejecutado: "No",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(106),
    ID_Medida: Int32(1),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-18T09:00:00Z"),
    Observaciones: "Cuarta ronda policial ejecutada en Padre Abad; defensor reporta reducción de hostigamiento.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(107),
    ID_Medida: Int32(2),
    ID_Usuario: Int32(19),
    Fecha_Diligencia: new Date("2026-11-19T10:15:00Z"),
    Observaciones: "Monitoreo fluvial ejecutado en Alto Tamaya - Saweto en coordinación con DIRMEAMB.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(108),
    ID_Medida: Int32(3),
    ID_Usuario: Int32(2),
    Fecha_Diligencia: new Date("2026-11-20T11:30:00Z"),
    Observaciones: "Supervisión de cumplimiento de garantía personal ejecutada en Tambopata.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(109),
    ID_Medida: Int32(4),
    ID_Usuario: Int32(17),
    Fecha_Diligencia: new Date("2026-11-21T08:45:00Z"),
    Observaciones: "Patrullaje fluvial de rutina ejecutado en Alto Nanay sin novedades de dragas ilegales.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  },
  {
    ID_Bitacora: Int32(110),
    ID_Medida: Int32(5),
    ID_Usuario: Int32(4),
    Fecha_Diligencia: new Date("2026-11-22T14:50:00Z"),
    Observaciones: "Acompañamiento policial ejecutado en desplazamiento institucional en Lima.",
    Ejecutado: "Si",
    Metadatos: { origen: "migracion_relacional", modulo: "seguimiento_medidas" }
  }
]);

db.SincronizacionOffline.insertMany([
  {
    ID_Sincronizacion: Int32(1),
    Payload_JSON: {"app": "SIPRODA", "latitud": -9.0386, "longitud": -75.5072, "bateria_solar": 42, "modo": "offline"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-05T18:10:00Z"),
    ID_Defensor: Int32(1),
    ID_Usuario: Int32(15)
  },
  {
    ID_Sincronizacion: Int32(2),
    Payload_JSON: {"app": "SIPRODA", "latitud": -8.3791, "longitud": -74.5538, "bateria_solar": 35, "evidencias": 2},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-06T14:20:00Z"),
    ID_Defensor: Int32(2),
    ID_Usuario: Int32(15)
  },
  {
    ID_Sincronizacion: Int32(3),
    Payload_JSON: {"app": "SIPRODA", "latitud": -12.9234, "longitud": -70.1145, "bateria_solar": 60, "tipo": "alerta"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-07T19:00:00Z"),
    ID_Defensor: Int32(3),
    ID_Usuario: Int32(16)
  },
  {
    ID_Sincronizacion: Int32(4),
    Payload_JSON: {"app": "SIPRODA", "latitud": -3.7491, "longitud": -73.2538, "bateria_solar": 28, "tipo": "fluvial"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-08T16:30:00Z"),
    ID_Defensor: Int32(4),
    ID_Usuario: Int32(17)
  },
  {
    ID_Sincronizacion: Int32(5),
    Payload_JSON: {"app": "SIPRODA", "latitud": -12.0758, "longitud": -77.0488, "bateria_solar": 95, "tipo": "sync"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-09T10:15:00Z"),
    ID_Defensor: Int32(5),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(6),
    Payload_JSON: {"app": "SIPRODA", "latitud": -5.1945, "longitud": -80.6328, "bateria_solar": 50, "modo": "offline"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-10T11:40:00Z"),
    ID_Defensor: Int32(6),
    ID_Usuario: Int32(3)
  },
  {
    ID_Sincronizacion: Int32(7),
    Payload_JSON: {"app": "SIPRODA", "latitud": -5.1619, "longitud": -78.2931, "bateria_solar": 22, "evidencias": 3},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-11T15:25:00Z"),
    ID_Defensor: Int32(7),
    ID_Usuario: Int32(18)
  },
  {
    ID_Sincronizacion: Int32(8),
    Payload_JSON: {"app": "SIPRODA", "latitud": -11.1583, "longitud": -74.2447, "bateria_solar": 40, "alerta": "urgente"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-12T17:50:00Z"),
    ID_Defensor: Int32(8),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(9),
    Payload_JSON: {"app": "SIPRODA", "latitud": -10.2994, "longitud": -74.9372, "bateria_solar": 31, "modo": "offline"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-13T13:10:00Z"),
    ID_Defensor: Int32(9),
    ID_Usuario: Int32(24)
  },
  {
    ID_Sincronizacion: Int32(10),
    Payload_JSON: {"app": "SIPRODA", "latitud": -11.7894, "longitud": -72.9319, "bateria_solar": 19, "error": "timeout"},
    Estado_Sincronizacion: "Error",
    Fecha_Intento: new Date("2026-10-14T18:45:00Z"),
    ID_Defensor: Int32(10),
    ID_Usuario: Int32(7)
  },
  {
    ID_Sincronizacion: Int32(11),
    Payload_JSON: {"app": "SIPRODA", "latitud": -9.2953, "longitud": -75.9975, "bateria_solar": 48, "modo": "offline"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-15T12:00:00Z"),
    ID_Defensor: Int32(11),
    ID_Usuario: Int32(15)
  },
  {
    ID_Sincronizacion: Int32(12),
    Payload_JSON: {"app": "SIPRODA", "latitud": -8.4589, "longitud": -76.5175, "bateria_solar": 55, "evidencias": 1},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-16T16:20:00Z"),
    ID_Defensor: Int32(12),
    ID_Usuario: Int32(14)
  },
  {
    ID_Sincronizacion: Int32(13),
    Payload_JSON: {"app": "SIPRODA", "latitud": -14.0658, "longitud": -70.4314, "bateria_solar": 70, "modo": "offline"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-17T09:30:00Z"),
    ID_Defensor: Int32(13),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(14),
    Payload_JSON: {"app": "SIPRODA", "latitud": -8.0789, "longitud": -77.3164, "bateria_solar": 62, "evidencias": 4},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-18T14:55:00Z"),
    ID_Defensor: Int32(14),
    ID_Usuario: Int32(4)
  },
  {
    ID_Sincronizacion: Int32(15),
    Payload_JSON: {"app": "SIPRODA", "latitud": -5.1458, "longitud": -79.0064, "bateria_solar": 44, "modo": "offline"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-19T11:20:00Z"),
    ID_Defensor: Int32(15),
    ID_Usuario: Int32(8)
  },
  {
    ID_Sincronizacion: Int32(16),
    Payload_JSON: {"app": "SIPRODA", "latitud": -9.5278, "longitud": -77.5278, "bateria_solar": 80, "tipo": "sync"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-20T10:10:00Z"),
    ID_Defensor: Int32(16),
    ID_Usuario: Int32(6)
  },
  {
    ID_Sincronizacion: Int32(17),
    Payload_JSON: {"app": "SIPRODA", "latitud": -13.5414, "longitud": -72.7014, "bateria_solar": 66, "modo": "offline"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-21T15:40:00Z"),
    ID_Defensor: Int32(17),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(18),
    Payload_JSON: {"app": "SIPRODA", "latitud": -15.6394, "longitud": -71.6011, "bateria_solar": 75, "evidencias": 2},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-22T13:05:00Z"),
    ID_Defensor: Int32(18),
    ID_Usuario: Int32(4)
  },
  {
    ID_Sincronizacion: Int32(19),
    Payload_JSON: {"app": "SIPRODA", "latitud": -13.1631, "longitud": -74.2236, "bateria_solar": 82, "modo": "offline"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-23T17:15:00Z"),
    ID_Defensor: Int32(19),
    ID_Usuario: Int32(13)
  },
  {
    ID_Sincronizacion: Int32(20),
    Payload_JSON: {"app": "SIPRODA", "latitud": -11.8744, "longitud": -77.1264, "bateria_solar": 91, "tipo": "sync"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-24T09:50:00Z"),
    ID_Defensor: Int32(20),
    ID_Usuario: Int32(4)
  },
  {
    ID_Sincronizacion: Int32(21),
    Payload_JSON: {"app": "SIPRODA", "latitud": -12.3986, "longitud": -74.8706, "bateria_solar": 58, "modo": "offline"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-25T14:30:00Z"),
    ID_Defensor: Int32(21),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(22),
    Payload_JSON: {"app": "SIPRODA", "latitud": -15.3344, "longitud": -75.1586, "bateria_solar": 64, "evidencias": 1},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-10-26T16:40:00Z"),
    ID_Defensor: Int32(22),
    ID_Usuario: Int32(7)
  },
  {
    ID_Sincronizacion: Int32(23),
    Payload_JSON: {"app": "SIPRODA", "latitud": -6.2366, "longitud": -79.3195, "bateria_solar": 37, "modo": "offline"},
    Estado_Sincronizacion: "Pendiente",
    Fecha_Intento: new Date("2026-11-01T10:00:00Z"),
    ID_Defensor: Int32(23),
    ID_Usuario: Int32(11)
  },
  {
    ID_Sincronizacion: Int32(24),
    Payload_JSON: {"app": "SIPRODA", "latitud": -17.0777, "longitud": -70.8446, "bateria_solar": 77, "modo": "offline"},
    Estado_Sincronizacion: "Pendiente",
    Fecha_Intento: new Date("2026-11-02T11:30:00Z"),
    ID_Defensor: Int32(24),
    ID_Usuario: Int32(22)
  },
  {
    ID_Sincronizacion: Int32(25),
    Payload_JSON: {"app": "SIPRODA", "latitud": -17.4225, "longitud": -70.5145, "bateria_solar": 15, "error": "sin_cobertura"},
    Estado_Sincronizacion: "Error",
    Fecha_Intento: new Date("2026-11-03T18:20:00Z"),
    ID_Defensor: Int32(25),
    ID_Usuario: Int32(22)
  },
  {
    ID_Sincronizacion: Int32(26),
    Payload_JSON: {"app": "SIPRODA", "latitud": -9.0386, "longitud": -75.5072, "bateria_solar": 49, "paquete": "B26"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-01T08:15:00Z"),
    ID_Defensor: Int32(26),
    ID_Usuario: Int32(15)
  },
  {
    ID_Sincronizacion: Int32(27),
    Payload_JSON: {"app": "SIPRODA", "latitud": -8.3791, "longitud": -74.5538, "bateria_solar": 41, "paquete": "B27"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-01T14:25:00Z"),
    ID_Defensor: Int32(27),
    ID_Usuario: Int32(15)
  },
  {
    ID_Sincronizacion: Int32(28),
    Payload_JSON: {"app": "SIPRODA", "latitud": -12.9234, "longitud": -70.1145, "bateria_solar": 63, "paquete": "B28"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-02T09:10:00Z"),
    ID_Defensor: Int32(28),
    ID_Usuario: Int32(16)
  },
  {
    ID_Sincronizacion: Int32(29),
    Payload_JSON: {"app": "SIPRODA", "latitud": -3.7491, "longitud": -73.2538, "bateria_solar": 34, "paquete": "B29"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-02T17:40:00Z"),
    ID_Defensor: Int32(29),
    ID_Usuario: Int32(17)
  },
  {
    ID_Sincronizacion: Int32(30),
    Payload_JSON: {"app": "SIPRODA", "latitud": -12.0758, "longitud": -77.0488, "bateria_solar": 98, "paquete": "B30"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-03T10:30:00Z"),
    ID_Defensor: Int32(30),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(31),
    Payload_JSON: {"app": "SIPRODA", "latitud": -5.1945, "longitud": -80.6328, "bateria_solar": 54, "paquete": "B31"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-03T15:15:00Z"),
    ID_Defensor: Int32(31),
    ID_Usuario: Int32(3)
  },
  {
    ID_Sincronizacion: Int32(32),
    Payload_JSON: {"app": "SIPRODA", "latitud": -5.1619, "longitud": -78.2931, "bateria_solar": 29, "paquete": "B32"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-04T08:50:00Z"),
    ID_Defensor: Int32(32),
    ID_Usuario: Int32(18)
  },
  {
    ID_Sincronizacion: Int32(33),
    Payload_JSON: {"app": "SIPRODA", "latitud": -11.1583, "longitud": -74.2447, "bateria_solar": 47, "paquete": "B33"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-04T16:10:00Z"),
    ID_Defensor: Int32(33),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(34),
    Payload_JSON: {"app": "SIPRODA", "latitud": -10.2994, "longitud": -74.9372, "bateria_solar": 38, "paquete": "B34"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-05T11:20:00Z"),
    ID_Defensor: Int32(34),
    ID_Usuario: Int32(24)
  },
  {
    ID_Sincronizacion: Int32(35),
    Payload_JSON: {"app": "SIPRODA", "latitud": -11.7894, "longitud": -72.9319, "bateria_solar": 17, "error": "timeout_sat"},
    Estado_Sincronizacion: "Error",
    Fecha_Intento: new Date("2026-11-05T18:35:00Z"),
    ID_Defensor: Int32(35),
    ID_Usuario: Int32(7)
  },
  {
    ID_Sincronizacion: Int32(36),
    Payload_JSON: {"app": "SIPRODA", "latitud": -9.2953, "longitud": -75.9975, "bateria_solar": 52, "paquete": "B36"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-06T09:45:00Z"),
    ID_Defensor: Int32(36),
    ID_Usuario: Int32(15)
  },
  {
    ID_Sincronizacion: Int32(37),
    Payload_JSON: {"app": "SIPRODA", "latitud": -8.4589, "longitud": -76.5175, "bateria_solar": 61, "paquete": "B37"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-06T14:55:00Z"),
    ID_Defensor: Int32(37),
    ID_Usuario: Int32(14)
  },
  {
    ID_Sincronizacion: Int32(38),
    Payload_JSON: {"app": "SIPRODA", "latitud": -14.0658, "longitud": -70.4314, "bateria_solar": 73, "paquete": "B38"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-07T08:40:00Z"),
    ID_Defensor: Int32(38),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(39),
    Payload_JSON: {"app": "SIPRODA", "latitud": -8.0789, "longitud": -77.3164, "bateria_solar": 67, "paquete": "B39"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-07T16:05:00Z"),
    ID_Defensor: Int32(39),
    ID_Usuario: Int32(4)
  },
  {
    ID_Sincronizacion: Int32(40),
    Payload_JSON: {"app": "SIPRODA", "latitud": -5.1458, "longitud": -79.0064, "bateria_solar": 46, "paquete": "B40"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-08T10:15:00Z"),
    ID_Defensor: Int32(40),
    ID_Usuario: Int32(8)
  },
  {
    ID_Sincronizacion: Int32(41),
    Payload_JSON: {"app": "SIPRODA", "latitud": -9.5278, "longitud": -77.5278, "bateria_solar": 84, "paquete": "B41"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-08T15:30:00Z"),
    ID_Defensor: Int32(41),
    ID_Usuario: Int32(6)
  },
  {
    ID_Sincronizacion: Int32(42),
    Payload_JSON: {"app": "SIPRODA", "latitud": -13.5414, "longitud": -72.7014, "bateria_solar": 69, "paquete": "B42"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-09T09:25:00Z"),
    ID_Defensor: Int32(42),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(43),
    Payload_JSON: {"app": "SIPRODA", "latitud": -15.6394, "longitud": -71.6011, "bateria_solar": 78, "paquete": "B43"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-09T14:50:00Z"),
    ID_Defensor: Int32(43),
    ID_Usuario: Int32(4)
  },
  {
    ID_Sincronizacion: Int32(44),
    Payload_JSON: {"app": "SIPRODA", "latitud": -13.1631, "longitud": -74.2236, "bateria_solar": 86, "paquete": "B44"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-10T11:10:00Z"),
    ID_Defensor: Int32(44),
    ID_Usuario: Int32(13)
  },
  {
    ID_Sincronizacion: Int32(45),
    Payload_JSON: {"app": "SIPRODA", "latitud": -11.8744, "longitud": -77.1264, "bateria_solar": 93, "paquete": "B45"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-10T16:40:00Z"),
    ID_Defensor: Int32(45),
    ID_Usuario: Int32(4)
  },
  {
    ID_Sincronizacion: Int32(46),
    Payload_JSON: {"app": "SIPRODA", "latitud": -12.3986, "longitud": -74.8706, "bateria_solar": 62, "paquete": "B46"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-11T08:55:00Z"),
    ID_Defensor: Int32(46),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(47),
    Payload_JSON: {"app": "SIPRODA", "latitud": -15.3344, "longitud": -75.1586, "bateria_solar": 67, "paquete": "B47"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-11T15:20:00Z"),
    ID_Defensor: Int32(47),
    ID_Usuario: Int32(7)
  },
  {
    ID_Sincronizacion: Int32(48),
    Payload_JSON: {"app": "SIPRODA", "latitud": -6.2366, "longitud": -79.3195, "bateria_solar": 44, "paquete": "B48"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-12T10:05:00Z"),
    ID_Defensor: Int32(48),
    ID_Usuario: Int32(11)
  },
  {
    ID_Sincronizacion: Int32(49),
    Payload_JSON: {"app": "SIPRODA", "latitud": -17.0777, "longitud": -70.8446, "bateria_solar": 80, "paquete": "B49"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-12T17:10:00Z"),
    ID_Defensor: Int32(49),
    ID_Usuario: Int32(22)
  },
  {
    ID_Sincronizacion: Int32(50),
    Payload_JSON: {"app": "SIPRODA", "latitud": -17.4225, "longitud": -70.5145, "bateria_solar": 51, "paquete": "B50"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-13T09:35:00Z"),
    ID_Defensor: Int32(50),
    ID_Usuario: Int32(22)
  },
  {
    ID_Sincronizacion: Int32(51),
    Payload_JSON: {"app": "SIPRODA", "latitud": -9.0386, "longitud": -75.5072, "bateria_solar": 55, "paquete": "B51"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-13T14:45:00Z"),
    ID_Defensor: Int32(51),
    ID_Usuario: Int32(15)
  },
  {
    ID_Sincronizacion: Int32(52),
    Payload_JSON: {"app": "SIPRODA", "latitud": -8.3791, "longitud": -74.5538, "bateria_solar": 43, "paquete": "B52"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-14T08:20:00Z"),
    ID_Defensor: Int32(52),
    ID_Usuario: Int32(15)
  },
  {
    ID_Sincronizacion: Int32(53),
    Payload_JSON: {"app": "SIPRODA", "latitud": -12.9234, "longitud": -70.1145, "bateria_solar": 68, "paquete": "B53"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-14T16:30:00Z"),
    ID_Defensor: Int32(53),
    ID_Usuario: Int32(16)
  },
  {
    ID_Sincronizacion: Int32(54),
    Payload_JSON: {"app": "SIPRODA", "latitud": -3.7491, "longitud": -73.2538, "bateria_solar": 16, "error": "baja_bateria"},
    Estado_Sincronizacion: "Error",
    Fecha_Intento: new Date("2026-11-15T11:40:00Z"),
    ID_Defensor: Int32(54),
    ID_Usuario: Int32(17)
  },
  {
    ID_Sincronizacion: Int32(55),
    Payload_JSON: {"app": "SIPRODA", "latitud": -12.0758, "longitud": -77.0488, "bateria_solar": 99, "paquete": "B55"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-15T15:50:00Z"),
    ID_Defensor: Int32(55),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(56),
    Payload_JSON: {"app": "SIPRODA", "latitud": -5.1945, "longitud": -80.6328, "bateria_solar": 59, "paquete": "B56"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-16T09:15:00Z"),
    ID_Defensor: Int32(56),
    ID_Usuario: Int32(3)
  },
  {
    ID_Sincronizacion: Int32(57),
    Payload_JSON: {"app": "SIPRODA", "latitud": -5.1619, "longitud": -78.2931, "bateria_solar": 33, "paquete": "B57"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-16T14:25:00Z"),
    ID_Defensor: Int32(57),
    ID_Usuario: Int32(18)
  },
  {
    ID_Sincronizacion: Int32(58),
    Payload_JSON: {"app": "SIPRODA", "latitud": -11.1583, "longitud": -74.2447, "bateria_solar": 51, "paquete": "B58"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-17T08:45:00Z"),
    ID_Defensor: Int32(58),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(59),
    Payload_JSON: {"app": "SIPRODA", "latitud": -10.2994, "longitud": -74.9372, "bateria_solar": 42, "paquete": "B59"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-17T16:15:00Z"),
    ID_Defensor: Int32(59),
    ID_Usuario: Int32(24)
  },
  {
    ID_Sincronizacion: Int32(60),
    Payload_JSON: {"app": "SIPRODA", "latitud": -11.7894, "longitud": -72.9319, "bateria_solar": 36, "paquete": "B60"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-18T10:30:00Z"),
    ID_Defensor: Int32(60),
    ID_Usuario: Int32(7)
  },
  {
    ID_Sincronizacion: Int32(61),
    Payload_JSON: {"app": "SIPRODA", "latitud": -9.2953, "longitud": -75.9975, "bateria_solar": 58, "paquete": "B61"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-18T15:40:00Z"),
    ID_Defensor: Int32(61),
    ID_Usuario: Int32(15)
  },
  {
    ID_Sincronizacion: Int32(62),
    Payload_JSON: {"app": "SIPRODA", "latitud": -8.4589, "longitud": -76.5175, "bateria_solar": 64, "paquete": "B62"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-19T09:05:00Z"),
    ID_Defensor: Int32(62),
    ID_Usuario: Int32(14)
  },
  {
    ID_Sincronizacion: Int32(63),
    Payload_JSON: {"app": "SIPRODA", "latitud": -14.0658, "longitud": -70.4314, "bateria_solar": 76, "paquete": "B63"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-19T14:55:00Z"),
    ID_Defensor: Int32(63),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(64),
    Payload_JSON: {"app": "SIPRODA", "latitud": -8.0789, "longitud": -77.3164, "bateria_solar": 71, "paquete": "B64"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-20T08:30:00Z"),
    ID_Defensor: Int32(64),
    ID_Usuario: Int32(4)
  },
  {
    ID_Sincronizacion: Int32(65),
    Payload_JSON: {"app": "SIPRODA", "latitud": -5.1458, "longitud": -79.0064, "bateria_solar": 50, "paquete": "B65"},
    Estado_Sincronizacion: "Procesado",
    Fecha_Intento: new Date("2026-11-20T16:20:00Z"),
    ID_Defensor: Int32(65),
    ID_Usuario: Int32(8)
  },
  {
    ID_Sincronizacion: Int32(66),
    Payload_JSON: {"app": "SIPRODA", "latitud": -9.5278, "longitud": -77.5278, "bateria_solar": 88, "paquete": "B66"},
    Estado_Sincronizacion: "Pendiente",
    Fecha_Intento: new Date("2026-11-21T09:50:00Z"),
    ID_Defensor: Int32(66),
    ID_Usuario: Int32(6)
  },
  {
    ID_Sincronizacion: Int32(67),
    Payload_JSON: {"app": "SIPRODA", "latitud": -13.5414, "longitud": -72.7014, "bateria_solar": 72, "paquete": "B67"},
    Estado_Sincronizacion: "Pendiente",
    Fecha_Intento: new Date("2026-11-21T14:15:00Z"),
    ID_Defensor: Int32(67),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(68),
    Payload_JSON: {"app": "SIPRODA", "latitud": -15.6394, "longitud": -71.6011, "bateria_solar": 18, "error": "sin_red"},
    Estado_Sincronizacion: "Error",
    Fecha_Intento: new Date("2026-11-21T18:05:00Z"),
    ID_Defensor: Int32(68),
    ID_Usuario: Int32(4)
  },
  {
    ID_Sincronizacion: Int32(69),
    Payload_JSON: {"app": "SIPRODA", "latitud": -13.1631, "longitud": -74.2236, "bateria_solar": 89, "paquete": "B69"},
    Estado_Sincronizacion: "Pendiente",
    Fecha_Intento: new Date("2026-11-22T08:45:00Z"),
    ID_Defensor: Int32(69),
    ID_Usuario: Int32(13)
  },
  {
    ID_Sincronizacion: Int32(70),
    Payload_JSON: {"app": "SIPRODA", "latitud": -11.8744, "longitud": -77.1264, "bateria_solar": 96, "paquete": "B70"},
    Estado_Sincronizacion: "Pendiente",
    Fecha_Intento: new Date("2026-11-22T12:30:00Z"),
    ID_Defensor: Int32(70),
    ID_Usuario: Int32(4)
  },
  {
    ID_Sincronizacion: Int32(71),
    Payload_JSON: {"app": "SIPRODA", "latitud": -12.3986, "longitud": -74.8706, "bateria_solar": 65, "paquete": "B71"},
    Estado_Sincronizacion: "Pendiente",
    Fecha_Intento: new Date("2026-11-22T16:10:00Z"),
    ID_Defensor: Int32(71),
    ID_Usuario: Int32(2)
  },
  {
    ID_Sincronizacion: Int32(72),
    Payload_JSON: {"app": "SIPRODA", "latitud": -15.3344, "longitud": -75.1586, "bateria_solar": 70, "paquete": "B72"},
    Estado_Sincronizacion: "Pendiente",
    Fecha_Intento: new Date("2026-11-22T19:20:00Z"),
    ID_Defensor: Int32(72),
    ID_Usuario: Int32(7)
  },
  {
    ID_Sincronizacion: Int32(73),
    Payload_JSON: {"app": "SIPRODA", "latitud": -6.2366, "longitud": -79.3195, "bateria_solar": 61, "paquete": "B73"},
    Estado_Sincronizacion: "Pendiente",
    Fecha_Intento: new Date("2026-11-23T08:40:00Z"),
    ID_Defensor: Int32(73),
    ID_Usuario: Int32(11)
  },
  {
    ID_Sincronizacion: Int32(74),
    Payload_JSON: {"app": "SIPRODA", "latitud": -17.0777, "longitud": -70.8446, "bateria_solar": 14, "timeout": true},
    Estado_Sincronizacion: "Error",
    Fecha_Intento: new Date("2026-11-23T11:25:00Z"),
    ID_Defensor: Int32(74),
    ID_Usuario: Int32(22)
  },
  {
    ID_Sincronizacion: Int32(75),
    Payload_JSON: {"app": "SIPRODA", "latitud": -17.4225, "longitud": -70.5145, "bateria_solar": 64, "paquete": "B75"},
    Estado_Sincronizacion: "Pendiente",
    Fecha_Intento: new Date("2026-11-23T14:55:00Z"),
    ID_Defensor: Int32(75),
    ID_Usuario: Int32(22)
  }
]);