import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly Propietario: "Propietario";
    readonly Mascota: "Mascota";
    readonly Veterinario: "Veterinario";
    readonly Medicamento: "Medicamento";
    readonly Receta: "Receta";
    readonly Historial_visitas: "Historial_visitas";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "propietario" | "mascota" | "veterinario" | "medicamento" | "receta" | "historial_visitas";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Propietario: {
            payload: Prisma.$PropietarioPayload<ExtArgs>;
            fields: Prisma.PropietarioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PropietarioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PropietarioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload>;
                };
                findFirst: {
                    args: Prisma.PropietarioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PropietarioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload>;
                };
                findMany: {
                    args: Prisma.PropietarioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload>[];
                };
                create: {
                    args: Prisma.PropietarioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload>;
                };
                createMany: {
                    args: Prisma.PropietarioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PropietarioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload>[];
                };
                delete: {
                    args: Prisma.PropietarioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload>;
                };
                update: {
                    args: Prisma.PropietarioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload>;
                };
                deleteMany: {
                    args: Prisma.PropietarioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PropietarioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PropietarioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload>[];
                };
                upsert: {
                    args: Prisma.PropietarioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PropietarioPayload>;
                };
                aggregate: {
                    args: Prisma.PropietarioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePropietario>;
                };
                groupBy: {
                    args: Prisma.PropietarioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PropietarioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PropietarioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PropietarioCountAggregateOutputType> | number;
                };
            };
        };
        Mascota: {
            payload: Prisma.$MascotaPayload<ExtArgs>;
            fields: Prisma.MascotaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MascotaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MascotaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload>;
                };
                findFirst: {
                    args: Prisma.MascotaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MascotaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload>;
                };
                findMany: {
                    args: Prisma.MascotaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload>[];
                };
                create: {
                    args: Prisma.MascotaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload>;
                };
                createMany: {
                    args: Prisma.MascotaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MascotaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload>[];
                };
                delete: {
                    args: Prisma.MascotaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload>;
                };
                update: {
                    args: Prisma.MascotaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload>;
                };
                deleteMany: {
                    args: Prisma.MascotaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MascotaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MascotaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload>[];
                };
                upsert: {
                    args: Prisma.MascotaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MascotaPayload>;
                };
                aggregate: {
                    args: Prisma.MascotaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMascota>;
                };
                groupBy: {
                    args: Prisma.MascotaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MascotaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MascotaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MascotaCountAggregateOutputType> | number;
                };
            };
        };
        Veterinario: {
            payload: Prisma.$VeterinarioPayload<ExtArgs>;
            fields: Prisma.VeterinarioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.VeterinarioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.VeterinarioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload>;
                };
                findFirst: {
                    args: Prisma.VeterinarioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.VeterinarioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload>;
                };
                findMany: {
                    args: Prisma.VeterinarioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload>[];
                };
                create: {
                    args: Prisma.VeterinarioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload>;
                };
                createMany: {
                    args: Prisma.VeterinarioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.VeterinarioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload>[];
                };
                delete: {
                    args: Prisma.VeterinarioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload>;
                };
                update: {
                    args: Prisma.VeterinarioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload>;
                };
                deleteMany: {
                    args: Prisma.VeterinarioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.VeterinarioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.VeterinarioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload>[];
                };
                upsert: {
                    args: Prisma.VeterinarioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VeterinarioPayload>;
                };
                aggregate: {
                    args: Prisma.VeterinarioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateVeterinario>;
                };
                groupBy: {
                    args: Prisma.VeterinarioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.VeterinarioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.VeterinarioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.VeterinarioCountAggregateOutputType> | number;
                };
            };
        };
        Medicamento: {
            payload: Prisma.$MedicamentoPayload<ExtArgs>;
            fields: Prisma.MedicamentoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MedicamentoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MedicamentoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload>;
                };
                findFirst: {
                    args: Prisma.MedicamentoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MedicamentoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload>;
                };
                findMany: {
                    args: Prisma.MedicamentoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload>[];
                };
                create: {
                    args: Prisma.MedicamentoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload>;
                };
                createMany: {
                    args: Prisma.MedicamentoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MedicamentoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload>[];
                };
                delete: {
                    args: Prisma.MedicamentoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload>;
                };
                update: {
                    args: Prisma.MedicamentoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload>;
                };
                deleteMany: {
                    args: Prisma.MedicamentoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MedicamentoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MedicamentoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload>[];
                };
                upsert: {
                    args: Prisma.MedicamentoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicamentoPayload>;
                };
                aggregate: {
                    args: Prisma.MedicamentoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMedicamento>;
                };
                groupBy: {
                    args: Prisma.MedicamentoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MedicamentoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MedicamentoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MedicamentoCountAggregateOutputType> | number;
                };
            };
        };
        Receta: {
            payload: Prisma.$RecetaPayload<ExtArgs>;
            fields: Prisma.RecetaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RecetaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RecetaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload>;
                };
                findFirst: {
                    args: Prisma.RecetaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RecetaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload>;
                };
                findMany: {
                    args: Prisma.RecetaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload>[];
                };
                create: {
                    args: Prisma.RecetaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload>;
                };
                createMany: {
                    args: Prisma.RecetaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RecetaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload>[];
                };
                delete: {
                    args: Prisma.RecetaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload>;
                };
                update: {
                    args: Prisma.RecetaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload>;
                };
                deleteMany: {
                    args: Prisma.RecetaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RecetaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RecetaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload>[];
                };
                upsert: {
                    args: Prisma.RecetaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecetaPayload>;
                };
                aggregate: {
                    args: Prisma.RecetaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateReceta>;
                };
                groupBy: {
                    args: Prisma.RecetaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RecetaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RecetaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RecetaCountAggregateOutputType> | number;
                };
            };
        };
        Historial_visitas: {
            payload: Prisma.$Historial_visitasPayload<ExtArgs>;
            fields: Prisma.Historial_visitasFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.Historial_visitasFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.Historial_visitasFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload>;
                };
                findFirst: {
                    args: Prisma.Historial_visitasFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.Historial_visitasFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload>;
                };
                findMany: {
                    args: Prisma.Historial_visitasFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload>[];
                };
                create: {
                    args: Prisma.Historial_visitasCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload>;
                };
                createMany: {
                    args: Prisma.Historial_visitasCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.Historial_visitasCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload>[];
                };
                delete: {
                    args: Prisma.Historial_visitasDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload>;
                };
                update: {
                    args: Prisma.Historial_visitasUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload>;
                };
                deleteMany: {
                    args: Prisma.Historial_visitasDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.Historial_visitasUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.Historial_visitasUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload>[];
                };
                upsert: {
                    args: Prisma.Historial_visitasUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$Historial_visitasPayload>;
                };
                aggregate: {
                    args: Prisma.Historial_visitasAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateHistorial_visitas>;
                };
                groupBy: {
                    args: Prisma.Historial_visitasGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Historial_visitasGroupByOutputType>[];
                };
                count: {
                    args: Prisma.Historial_visitasCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Historial_visitasCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const PropietarioScalarFieldEnum: {
    readonly id: "id";
    readonly nombre: "nombre";
    readonly telefono: "telefono";
    readonly correo: "correo";
};
export type PropietarioScalarFieldEnum = (typeof PropietarioScalarFieldEnum)[keyof typeof PropietarioScalarFieldEnum];
export declare const MascotaScalarFieldEnum: {
    readonly id: "id";
    readonly nombre: "nombre";
    readonly fecha_nacimiento: "fecha_nacimiento";
    readonly sexo: "sexo";
    readonly raza: "raza";
    readonly obs_importantes: "obs_importantes";
};
export type MascotaScalarFieldEnum = (typeof MascotaScalarFieldEnum)[keyof typeof MascotaScalarFieldEnum];
export declare const VeterinarioScalarFieldEnum: {
    readonly id: "id";
    readonly nombre: "nombre";
    readonly telefono: "telefono";
    readonly correo: "correo";
    readonly password: "password";
    readonly role: "role";
};
export type VeterinarioScalarFieldEnum = (typeof VeterinarioScalarFieldEnum)[keyof typeof VeterinarioScalarFieldEnum];
export declare const MedicamentoScalarFieldEnum: {
    readonly id: "id";
    readonly nombre: "nombre";
    readonly fecha_vencimiento: "fecha_vencimiento";
    readonly marca: "marca";
    readonly lote: "lote";
};
export type MedicamentoScalarFieldEnum = (typeof MedicamentoScalarFieldEnum)[keyof typeof MedicamentoScalarFieldEnum];
export declare const RecetaScalarFieldEnum: {
    readonly id: "id";
    readonly medicamento_id: "medicamento_id";
    readonly mascota_id: "mascota_id";
};
export type RecetaScalarFieldEnum = (typeof RecetaScalarFieldEnum)[keyof typeof RecetaScalarFieldEnum];
export declare const Historial_visitasScalarFieldEnum: {
    readonly id: "id";
    readonly mascota_id: "mascota_id";
    readonly fecha: "fecha";
    readonly veterinario_id: "veterinario_id";
    readonly receta_id: "receta_id";
    readonly motivo: "motivo";
    readonly diagnostico: "diagnostico";
    readonly tratamiento: "tratamiento";
};
export type Historial_visitasScalarFieldEnum = (typeof Historial_visitasScalarFieldEnum)[keyof typeof Historial_visitasScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
export type EnumSexoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Sexo'>;
export type ListEnumSexoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Sexo[]'>;
export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>;
export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientBaseOptions {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
}
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    accelerateUrl: string;
    adapter?: never;
}
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    propietario?: Prisma.PropietarioOmit;
    mascota?: Prisma.MascotaOmit;
    veterinario?: Prisma.VeterinarioOmit;
    medicamento?: Prisma.MedicamentoOmit;
    receta?: Prisma.RecetaOmit;
    historial_visitas?: Prisma.Historial_visitasOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
