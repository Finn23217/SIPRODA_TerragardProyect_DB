-- Consulta 1: Monitoreo de Defensores en Alto Riesgo y Medidas de Protección Asignadas
SELECT   d.Id_Defensor,
         CONCAT(d.Nombre, ' ', d.Ape_Pat, ' ', d.Ape_Mat) AS DefensorAmenazado,
         d.Nro_Documento,
         er.Nivel_Riesgo,
         er.Fecha_Evaluacion,
         mp.Tipo_Medida,
         mp.Estado_Medida,
         inst.Nombre_Institucion AS InstitucionResponsable,
         mp.Fecha_Inicio,
         mp.Fecha_Vencimiento
FROM     Defensor AS d
         INNER JOIN
         EvaluacionRiesgo AS er
         ON d.Id_Defensor = er.Id_Defensor
         INNER JOIN
         MedidaProteccion AS mp
         ON d.Id_Defensor = mp.Id_Defensor
         INNER JOIN
         Institucion AS inst
         ON mp.Id_Institucion = inst.Id_Institucion
WHERE    er.Nivel_Riesgo IN ('Alto', 'Crítico')
         -- CORRECCIÓN: Se reemplaza 'Activo' por el estado real registrado en los INSERT DML ('Ejecutada')
         AND mp.Estado_Medida IN ('Ejecutada', 'Formalizada')
ORDER BY er.Fecha_Evaluacion DESC;

-- Consulta 2: Seguimiento de Bitácora de Diligencias Ejecutadas por Institución
SELECT   inst.Nombre_Institucion,
         mp.Tipo_Medida,
         COUNT(b.Id_Bitacora) AS TotalDiligencias,
         SUM(CASE WHEN b.Ejecutado = 'SI' THEN 1 ELSE 0 END) AS DiligenciasCumplidas,
         SUM(CASE WHEN b.Ejecutado = 'NO' THEN 1 ELSE 0 END) AS DiligenciasPendientes,
         MAX(b.Fecha_Diligencia) AS UltimaDiligenciaRegistrada
FROM     Bitacora AS b
         INNER JOIN
         MedidaProteccion AS mp
         ON b.Id_Medida = mp.Id_Medida
         INNER JOIN
         Institucion AS inst
         ON mp.Id_Institucion = inst.Id_Institucion
GROUP BY inst.Nombre_Institucion, mp.Tipo_Medida
ORDER BY TotalDiligencias DESC;

-- Consulta 3: Análisis Territorial de Incidentes por Departamento, Provincia y Cuenca/Sector
SELECT   dep.Nombre AS Departamento,
         prov.Nombre AS Provincia,
         dist.Nombre AS Distrito,
         u.Comunidad_Referencia,
         cs.Cuenca_Sector,
         COUNT(i.Id_Incidente) AS TotalIncidentes,
         MAX(i.Fecha_Hora_Incidente) AS UltimoIncidenteReportado
FROM     Incidente AS i
         INNER JOIN
         Ubicacion AS u
         ON i.Id_Ubicacion = u.Id_Ubicacion
         INNER JOIN
         Distrito AS dist
         ON u.Id_Distrito = dist.Id_Distrito
         INNER JOIN
         Provincia AS prov
         ON dist.Id_Provincia = prov.Id_Provincia
         INNER JOIN
         Departamento AS dep
         ON prov.Id_Departamento = dep.Id_Departamento
         LEFT OUTER JOIN
         Cuenca_Sector AS cs
         ON u.Id_Ubicacion = cs.Id_Ubicacion
GROUP BY dep.Nombre, prov.Nombre, dist.Nombre, u.Comunidad_Referencia, cs.Cuenca_Sector
ORDER BY TotalIncidentes DESC, UltimoIncidenteReportado DESC;

-- Consulta 4: Listado de defensores ambientales afectados por actividad ilegal especifica
SELECT   d.Id_Defensor,
         CONCAT(d.Nombre, ' ', d.Ape_Pat, ' ', d.Ape_Mat) AS Defensor_Afectado,
         u.Comunidad_Referencia AS Comunidad,
         o.Tipo_Organizacion AS Organizacion,
         a.Nombre_Grupo_Alias AS Grupo_Agresor,
         a.Actividad_Ilegal,
         i.Fecha_Hora_Incidente
FROM     Defensor AS d
         INNER JOIN
         Organizacion AS o
         ON d.Id_Organizacion = o.Id_Organizacion
         INNER JOIN
         Incidente AS i
         ON d.Id_Defensor = i.Id_Defensor
         INNER JOIN
         Ubicacion AS u
         ON i.Id_Ubicacion = u.Id_Ubicacion
         INNER JOIN
         IncidenteAgresor AS ia
         ON i.Id_Incidente = ia.Id_Incidente
         INNER JOIN
         Agresor AS a
         ON ia.Id_Agresor = a.Id_Agresor
