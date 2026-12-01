// Consulta 1: Consolidado de economías ilí­citas y grupos agresores recurrentes por tipo de actividad ilegal (Davy)
db.Incidente.aggregate([
    {
        $unwind: "$Agresores"
    },
    {
        $group:
        {
            _id: "$Agresores.Actividad_Ilegal",
            Total_Incidentes_Vinculados: { $sum: 1 },
            Grupos_Agresores_Identificados: { $addToSet: "$Agresores.Nombre_Grupo_Alias" },
            Ultimo_Incidente_Registrado: { $max: "$Fecha_Hora_Incidente" }
        }
    },
    {
        $project:
        {
            _id: 0,
            Actividad_Ilegal: "$_id",
            Total_Incidentes_Vinculados: 1,
            Cantidad_Grupos_Distintos: { $size: "$Grupos_Agresores_Identificados" },
            Grupos_Agresores_Identificados: 1,
            Ultimo_Incidente_Registrado: 1
        }
    },
    {
        $sort: { Total_Incidentes_Vinculados: -1 }
    }
]);

// Consulta 2: Auditorí­a de paquetes en cola o con error en sincronización diferida con datos del operador responsable (Davy)
db.SincronizacionOffline.aggregate([
    {
        $match:
        {
            Estado_Sincronizacion: { $in: ["Pendiente", "Error"] }
        }
    },
    {
        $lookup:
        {
            from: "Usuario",
            localField: "ID_Usuario",
            foreignField: "ID_Usuario",
            as: "Operador_Info"
        }
    },
    { $unwind: "$Operador_Info" },
    {
        $project: {
            _id: 0,
            ID_Sincronizacion: 1,
            Estado_Sincronizacion: 1,
            Fecha_Intento: 1,
            ID_Defensor: 1,
            Operador_Correo: "$Operador_Info.Correo",
            Operador_Rol: "$Operador_Info.Rol.Nombre_Rol",
            Latitud_GPS: "$Payload_JSON.latitud",
            Longitud_GPS: "$Payload_JSON.longitud",
            Bateria_Solar_Pct: "$Payload_JSON.bateria_solar",
            Detalle_Incidencia:
                { $ifNull: ["$Payload_JSON.error", "$Payload_JSON.paquete"] }
        }
    },
    { $sort: { Estado_Sincronizacion: 1, Fecha_Intento: -1 } }
]);

// Consulta 3: Conteo de reportes recibidos por el canal de atencion (Jhomar)
db.Incidente.aggregate([
    {
        $group: {
            _id: "$Canal_Atencion",
            Total_Incidentes: { $sum: 1 }
        }
    },
    {
        $project: {
            _id: 0,
            Canal_Atencion: "$_id",
            Total_Incidentes: 1
        }
    },
    {
        $sort: { Total_Incidentes: -1 }
    }
]);

// Consulta 4: Incidentes registrados por defensores hablantes de lenguas originarias (Jhomar)
db.Incidente.find(
    { "Ubicacion.Comunidad_Referencia": { $regex: "Comunidad Nativa", $options: "i" } },
    {
        _id: 0,
        ID_Defensor: 1,
        Fecha_Hora_Incidente: 1,
        "Ubicacion.Comunidad_Referencia": 1,
        Canal_Atencion: 1,
        Descripcion: 1
    }
).sort({ Fecha_Hora_Incidente: -1 });

// Consulta. 5: Seguimiento de diligencias no ejecutadas y operadores responsables (Fabricio)
db.Bitacora.aggregate([
    { $match: { Ejecutado: { $in: ["No", "NO"] } } },
    {
        $lookup: {
            from: "Usuario",
            localField: "ID_Usuario",
            foreignField: "ID_Usuario",
            as: "Operador"
        }
    },
    { $unwind: "$Operador" },
    {
        $project: {
            _id: 0,
            ID_Bitacora: 1,
            ID_Medida: 1,
            Fecha_Diligencia: 1,
            Ejecutado: 1,
            Observaciones: 1,
            Correo_Operador: "$Operador.Correo",
            Rol_Operador: "$Operador.Rol.Nombre_Rol"
        }
    },
    { $sort: { Fecha_Diligencia: -1 } }
]);

// Consulta 6: Incidentes con evidencias de audio y ubicación (Fabricio)
db.Incidente.aggregate([
    { $unwind: "$Evidencias" },
    { $match: { "Evidencias.Tipo_Evidencia": "Audio" } },
    {
        $project: {
            _id: 0,
            ID_Incidente: 1,
            ID_Defensor: 1,
            Fecha_Hora_Incidente: 1,
            Descripcion: 1,
            Canal_Atencion: 1,
            Comunidad: "$Ubicacion.Comunidad_Referencia",
            Tipo_Evidencia: "$Evidencias.Tipo_Evidencia",
            Fecha_Captura: "$Evidencias.Fecha_Captura"
        }
    },
    { $sort: { Fecha_Hora_Incidente: -1 } }
]);

