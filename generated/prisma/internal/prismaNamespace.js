import * as runtime from "@prisma/client/runtime/client";
export const PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export const PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export const PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export const PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export const PrismaClientValidationError = runtime.PrismaClientValidationError;
export const sql = runtime.sqltag;
export const empty = runtime.empty;
export const join = runtime.join;
export const raw = runtime.raw;
export const Sql = runtime.Sql;
export const Decimal = runtime.Decimal;
export const getExtensionContext = runtime.Extensions.getExtensionContext;
export const prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    Propietario: 'Propietario',
    Mascota: 'Mascota',
    Veterinario: 'Veterinario',
    Medicamento: 'Medicamento',
    Receta: 'Receta',
    Historial_visitas: 'Historial_visitas'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const PropietarioScalarFieldEnum = {
    id: 'id',
    nombre: 'nombre',
    telefono: 'telefono',
    correo: 'correo'
};
export const MascotaScalarFieldEnum = {
    id: 'id',
    nombre: 'nombre',
    fecha_nacimiento: 'fecha_nacimiento',
    sexo: 'sexo',
    raza: 'raza',
    obs_importantes: 'obs_importantes'
};
export const VeterinarioScalarFieldEnum = {
    id: 'id',
    nombre: 'nombre',
    telefono: 'telefono',
    correo: 'correo',
    password: 'password',
    role: 'role'
};
export const MedicamentoScalarFieldEnum = {
    id: 'id',
    nombre: 'nombre',
    fecha_vencimiento: 'fecha_vencimiento',
    marca: 'marca',
    lote: 'lote'
};
export const RecetaScalarFieldEnum = {
    id: 'id',
    medicamento_id: 'medicamento_id',
    mascota_id: 'mascota_id'
};
export const Historial_visitasScalarFieldEnum = {
    id: 'id',
    mascota_id: 'mascota_id',
    fecha: 'fecha',
    veterinario_id: 'veterinario_id',
    receta_id: 'receta_id',
    motivo: 'motivo',
    diagnostico: 'diagnostico',
    tratamiento: 'tratamiento'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
export const defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map