WHERE    a.Actividad_Ilegal LIKE N'%Minería ilegal%'
ORDER BY i.Fecha_Hora_Incidente DESC;

-- Consulta 5: Conteo de reportes por tipo de evidencia y canal de recepcion
SELECT   e.Tipo_Evidencia AS Formato_Evidencia,
         c.Nombre_Canal AS Canal_Atencion,
         COUNT(DISTINCT i.Id_Incidente) AS Total_Incidentes_Respaldados,
         COUNT(e.Id_Evidencia) AS Total_Evidencias_Adjuntas
FROM     Incidente AS i
         INNER JOIN
         Evidencia AS e
         ON i.Id_Incidente = e.Id_Incidente
         INNER JOIN
         CatalogoCanalAtencion AS c
         ON i.id_Canal = c.id_Canal
GROUP BY e.Tipo_Evidencia, c.Nombre_Canal
ORDER BY Total_Incidentes_Respaldados DESC, e.Tipo_Evidencia ASC;

-- Consulta 6: Lista de defensores con tipo y numero de documento de identidad
SELECT   MAX(d.Id_Defensor) AS Id_Defensor,
         td.Tipo_Documento,
         d.Nro_Documento,
         MAX(CONCAT(d.Nombre, ' ', d.Ape_Pat, ' ', d.Ape_Mat)) AS Defensor_Reportante,
         MAX(o.Tipo_Organizacion) AS Organizacion,
         COUNT(DISTINCT d.Id_Defensor) AS Perfiles_Registrados,
         COUNT(i.Id_Incidente) AS Total_Incidentes_Reportados
FROM     Defensor AS d
         INNER JOIN
         Tipo_Documento AS td
         ON d.ID_Tip_Doc = td.ID_Tip_Doc
         INNER JOIN
         Organizacion AS o
         ON d.Id_Organizacion = o.Id_Organizacion
         INNER JOIN
         Incidente AS i
         ON d.Id_Defensor = i.Id_Defensor
GROUP BY td.Tipo_Documento, d.Nro_Documento
HAVING   COUNT(DISTINCT d.Id_Defensor) = 1
ORDER BY td.Tipo_Documento ASC, Defensor_Reportante ASC;

-- Consulta 7: Mostrar los usuarios registrados en SIPRODA, indicando su correo, rol, institución y estado de cuenta
SELECT   u.Correo,
         r.Nombre_Rol AS Rol,
         i.Nombre_Institucion AS Institucion,
         e.Estado AS Estado_Cuenta
FROM     Usuario AS u
         INNER JOIN
         Rol AS r
         ON u.Id_Rol = r.Id_Rol
         INNER JOIN
         Institucion AS i
         ON u.Id_Institucion = i.Id_Institucion
         INNER JOIN
         Estado AS e
         ON u.ID_Estado = e.ID_Estado
ORDER BY i.Nombre_Institucion, r.Nombre_Rol;

-- Consulta 8: Mostrar la cantidad de evidencias registradas por tipo y calcular el tiempo promedio en horas entre su captura y registro en SIPRODA. 
SELECT   e.Tipo_Evidencia,
         COUNT(*) AS Total_Evidencias,
         ROUND(AVG(DATEDIFF(MINUTE, e.Fecha_Captura, e.Fecha_Registro_Sistema) / 60.0), 2) AS Promedio_Horas
FROM     Evidencia AS e
GROUP BY e.Tipo_Evidencia
ORDER BY Promedio_Horas DESC;

-- Consulta 9: Listar defensores con incidentes y su ultima evaluacion de riesgo
SELECT   d.Id_Defensor,
         CONCAT(d.Nombre, ' ', d.Ape_Pat, ' ', d.Ape_Mat) AS Defensor,
         MAX(i.Fecha_Hora_Incidente) AS Ultimo_Incidente,
         MAX(er.Fecha_Evaluacion) AS Ultima_Evaluacion
FROM     Defensor AS d
         INNER JOIN
         Incidente AS i
         ON d.Id_Defensor = i.Id_Defensor
         LEFT OUTER JOIN
         EvaluacionRiesgo AS er
         ON d.Id_Defensor = er.Id_Defensor
GROUP BY d.Id_Defensor, d.Nombre, d.Ape_Pat, d.Ape_Mat
ORDER BY Ultimo_Incidente DESC;

-- Consulta 10: Reporte de carga institucional en casos de riesgo elevado 
EXECUTE sp_ReporteCargaInstitucionalRiesgo @MinMedidas = 1;

-- Consulta 11: Control preventivo de plazos y vencimientos de medidas de protección 
EXECUTE sp_ReporteVencimientoMedidas @FechaCorte = '2026-11-20';

-- Consulta 12: Registro automático de auditoría ante cambios de estado en medidas de protección
BEGIN TRANSACTION;

UPDATE MedidaProteccion
SET    Estado_Medida = N'Formalizada'
WHERE  Id_Medida = 13;

SELECT   TOP 3 *
FROM     Auditoria
ORDER BY Id_Auditoria DESC;

