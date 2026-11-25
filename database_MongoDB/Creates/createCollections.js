use("SiprodaDB")

// 1. Colección: Incidente (Embedded Document Pattern: Ubicacion, Evidencias y Agresores)
db.createCollection("Incidente", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "ID_Incidente",
        "ID_Defensor",
        "Fecha_Hora_Incidente",
        "Descripcion",
        "Canal_Atencion",
        "Ubicacion",
        "Evidencias",
        "Agresores"
      ],
      properties: {
        ID_Incidente: {
          bsonType: "int",
          minimum: 1,
          description: "Identificador único del incidente"
        },
        ID_Defensor: {
          bsonType: "int",
          minimum: 1,
          description: "Identificador del defensor asignado"
        },
        Fecha_Hora_Incidente: {
          bsonType: "date",
          description: "Fecha y hora en que ocurrió el incidente"
        },
        Descripcion: {
          bsonType: "string",
          minLength: 1,
          maxLength: 1000,
          description: "Detalle descriptivo del incidente reportado"
        },
        Canal_Atencion: {
          bsonType: "string",
          minLength: 1,
          maxLength: 150,
          description: "Canal por el cual se recibió o registró el incidente"
        },
        Ubicacion: {
          bsonType: "object",
          required: ["Latitud", "Longitud"],
          properties: {
            Latitud: {
              bsonType: "double",
              minimum: -90,
              maximum: 90,
              description: "Coordenada de latitud geográfica"
            },
            Longitud: {
              bsonType: "double",
              minimum: -180,
              maximum: 180,
              description: "Coordenada de longitud geográfica"
            },
            Comunidad_Referencia: {
              bsonType: "string",
              maxLength: 150,
              description: "Comunidad o sector de referencia"
            }
          }
        },
        Evidencias: {
          bsonType: "array",
          description: "Arreglo de evidencias digitales asociadas al incidente",
          items: {
            bsonType: "object",
            required: ["Tipo_Evidencia", "Fecha_Captura"],
            properties: {
              Tipo_Evidencia: {
                bsonType: "string",
                enum: ["Fotografía", "Audio", "Denuncia", "Coordenada GPS"],
                description: "Tipo de evidencia digital"
              },
              Fecha_Captura: {
                bsonType: "date",
                description: "Fecha y hora en que fue capturada la evidencia"
              }
            }
          }
        },
        Agresores: {
          bsonType: "array",
          description: "Arreglo de grupos o actores agresores identificados en el incidente",
          items: {
            bsonType: "object",
            required: ["Nombre_Grupo_Alias", "Actividad_Ilegal"],
            properties: {
              Nombre_Grupo_Alias: {
                bsonType: "string",
                minLength: 1,
                maxLength: 150,
                description: "Alias o denominación del grupo o actor agresor"
              },
              Actividad_Ilegal: {
                bsonType: "string",
                minLength: 1,
                maxLength: 150,
                description: "Economía o actividad ilícita vinculada"
              }
            }
          }
        }
      }
    }
  }
})

// 2. Colección: Bitacora (Subset Pattern: subconjunto operativo/reciente + Metadatos flexibles)
db.createCollection("Bitacora", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "ID_Bitacora",
        "ID_Medida",
        "ID_Usuario",
        "Fecha_Diligencia",
        "Observaciones",
        "Ejecutado",
        "Metadatos"
      ],
      properties: {
        ID_Bitacora: {
          bsonType: "int",
          minimum: 1,
          description: "Identificador único del registro de bitácora"
        },
        ID_Medida: {
          bsonType: "int",
          minimum: 1,
          description: "Identificador de la medida de protección o seguimiento"
        },
        ID_Usuario: {
          bsonType: "int",
          minimum: 1,
          description: "Referencia al ID_Usuario de la colección Usuario"
        },
        Fecha_Diligencia: {
          bsonType: "date",
          description: "Fecha en que se realizó la diligencia"
        },
        Observaciones: {
          bsonType: "string",
          minLength: 1,
          maxLength: 1000,
          description: "Notas o detalle de la actuación realizada"
        },
        Ejecutado: {
          bsonType: "string",
          enum: ["Si", "No", "SI", "NO"],
          description: "Indicador o estado de ejecución de la diligencia"
        },
        Metadatos: {
          bsonType: "object",
          description: "Documento con información adicional o de contexto de la diligencia"
        }
      }
    }
  }
})

// 3. Colección: SincronizacionOffline (Subset Pattern: cola activa/reciente offline-first)
db.createCollection("SincronizacionOffline", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "ID_Sincronizacion",
        "Payload_JSON",
        "Estado_Sincronizacion",
        "Fecha_Intento",
        "ID_Defensor",
        "ID_Usuario"
      ],
      properties: {
        ID_Sincronizacion: {
          bsonType: "int",
          minimum: 1,
          description: "Identificador único del registro de sincronización"
        },
        Payload_JSON: {
          bsonType: "object",
          description: "Carga útil capturada sin conexión en formato documental"
        },
        Estado_Sincronizacion: {
          bsonType: "string",
          enum: ["Pendiente", "Procesado", "Error", "Sincronizado"],
          description: "Estado del proceso de sincronización"
        },
        Fecha_Intento: {
          bsonType: "date",
          description: "Fecha del intento de sincronización"
        },
        ID_Defensor: {
          bsonType: "int",
          minimum: 1,
          description: "Identificador del defensor que generó el registro offline"
        },
        ID_Usuario: {
          bsonType: "int",
          minimum: 1,
          description: "Referencia al ID_Usuario de la colección Usuario"
        }
      }
    }
  }
})

// 4. Colección: Usuario (Embedded Document Pattern: subdocumento Rol)
db.createCollection("Usuario", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "ID_Usuario",
        "ID_Institucion",
        "Correo",
        "Contrasena",
        "Estado",
        "Rol"
      ],
      properties: {
        ID_Usuario: {
          bsonType: "int",
          minimum: 1,
          description: "Identificador principal del usuario"
        },
        ID_Institucion: {
          bsonType: "int",
          minimum: 1,
          description: "Identificador de la institución asociada"
        },
        Correo: {
          bsonType: "string",
          pattern: "^.+@.+\\..+$",
          description: "Correo electrónico institucional del usuario"
        },
        Contrasena: {
          bsonType: "string",
          minLength: 6,
          maxLength: 255,
          description: "Clave o hash de acceso del usuario"
        },
        Estado: {
          bsonType: "string",
          enum: ["Activo", "Inactivo", "Suspendido", "Bloqueado"],
          description: "Estado actual de la cuenta del usuario"
        },
        Rol: {
          bsonType: "object",
          required: ["ID_Rol", "Nombre_Rol"],
          properties: {
            ID_Rol: {
              bsonType: "int",
              minimum: 1,
              description: "Identificador del rol asignado"
            },
            Nombre_Rol: {
              bsonType: "string",
              minLength: 1,
              maxLength: 100,
              description: "Nombre descriptivo del rol"
            }
          }
        }
      }
    }
  }
})