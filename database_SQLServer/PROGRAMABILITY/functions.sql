-- Funcion 1: Defensores con evidencia y organizacion por agresor y comunidad
CREATE OR ALTER FUNCTION fn_DefensoresConEvidenciaYOrganizacion
(@Id_Agresor INT, @Comunidad NVARCHAR (150)=NULL)
RETURNS TABLE 
AS
RETURN 
       (SELECT d.Id_Defensor,
               CONCAT(d.Nombre + ' ' + d.Ape_Pat + ' ' + d.Ape_Mat) AS [Nombre y Apellidos del Defensor],
               o.Tipo_Organizacion AS [Organizacion],
               i.Fecha_Hora_Incidente,
               i.Descripcion AS [Descripcion del incidente],
               e.Tipo_Evidencia,
               e.Fecha_Captura,
               e.Fecha_Registro_Sistema,
               a.Nombre_Grupo_Alias,
               a.Actividad_Ilegal
        FROM   Defensor AS d
               INNER JOIN
               Incidente AS i
               ON i.Id_Defensor = d.Id_Defensor
               INNER JOIN
               Evidencia AS e
               ON e.Id_Incidente = i.Id_Incidente
               INNER JOIN
               Organizacion AS o
               ON o.Id_Organizacion = d.Id_Organizacion
               INNER JOIN
               IncidenteAgresor AS ia
               ON ia.Id_Incidente = i.Id_Incidente
               INNER JOIN
               Agresor AS a
               ON a.Id_Agresor = ia.Id_Agresor
               INNER JOIN
               Ubicacion AS u
               ON u.Id_Ubicacion = i.Id_Ubicacion
        WHERE  a.Id_Agresor = @Id_Agresor
               AND (u.Comunidad_Referencia = @Comunidad
                    OR @Comunidad = NULL))
GO

-- Funcion 2: Defensores evaluados por usuario
CREATE OR ALTER FUNCTION fn_DefensoresEvaluados
(@Id_Usuario INT)
RETURNS TABLE 
AS
RETURN 
       (SELECT u.Id_Usuario,
               u.Correo,
               d.Id_Defensor,
               CONCAT(d.Nombre + ' ' + d.Ape_Pat + ' ' + d.Ape_Mat) AS [Nombre y Apellidos del Defensor],
               er.Nivel_Riesgo,
               er.Fecha_Evaluacion
        FROM   Usuario AS u
               INNER JOIN
               EvaluacionRiesgo AS er
               ON er.Id_Usuario = u.Id_Usuario
               INNER JOIN
               Defensor AS d
               ON d.Id_Defensor = er.Id_Defensor
        WHERE  u.Id_Usuario = @Id_Usuario)
GO

-- Funcion 3: Bitacoras junto a medidas de proteccion y defensores dentro de un rango de fechas
CREATE OR ALTER FUNCTION fn_BitacorasConMedidasYDefensores
(@FechaInicio DATE, @FechaFin DATE)
RETURNS TABLE 
AS
RETURN 
       (SELECT b.Id_Bitacora,
               b.Observaciones,
               mp.Tipo_Medida,
               mp.Estado_Medida,
               CONCAT(d.Nombre + ' ' + d.Ape_Pat + ' ' + d.Ape_Mat) AS [Nombre y Apellidos del Defensor]
        FROM   Bitacora AS b
               INNER JOIN
               MedidaProteccion AS mp
               ON mp.Id_Medida = b.Id_Medida
               INNER JOIN
               Defensor AS d
               ON d.Id_Defensor = mp.Id_Defensor
        WHERE  b.Fecha_Diligencia BETWEEN @FechaInicio AND @FechaFin)
GO