// Consulta 7: Análisis de Incidentes Multirriesgo con Múltiples Evidencias y Agresores en Comunidades Nativas (Luis)
db.Incidente.aggregate([
    {
        $match: {
            "Ubicacion.Comunidad_Referencia": { $regex: "Comunidad Nativa", $options: "i" }
        }
    },
    {
        $addFields: {
            Total_Evidencias: { $size: { $ifNull: ["$Evidencias", []] } }
        }
    },
    {
        $match: {
            Total_Evidencias: { $gte: 2 }
        }
    },
    {
        $project: {
            _id: 0,
            ID_Incidente: 1,
            ID_Defensor: 1,
            Fecha_Hora_Incidente: 1,
            Comunidad_Referencia: "$Ubicacion.Comunidad_Referencia",
            Canal_Atencion: 1,
            Total_Evidencias: 1,
            Tipos_Evidencias: "$Evidencias.Tipo_Evidencia",
            Agresores_Involucrados: "$Agresores.Nombre_Grupo_Alias",
            Actividades_Ilegales: "$Agresores.Actividad_Ilegal"
        }
    },
    {
        $sort: { Total_Evidencias: -1, Fecha_Hora_Incidente: -1 }
    }
]);

// Consulta 8: Trazabilidad y Ratio de Efectividad de Diligencias por Operador e Institución (Luis)
db.Bitacora.aggregate([
    {
        $lookup: {
            from: "Usuario",
            localField: "ID_Usuario",
            foreignField: "ID_Usuario",
            as: "Operador_Info"
        }
    },
    {
        $unwind: "$Operador_Info"
    },
    {
        $group: {
            _id: {
                ID_Usuario: "$ID_Usuario",
                Correo: "$Operador_Info.Correo",
                Rol: "$Operador_Info.Rol.Nombre_Rol"
            },
            Total_Diligencias: { $sum: 1 },
            Diligencias_Ejecutadas: {
                $sum: {
                    $cond: [{ $in: ["$Ejecutado", ["Si", "SI"]] }, 1, 0]
                }
            },
            Diligencias_Pendientes: {
                $sum: {
                    $cond: [{ $in: ["$Ejecutado", ["No", "NO"]] }, 1, 0]
                }
            },
            Ultima_Diligencia: { $max: "$Fecha_Diligencia" }
        }
    },
    {
        $project: {
            _id: 0,
            ID_Usuario: "$_id.ID_Usuario",
            Correo_Operador: "$_id.Correo",
            Rol_Operador: "$_id.Rol",
            Total_Diligencias: 1,
            Diligencias_Ejecutadas: 1,
            Diligencias_Pendientes: 1,
            Porcentaje_Efectividad: {
                $round: [
                    { $multiply: [{ $divide: ["$Diligencias_Ejecutadas", "$Total_Diligencias"] }, 100] },
                    2
                ]
            },
            Ultima_Diligencia: 1
        }
    },
    {
        $sort: { Total_Diligencias: -1, Porcentaje_Efectividad: -1 }
    }
]);

// Consulta 9: Monitoreo de Sincronización Offline-First y Diagnóstico Energético por Estado de Carga (Luis)
db.SincronizacionOffline.aggregate([
    {
        $group: {
            _id: "$Estado_Sincronizacion",
            Total_Paquetes: { $sum: 1 },
            Promedio_Bateria_Solar: { $avg: "Payload_JSON.bateria_solar" },
            Defensores_Afectados: { $addToSet: "ID_Defensor" },
            Ultimo_Intento: { $max: "Fecha_Intento" }
        }
    },
    {
        $project: {
            _id: 0,
            Estado_Sincronizacion: "$_id",
            Total_Paquetes: 1,
            Promedio_Bateria_Solar: { $round: ["$Promedio_Bateria_Solar", 1] },
            Cantidad_Defensores_Afectados: { $size: "$Defensores_Afectados" },
            Lista_ID_Defensores: "$Defensores_Afectados",
            Ultimo_Intento: 1
        }
    },
    {
        $sort: { Total_Paquetes: -1 }
    }
]);