ROLLBACK;

-- Consulta 13: Lista de defensores dependiendo de un agresor o una comunidad de referencia.
SELECT *
FROM   fn_DefensoresConEvidenciaYOrganizacion(10);

-- Consulta 14: Lista de defensores evaluados por un mismo usuario
SELECT *
FROM   fn_DefensoresEvaluados(5);

-- Consulta 15: Reporte de bitacoras dentro de un rango de fechas
SELECT *
FROM   fn_BitacorasConMedidasYDefensores('2025-01-01', GETDATE());

-- Consulta 16: Alertas de proteccion pendientes de envio
SELECT   na.id_Notificacion,
         na.Tipo_Alerta,
         na.Fecha_Envio,
         DATEDIFF(DAY, na.Fecha_Envio, GETDATE()) AS Dias_Sin_Confirmar,
         CONCAT(d.Nombre, ' ', d.Ape_Pat, ' ', d.Ape_Mat) AS Defensor_Beneficiario,
         mp.Tipo_Medida,
         mp.Estado_Medida,
         inst.Nombre_Institucion AS Institucion_Responsable,
         u.Correo AS Usuario_Emisor,
         r.Nombre_Rol AS Rol_Emisor
FROM     NotificacionAlerta AS na
         INNER JOIN
         MedidaProteccion AS mp
         ON na.Id_Medida = mp.Id_Medida
         INNER JOIN
         Defensor AS d
         ON mp.Id_Defensor = d.Id_Defensor
         INNER JOIN
         Institucion AS inst
         ON mp.Id_Institucion = inst.Id_Institucion
         INNER JOIN
         Usuario AS u
         ON na.Id_Usuario = u.Id_Usuario
         INNER JOIN
         Rol AS r
         ON u.Id_Rol = r.Id_Rol
WHERE    na.Estado_Envio = 'PE'
ORDER BY Dias_Sin_Confirmar DESC;

-- Consulta 17: Defensores con riesgo alto o critico sin cobertura efectiva y plazo de inminencia
SELECT   d.Id_Defensor,
         CONCAT(d.Nombre, ' ', d.Ape_Pat, ' ', d.Ape_Mat) AS Defensor,
         er.Nivel_Riesgo,
         er.Fecha_Evaluacion,
         er.Fecha_Inminencia,
         DATEDIFF(DAY, CAST (GETDATE() AS DATE), er.Fecha_Inminencia) AS Dias_Para_Inminencia,
         ISNULL(mp.Estado_Medida, N'Sin medida asignada') AS Estado_Medida_Actual,
         CASE WHEN er.Fecha_Inminencia < CAST (GETDATE() AS DATE) THEN N'PLAZO VENCIDO' ELSE N'DENTRO DEL PLAZO' END AS Situacion
FROM     EvaluacionRiesgo AS er
         INNER JOIN
         Defensor AS d
         ON er.Id_Defensor = d.Id_Defensor
         LEFT OUTER JOIN
         MedidaProteccion AS mp
         ON mp.Id_Defensor = d.Id_Defensor
WHERE    er.Nivel_Riesgo IN (N'Alto', N'Crítico')
         AND NOT EXISTS (SELECT 1
                         FROM   MedidaProteccion AS m2
                         WHERE  m2.Id_Defensor = d.Id_Defensor
                                AND m2.Estado_Medida IN (N'Ejecutada', N'Formalizada'))
ORDER BY er.Fecha_Inminencia ASC;

-- Consulta 18: Brecha de cobertura de proteccion segun lengua originaria
WITH     ResumenDefensor
AS       (SELECT d.Id_Defensor,
                 d.Lengua_Originaria,
                 (SELECT COUNT(*)
                  FROM   Incidente AS i
                  WHERE  i.Id_Defensor = d.Id_Defensor) AS Incidentes,
                 (SELECT COUNT(*)
                  FROM   MedidaProteccion AS mp
                  WHERE  mp.Id_Defensor = d.Id_Defensor
                         AND mp.Estado_Medida = N'Ejecutada') AS Medidas_Ejecutadas
          FROM   Defensor AS d)
SELECT   Lengua_Originaria,
         COUNT(*) AS Total_Defensores,
         SUM(Incidentes) AS Total_Incidentes,
         SUM(CASE WHEN Medidas_Ejecutadas > 0 THEN 1 ELSE 0 END) AS Defensores_Con_Medida_Ejecutada,
         CAST (100.0 * SUM(CASE WHEN Medidas_Ejecutadas > 0 THEN 1 ELSE 0 END) / COUNT(*) AS DECIMAL (5, 2)) AS Porcentaje_Cobertura,
         RANK() OVER (ORDER BY SUM(Incidentes) DESC) AS Ranking_Incidencia
FROM     ResumenDefensor
GROUP BY Lengua_Originaria
ORDER BY Ranking_Incidencia, Porcentaje_Cobertura ASC;