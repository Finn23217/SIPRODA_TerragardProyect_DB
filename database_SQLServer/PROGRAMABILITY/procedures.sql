-- Procedimiento 1: Reporte de carga institucional en caso de riesgo elevado
CREATE OR ALTER PROCEDURE sp_ReporteCargaInstitucionalRiesgo
@MinMedidas INT=1
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRY
        IF @MinMedidas < 1
            THROW 50001, 'El parámetro @MinMedidas debe ser mayor o igual a 1.', 1;
        SELECT   i.Nombre_Institucion,
                 COUNT(m.Id_Medida) AS Total_Medidas_Riesgo_Elevado,
                 SUM(CASE WHEN m.Estado_Medida = N'Ejecutada' THEN 1 ELSE 0 END) AS Medidas_Ejecutadas,
                 SUM(CASE WHEN m.Estado_Medida = N'Vencida' THEN 1 ELSE 0 END) AS Medidas_Vencidas
        FROM     Institucion AS i
                 INNER JOIN
                 MedidaProteccion AS m
                 ON i.Id_Institucion = m.Id_Institucion
        WHERE    m.Id_Defensor IN (SELECT DISTINCT er.Id_Defensor
                                   FROM   EvaluacionRiesgo AS er
                                   WHERE  er.Nivel_Riesgo IN (N'Crítico', N'Alto'))
        GROUP BY i.Nombre_Institucion
        HAVING   COUNT(m.Id_Medida) >= @MinMedidas
        ORDER BY Total_Medidas_Riesgo_Elevado DESC;
    END TRY
    BEGIN CATCH
        SELECT ERROR_NUMBER() AS CodigoError,
               ERROR_MESSAGE() AS MensajeError;
    END CATCH
END
GO

-- Procedimiento 2: Reporte de vencimiento de medidas de proteccion con control de plazos
CREATE OR ALTER PROCEDURE sp_ReporteVencimientoMedidas
@FechaCorte DATE='2026-11-20'
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @IdMedida AS INT, @Defensor AS NVARCHAR (300), @TipoMedida AS NVARCHAR (150), @Estado AS NVARCHAR (50), @FechaVenc AS DATE, @DiasRestantes AS INT;
    DECLARE cur_Medidas CURSOR
        FOR SELECT   m.Id_Medida,
                     d.Nombre + N' ' + d.Ape_Pat + N' ' + d.Ape_Mat,
                     m.Tipo_Medida,
                     m.Estado_Medida,
                     m.Fecha_Vencimiento
            FROM     MedidaProteccion AS m
                     INNER JOIN
                     Defensor AS d
                     ON m.Id_Defensor = d.Id_Defensor
            ORDER BY m.Fecha_Vencimiento ASC;
    BEGIN TRY
        OPEN cur_Medidas;
        FETCH NEXT FROM cur_Medidas INTO @IdMedida, @Defensor, @TipoMedida, @Estado, @FechaVenc;
        PRINT '=== REPORTE DE CONTROL DE PLAZOS DE MEDIDAS DE PROTECCIÓN ===';
        WHILE @@FETCH_STATUS = 0
            BEGIN
                SET @DiasRestantes = DATEDIFF(DAY, @FechaCorte, @FechaVenc);
                IF @Estado = N'Vencida'
                   OR @DiasRestantes < 0
                    PRINT CONCAT('[URGENTE - VENCIDA] Medida #', @IdMedida, ' | Defensor: ', @Defensor, ' | Venció: ', @FechaVenc);
                ELSE
                    IF @DiasRestantes <= 30
                        PRINT CONCAT('[ALERTA - PRÓXIMA A VENCER] Medida #', @IdMedida, ' | Defensor: ', @Defensor, ' | Quedan ', @DiasRestantes, ' días');
                    ELSE
                        PRINT CONCAT('[VIGENTE] Medida #', @IdMedida, ' | Defensor: ', @Defensor, ' | Estado: ', @Estado, ' | Vence: ', @FechaVenc);
                FETCH NEXT FROM cur_Medidas INTO @IdMedida, @Defensor, @TipoMedida, @Estado, @FechaVenc;
            END
        CLOSE cur_Medidas;
        DEALLOCATE cur_Medidas;
    END TRY
    BEGIN CATCH
        IF CURSOR_STATUS('global', 'cur_Medidas') >= -1
            BEGIN
                CLOSE cur_Medidas;
                DEALLOCATE cur_Medidas;
            END
        SELECT ERROR_NUMBER() AS CodigoError,
               ERROR_MESSAGE() AS MensajeError;
    END CATCH
END