// Consulta 10: Tasa de cumplimiento de diligencias por operador (Nicolas)
db.Bitacora.aggregate([
    {
        $group: {
            _id: "$ID_Usuario",
            Total_Diligencias: { $sum: 1 },
            Ejecutadas: { $sum: { $cond: [{ $eq: [{ $toUpper: "$Ejecutado" }, "SI"] }, 1, 0] } },
            Medidas_Atendidas: { $addToSet: "$ID_Medida" },
            Ultima_Diligencia: { $max: "$Fecha_Diligencia" }
        }
    },
    {
        $lookup: {
            from: "Usuario",
            localField: "_id",
            foreignField: "ID_Usuario",
            as: "Operador"
        }
    },
    { $unwind: "$Operador" },
    {
        $project: {
            _id: 0,
            ID_Usuario: "$_id",
            Correo: "$Operador.Correo",
            Rol: "$Operador.Rol.Nombre_Rol",
            Estado_Cuenta: "$Operador.Estado",
            Total_Diligencias: 1,
            Ejecutadas: 1,
            Pendientes: { $subtract: ["$Total_Diligencias", "$Ejecutadas"] },
            Medidas_Distintas: { $size: "$Medidas_Atendidas" },
            Porcentaje_Cumplimiento: {
                $round: [{ $multiply: [{ $divide: ["$Ejecutadas", "$Total_Diligencias"] }, 100] }, 2]
            },
            Ultima_Diligencia: 1
        }
    },
    { $sort: { Porcentaje_Cumplimiento: 1, Total_Diligencias: -1 } }
]);

// Consulta 11: Tiempo de captura de evidencias desde el incidente según canal de atención (Nicolas)
db.Incidente.aggregate([
    { $unwind: "$Evidencias" },
    {
        $project: {
            ID_Incidente: 1,
            Canal_Atencion: 1,
            Tipo: "$Evidencias.Tipo_Evidencia",
            Minutos_Hasta_Captura: {
                $divide: [{ $subtract: ["$Evidencias.Fecha_Captura", "$Fecha_Hora_Incidente"] }, 60000]
            }
        }
    },
    {
        $group: {
            _id: "$Canal_Atencion",
            Incidentes: { $addToSet: "$ID_Incidente" },
            Total_Evidencias: { $sum: 1 },
            Promedio_Minutos: { $avg: "$Minutos_Hasta_Captura" },
            Maximo_Minutos: { $max: "$Minutos_Hasta_Captura" },
            Tipos_Evidencia: { $addToSet: "$Tipo" }
        }
    },
    {
        $project: {
            _id: 0,
            Canal_Atencion: "$_id",
            Total_Incidentes: { $size: "$Incidentes" },
            Total_Evidencias: 1,
            Promedio_Minutos: { $round: ["$Promedio_Minutos", 1] },
            Maximo_Minutos: 1,
            Tipos_Evidencia: 1
        }
    },
    { $sort: { Promedio_Minutos: -1 } }
]);

// Consulta 12: Cantidad de Bitacoras registradas por cada operador, mostrando su correo y su rol (Mateo)
db.Bitacora.aggregate([
    {
        $lookup: {
            from: "Usuario",
            localField: "ID_Usuario",
            foreignField: "ID_Usuario",
            as: "Operador"
        }
    },
    { $unwind: "$Operador" },
    {
        $group: {
            _id: "$ID_Usuario",
            Total_Bitacoras: { $sum: 1 }
        }
    },

    {
        $project: {
            _id: 0,
            Correo: "$Operador.Correo",
            Rol: "$Operador.Rol.Nombre_Rol",
            Total_Bitacoras: 1
        }
    }
]);
// Consulta 13: Incidentes agrupados por mes y año de ocurrencia
db.Incidente.aggregate([
    { $group: { _id: { Anio: { $year: "$Fecha_Hora_Incidente" }, Mes: { $month: "$Fecha_Hora_Incidente" } }, Total_Incidentes: { $sum: 1 } } },
    { $sort: { "_id.Anio": 1, "_id.Mes": 1 } },
    { $project: {
        _id: 0,
        Anio: "$_id.Anio",
        Mes: {
            $switch: {
                branches: [
                    { case: { $eq: ["$_id.Mes", 1] }, then: "Enero" },
                    { case: { $eq: ["$_id.Mes", 2] }, then: "Febrero" },
                    { case: { $eq: ["$_id.Mes", 3] }, then: "Marzo" },
                    { case: { $eq: ["$_id.Mes", 4] }, then: "Abril" },
                    { case: { $eq: ["$_id.Mes", 5] }, then: "Mayo" },
                    { case: { $eq: ["$_id.Mes", 6] }, then: "Junio" },
                    { case: { $eq: ["$_id.Mes", 7] }, then: "Julio" },
                    { case: { $eq: ["$_id.Mes", 8] }, then: "Agosto" },
                    { case: { $eq: ["$_id.Mes", 9] }, then: "Septiembre" },
                    { case: { $eq: ["$_id.Mes", 10] }, then: "Octubre" },
                    { case: { $eq: ["$_id.Mes", 11] }, then: "Noviembre" },
                    { case: { $eq: ["$_id.Mes", 12] }, then: "Diciembre" }
                ],
                default: "Mes desconocido"
            }
        },
        Total_Incidentes: 1
    }}
]);