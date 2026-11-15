CREATE TABLE Departamento (
    Id_Departamento INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Nombre NVARCHAR(100) NOT NULL
);

CREATE TABLE Provincia (
    Id_Provincia INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Id_Departamento INT NOT NULL,
    Nombre NVARCHAR(100) NOT NULL
);

CREATE TABLE Distrito (
    Id_Distrito INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Id_Provincia INT NOT NULL,
    Nombre NVARCHAR(100) NOT NULL
);

CREATE TABLE Ubicacion (
    Id_Ubicacion INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Id_Distrito INT NOT NULL,
    Latitud DECIMAL(10,8) NOT NULL,
    Longitud DECIMAL(11,8) NOT NULL,
    Comunidad_Referencia NVARCHAR(150) NOT NULL
);

CREATE TABLE Organizacion (
    Id_Organizacion INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Tipo_Organizacion NVARCHAR(100) NOT NULL,
    ID_Cnca_Sctor INT NOT NULL
);

CREATE TABLE Rol (
    Id_Rol INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Nombre_Rol NVARCHAR(100) NOT NULL,
    Descripcion_Permisos NVARCHAR(500) NOT NULL
);

CREATE TABLE Institucion (
    Id_Institucion INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Nombre_Institucion NVARCHAR(150) NOT NULL,
    Jurisdiccion_Sector NVARCHAR(150) NOT NULL
);

CREATE TABLE Usuario (
    Id_Usuario INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Id_Institucion INT NOT NULL,
    Id_Rol INT NOT NULL,
    Correo NVARCHAR(150) NOT NULL UNIQUE,
    Contraseña NVARCHAR(255) NOT NULL,
    ID_Estado INT NOT NULL
);

CREATE TABLE Auditoria (
    Id_Auditoria INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Id_Usuario INT NOT NULL,
    Entidad_Afectada NVARCHAR(100) NOT NULL,
    Accion_Realizada NVARCHAR(100) NOT NULL,
    Fecha_Hora DATETIME2(0) NOT NULL,
    Detalles_Cambio NVARCHAR(1000) NOT NULL
);

CREATE TABLE Defensor (
    Id_Defensor INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Id_Organizacion INT NOT NULL,
    Nombre NVARCHAR(100) NOT NULL,
    Ape_Pat NVARCHAR(100) NOT NULL,
    Ape_Mat NVARCHAR(100) NOT NULL,
    Nro_Documento VARCHAR(20) NOT NULL,
    Lengua_Originaria NVARCHAR(100) NOT NULL,
    ID_Tip_Doc INT NOT NULL
);

CREATE TABLE Incidente (
    Id_Incidente INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Id_Ubicacion INT NOT NULL,
    Id_Defensor INT NOT NULL,
    id_Canal INT NOT NULL,
    Fecha_Hora_Incidente DATETIME2(0) NOT NULL,
    Descripcion NVARCHAR(1000) NOT NULL
);

CREATE TABLE Evidencia (
    Id_Evidencia INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Fecha_Registro_Sistema DATETIME2(0) NOT NULL,
    Id_Incidente INT NOT NULL,
    Tipo_Evidencia NVARCHAR(100) NOT NULL,
    Fecha_Captura DATETIME2(0) NOT NULL
);

CREATE TABLE Agresor (
    Id_Agresor INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Nombre_Grupo_Alias NVARCHAR(150) NOT NULL,
    Actividad_Ilegal NVARCHAR(150) NOT NULL
);

CREATE TABLE IncidenteAgresor (
    Id_Incidente INT NOT NULL,
    Id_Agresor INT NOT NULL,
    PRIMARY KEY (Id_Incidente, Id_Agresor)
);

CREATE TABLE EvaluacionRiesgo (
    Id_Evaluacion INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Id_Defensor INT NOT NULL,
    Id_Usuario INT NOT NULL,
    Nivel_Riesgo NVARCHAR(50) NOT NULL,
    Fecha_Evaluacion DATE NOT NULL,
    Fecha_Inminencia DATE NOT NULL
);

CREATE TABLE MedidaProteccion (
    Id_Medida INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Id_Defensor INT NOT NULL,
    Id_Institucion INT NOT NULL,
    Tipo_Medida NVARCHAR(150) NOT NULL,
    Estado_Medida NVARCHAR(50) NOT NULL,
    Fecha_Inicio DATE NOT NULL,
    Fecha_Vencimiento DATE NOT NULL
);

CREATE TABLE Bitacora (
    Id_Bitacora INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Id_Medida INT NOT NULL,
    Id_Usuario INT NOT NULL,
    Fecha_Diligencia DATETIME2(0) NOT NULL,
    Observaciones NVARCHAR(1000) NOT NULL,
    Ejecutado VARCHAR(2) NOT NULL
);

CREATE TABLE CatalogoCanalAtencion (
    id_Canal INT NOT NULL PRIMARY KEY,
    Nombre_Canal NVARCHAR(100) NOT NULL,
    Descripcion NVARCHAR(250) NOT NULL
);

CREATE TABLE NotificacionAlerta (
    id_Notificacion INT NOT NULL PRIMARY KEY,
    Tipo_Alerta NVARCHAR(100) NOT NULL,
    Fecha_Envio DATETIME2(0) NOT NULL,
    Estado_Envio VARCHAR(2) NOT NULL,
    Id_Medida INT NOT NULL,
    Id_Usuario INT NOT NULL
);

CREATE TABLE SincronizacionOffline (
    id_Sincronizacion INT NOT NULL PRIMARY KEY,
    Payload_Json NVARCHAR(MAX) NOT NULL,
    Estado_Sincronizacion VARCHAR(50) NOT NULL,
    Fecha_Intento DATETIME2(0) NOT NULL,
    Id_Defensor INT NOT NULL,
    Id_Usuario INT NOT NULL,
    CHECK (ISJSON(Payload_Json) = 1)
);

CREATE TABLE Estado (
    ID_Estado INT NOT NULL PRIMARY KEY,
    Estado NVARCHAR(50) NOT NULL
);

CREATE TABLE Tipo_Documento (
    ID_Tip_Doc INT NOT NULL PRIMARY KEY,
    Tipo_Documento NVARCHAR(50) NOT NULL
);

CREATE TABLE Cuenca_Sector (
    ID_Cnca_Sctor INT NOT NULL PRIMARY KEY,
    Cuenca_Sector NVARCHAR(150) NOT NULL,
    Id_Ubicacion INT NOT NULL
);
