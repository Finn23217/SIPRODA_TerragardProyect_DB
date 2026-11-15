ALTER TABLE Provincia
ADD CONSTRAINT FK_Provincia_Id_Departamento
FOREIGN KEY (Id_Departamento)
REFERENCES Departamento(Id_Departamento);

ALTER TABLE Distrito
ADD CONSTRAINT FK_Distrito_Id_Provincia
FOREIGN KEY (Id_Provincia)
REFERENCES Provincia(Id_Provincia);

ALTER TABLE Ubicacion
ADD CONSTRAINT FK_Ubicacion_Id_Distrito
FOREIGN KEY (Id_Distrito)
REFERENCES Distrito(Id_Distrito);

ALTER TABLE Incidente
ADD CONSTRAINT FK_Incidente_Id_Ubicacion
FOREIGN KEY (Id_Ubicacion)
REFERENCES Ubicacion(Id_Ubicacion);

ALTER TABLE Defensor
ADD CONSTRAINT FK_Defensor_Id_Organizacion
FOREIGN KEY (Id_Organizacion)
REFERENCES Organizacion(Id_Organizacion);

ALTER TABLE Incidente
ADD CONSTRAINT FK_Incidente_Id_Defensor
FOREIGN KEY (Id_Defensor)
REFERENCES Defensor(Id_Defensor);

ALTER TABLE EvaluacionRiesgo
ADD CONSTRAINT FK_EvaluacionRiesgo_Id_Defensor
FOREIGN KEY (Id_Defensor)
REFERENCES Defensor(Id_Defensor);

ALTER TABLE MedidaProteccion
ADD CONSTRAINT FK_MedidaProteccion_Id_Defensor
FOREIGN KEY (Id_Defensor)
REFERENCES Defensor(Id_Defensor);

ALTER TABLE Usuario
ADD CONSTRAINT FK_Usuario_Id_Rol
FOREIGN KEY (Id_Rol)
REFERENCES Rol(Id_Rol);

ALTER TABLE Usuario
ADD CONSTRAINT FK_Usuario_Id_Institucion
FOREIGN KEY (Id_Institucion)
REFERENCES Institucion(Id_Institucion);

ALTER TABLE Auditoria
ADD CONSTRAINT FK_Auditoria_Id_Usuario
FOREIGN KEY (Id_Usuario)
REFERENCES Usuario(Id_Usuario);

ALTER TABLE EvaluacionRiesgo
ADD CONSTRAINT FK_EvaluacionRiesgo_Id_Usuario
FOREIGN KEY (Id_Usuario)
REFERENCES Usuario(Id_Usuario);

ALTER TABLE MedidaProteccion
ADD CONSTRAINT FK_MedidaProteccion_Id_Institucion
FOREIGN KEY (Id_Institucion)
REFERENCES Institucion(Id_Institucion);

ALTER TABLE Evidencia
ADD CONSTRAINT FK_Evidencia_Id_Incidente
FOREIGN KEY (Id_Incidente)
REFERENCES Incidente(Id_Incidente);

ALTER TABLE IncidenteAgresor
ADD CONSTRAINT FK_IncidenteAgresor_Id_Incidente
FOREIGN KEY (Id_Incidente)
REFERENCES Incidente(Id_Incidente);

ALTER TABLE IncidenteAgresor
ADD CONSTRAINT FK_IncidenteAgresor_Id_Agresor
FOREIGN KEY (Id_Agresor)
REFERENCES Agresor(Id_Agresor);

ALTER TABLE Bitacora
ADD CONSTRAINT FK_Bitacora_Id_Medida
FOREIGN KEY (Id_Medida)
REFERENCES MedidaProteccion(Id_Medida);

ALTER TABLE Bitacora
ADD CONSTRAINT FK_Bitacora_Id_Usuario
FOREIGN KEY (Id_Usuario)
REFERENCES Usuario(Id_Usuario);

ALTER TABLE Incidente
ADD CONSTRAINT FK_Incidente_id_Canal
FOREIGN KEY (id_Canal)
REFERENCES CatalogoCanalAtencion(id_Canal);

ALTER TABLE NotificacionAlerta
ADD CONSTRAINT FK_NotificacionAlerta_Id_Medida
FOREIGN KEY (Id_Medida)
REFERENCES MedidaProteccion(Id_Medida);

ALTER TABLE NotificacionAlerta
ADD CONSTRAINT FK_NotificacionAlerta_Id_Usuario
FOREIGN KEY (Id_Usuario)
REFERENCES Usuario(Id_Usuario);

ALTER TABLE SincronizacionOffline
ADD CONSTRAINT FK_SincronizacionOffline_Id_Defensor
FOREIGN KEY (Id_Defensor)
REFERENCES Defensor(Id_Defensor);

ALTER TABLE SincronizacionOffline
ADD CONSTRAINT FK_SincronizacionOffline_Id_Usuario
FOREIGN KEY (Id_Usuario)
REFERENCES Usuario(Id_Usuario);

ALTER TABLE Usuario
ADD CONSTRAINT FK_Usuario_ID_Estado
FOREIGN KEY (ID_Estado)
REFERENCES Estado(ID_Estado);

ALTER TABLE Defensor
ADD CONSTRAINT FK_Defensor_ID_Tip_Doc
FOREIGN KEY (ID_Tip_Doc)
REFERENCES Tipo_Documento(ID_Tip_Doc);

ALTER TABLE Cuenca_Sector
ADD CONSTRAINT FK_Cuenca_Sector_Id_Ubicacion
FOREIGN KEY (Id_Ubicacion)
REFERENCES Ubicacion(Id_Ubicacion);

ALTER TABLE Organizacion
ADD CONSTRAINT FK_Organizacion_ID_Cnca_Sctor
FOREIGN KEY (ID_Cnca_Sctor)
REFERENCES Cuenca_Sector(ID_Cnca_Sctor);
