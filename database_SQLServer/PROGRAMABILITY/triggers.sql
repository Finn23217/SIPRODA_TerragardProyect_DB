-- Trigger 1: Auditoria de cambios en el estado de las medidas de proteccion
CREATE OR ALTER TRIGGER trg_AuditoriaCambioEstadoMedida
    ON MedidaProteccion
    AFTER UPDATE
    AS BEGIN
           SET NOCOUNT ON;
           IF UPDATE (Estado_Medida)
               BEGIN
                   INSERT INTO Auditoria (
                       Id_Usuario,
                       Entidad_Afectada,
                       Accion_Realizada,
                       Fecha_Hora,
                       Detalles_Cambio
                   )
                   SELECT 1,
                          N'MedidaProteccion',
                          N'UPDATE',
                          GETDATE(),
                          CONCAT(N'Cambio de estado en Medida ID ', i.Id_Medida, N': de "', d.Estado_Medida, N'" a "', i.Estado_Medida, N'"')
                   FROM   inserted AS i
                          INNER JOIN
                          deleted AS d
                          ON i.Id_Medida = d.Id_Medida
                   WHERE  i.Estado_Medida <> d.Estado_Medida;
               END
       END