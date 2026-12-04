import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MascotaModel = runtime.Types.Result.DefaultSelection<Prisma.$MascotaPayload>;
export type AggregateMascota = {
    _count: MascotaCountAggregateOutputType | null;
    _avg: MascotaAvgAggregateOutputType | null;
    _sum: MascotaSumAggregateOutputType | null;
    _min: MascotaMinAggregateOutputType | null;
    _max: MascotaMaxAggregateOutputType | null;
};
export type MascotaAvgAggregateOutputType = {
    id: number | null;
};
export type MascotaSumAggregateOutputType = {
    id: number | null;
};
export type MascotaMinAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    fecha_nacimiento: Date | null;
    sexo: $Enums.Sexo | null;
    raza: string | null;
    obs_importantes: string | null;
};
export type MascotaMaxAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    fecha_nacimiento: Date | null;
    sexo: $Enums.Sexo | null;
    raza: string | null;
    obs_importantes: string | null;
};
export type MascotaCountAggregateOutputType = {
    id: number;
    nombre: number;
    fecha_nacimiento: number;
    sexo: number;
    raza: number;
    obs_importantes: number;
    _all: number;
};
export type MascotaAvgAggregateInputType = {
    id?: true;
};
export type MascotaSumAggregateInputType = {
    id?: true;
};
export type MascotaMinAggregateInputType = {
    id?: true;
    nombre?: true;
    fecha_nacimiento?: true;
    sexo?: true;
    raza?: true;
    obs_importantes?: true;
};
export type MascotaMaxAggregateInputType = {
    id?: true;
    nombre?: true;
    fecha_nacimiento?: true;
    sexo?: true;
    raza?: true;
    obs_importantes?: true;
};
export type MascotaCountAggregateInputType = {
    id?: true;
    nombre?: true;
    fecha_nacimiento?: true;
    sexo?: true;
    raza?: true;
    obs_importantes?: true;
    _all?: true;
};
export type MascotaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MascotaWhereInput;
    orderBy?: Prisma.MascotaOrderByWithRelationInput | Prisma.MascotaOrderByWithRelationInput[];
    cursor?: Prisma.MascotaWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MascotaCountAggregateInputType;
    _avg?: MascotaAvgAggregateInputType;
    _sum?: MascotaSumAggregateInputType;
    _min?: MascotaMinAggregateInputType;
    _max?: MascotaMaxAggregateInputType;
};
export type GetMascotaAggregateType<T extends MascotaAggregateArgs> = {
    [P in keyof T & keyof AggregateMascota]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMascota[P]> : Prisma.GetScalarType<T[P], AggregateMascota[P]>;
};
export type MascotaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MascotaWhereInput;
    orderBy?: Prisma.MascotaOrderByWithAggregationInput | Prisma.MascotaOrderByWithAggregationInput[];
    by: Prisma.MascotaScalarFieldEnum[] | Prisma.MascotaScalarFieldEnum;
    having?: Prisma.MascotaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MascotaCountAggregateInputType | true;
    _avg?: MascotaAvgAggregateInputType;
    _sum?: MascotaSumAggregateInputType;
    _min?: MascotaMinAggregateInputType;
    _max?: MascotaMaxAggregateInputType;
};
export type MascotaGroupByOutputType = {
    id: number;
    nombre: string;
    fecha_nacimiento: Date;
    sexo: $Enums.Sexo;
    raza: string;
    obs_importantes: string;
    _count: MascotaCountAggregateOutputType | null;
    _avg: MascotaAvgAggregateOutputType | null;
    _sum: MascotaSumAggregateOutputType | null;
    _min: MascotaMinAggregateOutputType | null;
    _max: MascotaMaxAggregateOutputType | null;
};
export type GetMascotaGroupByPayload<T extends MascotaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MascotaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MascotaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MascotaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MascotaGroupByOutputType[P]>;
}>>;
export type MascotaWhereInput = {
    AND?: Prisma.MascotaWhereInput | Prisma.MascotaWhereInput[];
    OR?: Prisma.MascotaWhereInput[];
    NOT?: Prisma.MascotaWhereInput | Prisma.MascotaWhereInput[];
    id?: Prisma.IntFilter<"Mascota"> | number;
    nombre?: Prisma.StringFilter<"Mascota"> | string;
    fecha_nacimiento?: Prisma.DateTimeFilter<"Mascota"> | Date | string;
    sexo?: Prisma.EnumSexoFilter<"Mascota"> | $Enums.Sexo;
    raza?: Prisma.StringFilter<"Mascota"> | string;
    obs_importantes?: Prisma.StringFilter<"Mascota"> | string;
    receta?: Prisma.RecetaListRelationFilter;
    historial_visitas?: Prisma.XOR<Prisma.Historial_visitasNullableScalarRelationFilter, Prisma.Historial_visitasWhereInput> | null;
};
export type MascotaOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    fecha_nacimiento?: Prisma.SortOrder;
    sexo?: Prisma.SortOrder;
    raza?: Prisma.SortOrder;
    obs_importantes?: Prisma.SortOrder;
    receta?: Prisma.RecetaOrderByRelationAggregateInput;
    historial_visitas?: Prisma.Historial_visitasOrderByWithRelationInput;
};
export type MascotaWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.MascotaWhereInput | Prisma.MascotaWhereInput[];
    OR?: Prisma.MascotaWhereInput[];
    NOT?: Prisma.MascotaWhereInput | Prisma.MascotaWhereInput[];
    nombre?: Prisma.StringFilter<"Mascota"> | string;
    fecha_nacimiento?: Prisma.DateTimeFilter<"Mascota"> | Date | string;
    sexo?: Prisma.EnumSexoFilter<"Mascota"> | $Enums.Sexo;
    raza?: Prisma.StringFilter<"Mascota"> | string;
    obs_importantes?: Prisma.StringFilter<"Mascota"> | string;
    receta?: Prisma.RecetaListRelationFilter;
    historial_visitas?: Prisma.XOR<Prisma.Historial_visitasNullableScalarRelationFilter, Prisma.Historial_visitasWhereInput> | null;
}, "id">;
export type MascotaOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    fecha_nacimiento?: Prisma.SortOrder;
    sexo?: Prisma.SortOrder;
    raza?: Prisma.SortOrder;
    obs_importantes?: Prisma.SortOrder;
    _count?: Prisma.MascotaCountOrderByAggregateInput;
    _avg?: Prisma.MascotaAvgOrderByAggregateInput;
    _max?: Prisma.MascotaMaxOrderByAggregateInput;
    _min?: Prisma.MascotaMinOrderByAggregateInput;
    _sum?: Prisma.MascotaSumOrderByAggregateInput;
};
export type MascotaScalarWhereWithAggregatesInput = {
    AND?: Prisma.MascotaScalarWhereWithAggregatesInput | Prisma.MascotaScalarWhereWithAggregatesInput[];
    OR?: Prisma.MascotaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MascotaScalarWhereWithAggregatesInput | Prisma.MascotaScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Mascota"> | number;
    nombre?: Prisma.StringWithAggregatesFilter<"Mascota"> | string;
    fecha_nacimiento?: Prisma.DateTimeWithAggregatesFilter<"Mascota"> | Date | string;
    sexo?: Prisma.EnumSexoWithAggregatesFilter<"Mascota"> | $Enums.Sexo;
    raza?: Prisma.StringWithAggregatesFilter<"Mascota"> | string;
    obs_importantes?: Prisma.StringWithAggregatesFilter<"Mascota"> | string;
};
export type MascotaCreateInput = {
    nombre: string;
    fecha_nacimiento: Date | string;
    sexo: $Enums.Sexo;
    raza: string;
    obs_importantes: string;
    receta?: Prisma.RecetaCreateNestedManyWithoutMascotaInput;
    historial_visitas?: Prisma.Historial_visitasCreateNestedOneWithoutMascotaInput;
};
export type MascotaUncheckedCreateInput = {
    id?: number;
    nombre: string;
    fecha_nacimiento: Date | string;
    sexo: $Enums.Sexo;
    raza: string;
    obs_importantes: string;
    receta?: Prisma.RecetaUncheckedCreateNestedManyWithoutMascotaInput;
    historial_visitas?: Prisma.Historial_visitasUncheckedCreateNestedOneWithoutMascotaInput;
};
export type MascotaUpdateInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_nacimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sexo?: Prisma.EnumSexoFieldUpdateOperationsInput | $Enums.Sexo;
    raza?: Prisma.StringFieldUpdateOperationsInput | string;
    obs_importantes?: Prisma.StringFieldUpdateOperationsInput | string;
    receta?: Prisma.RecetaUpdateManyWithoutMascotaNestedInput;
    historial_visitas?: Prisma.Historial_visitasUpdateOneWithoutMascotaNestedInput;
};
export type MascotaUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_nacimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sexo?: Prisma.EnumSexoFieldUpdateOperationsInput | $Enums.Sexo;
    raza?: Prisma.StringFieldUpdateOperationsInput | string;
    obs_importantes?: Prisma.StringFieldUpdateOperationsInput | string;
    receta?: Prisma.RecetaUncheckedUpdateManyWithoutMascotaNestedInput;
    historial_visitas?: Prisma.Historial_visitasUncheckedUpdateOneWithoutMascotaNestedInput;
};
export type MascotaCreateManyInput = {
    id?: number;
    nombre: string;
    fecha_nacimiento: Date | string;
    sexo: $Enums.Sexo;
    raza: string;
    obs_importantes: string;
};
export type MascotaUpdateManyMutationInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_nacimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sexo?: Prisma.EnumSexoFieldUpdateOperationsInput | $Enums.Sexo;
    raza?: Prisma.StringFieldUpdateOperationsInput | string;
    obs_importantes?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MascotaUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_nacimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sexo?: Prisma.EnumSexoFieldUpdateOperationsInput | $Enums.Sexo;
    raza?: Prisma.StringFieldUpdateOperationsInput | string;
    obs_importantes?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MascotaCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    fecha_nacimiento?: Prisma.SortOrder;
    sexo?: Prisma.SortOrder;
    raza?: Prisma.SortOrder;
    obs_importantes?: Prisma.SortOrder;
};
export type MascotaAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type MascotaMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    fecha_nacimiento?: Prisma.SortOrder;
    sexo?: Prisma.SortOrder;
    raza?: Prisma.SortOrder;
    obs_importantes?: Prisma.SortOrder;
};
export type MascotaMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    fecha_nacimiento?: Prisma.SortOrder;
    sexo?: Prisma.SortOrder;
    raza?: Prisma.SortOrder;
    obs_importantes?: Prisma.SortOrder;
};
export type MascotaSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type MascotaScalarRelationFilter = {
    is?: Prisma.MascotaWhereInput;
    isNot?: Prisma.MascotaWhereInput;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type EnumSexoFieldUpdateOperationsInput = {
    set?: $Enums.Sexo;
};
export type MascotaCreateNestedOneWithoutRecetaInput = {
    create?: Prisma.XOR<Prisma.MascotaCreateWithoutRecetaInput, Prisma.MascotaUncheckedCreateWithoutRecetaInput>;
    connectOrCreate?: Prisma.MascotaCreateOrConnectWithoutRecetaInput;
    connect?: Prisma.MascotaWhereUniqueInput;
};
export type MascotaUpdateOneRequiredWithoutRecetaNestedInput = {
    create?: Prisma.XOR<Prisma.MascotaCreateWithoutRecetaInput, Prisma.MascotaUncheckedCreateWithoutRecetaInput>;
    connectOrCreate?: Prisma.MascotaCreateOrConnectWithoutRecetaInput;
    upsert?: Prisma.MascotaUpsertWithoutRecetaInput;
    connect?: Prisma.MascotaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MascotaUpdateToOneWithWhereWithoutRecetaInput, Prisma.MascotaUpdateWithoutRecetaInput>, Prisma.MascotaUncheckedUpdateWithoutRecetaInput>;
};
export type MascotaCreateNestedOneWithoutHistorial_visitasInput = {
    create?: Prisma.XOR<Prisma.MascotaCreateWithoutHistorial_visitasInput, Prisma.MascotaUncheckedCreateWithoutHistorial_visitasInput>;
    connectOrCreate?: Prisma.MascotaCreateOrConnectWithoutHistorial_visitasInput;
    connect?: Prisma.MascotaWhereUniqueInput;
};
export type MascotaUpdateOneRequiredWithoutHistorial_visitasNestedInput = {
    create?: Prisma.XOR<Prisma.MascotaCreateWithoutHistorial_visitasInput, Prisma.MascotaUncheckedCreateWithoutHistorial_visitasInput>;
    connectOrCreate?: Prisma.MascotaCreateOrConnectWithoutHistorial_visitasInput;
    upsert?: Prisma.MascotaUpsertWithoutHistorial_visitasInput;
    connect?: Prisma.MascotaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MascotaUpdateToOneWithWhereWithoutHistorial_visitasInput, Prisma.MascotaUpdateWithoutHistorial_visitasInput>, Prisma.MascotaUncheckedUpdateWithoutHistorial_visitasInput>;
};
export type MascotaCreateWithoutRecetaInput = {
    nombre: string;
    fecha_nacimiento: Date | string;
    sexo: $Enums.Sexo;
    raza: string;
    obs_importantes: string;
    historial_visitas?: Prisma.Historial_visitasCreateNestedOneWithoutMascotaInput;
};
export type MascotaUncheckedCreateWithoutRecetaInput = {
    id?: number;
    nombre: string;
    fecha_nacimiento: Date | string;
    sexo: $Enums.Sexo;
    raza: string;
    obs_importantes: string;
    historial_visitas?: Prisma.Historial_visitasUncheckedCreateNestedOneWithoutMascotaInput;
};
export type MascotaCreateOrConnectWithoutRecetaInput = {
    where: Prisma.MascotaWhereUniqueInput;
    create: Prisma.XOR<Prisma.MascotaCreateWithoutRecetaInput, Prisma.MascotaUncheckedCreateWithoutRecetaInput>;
};
export type MascotaUpsertWithoutRecetaInput = {
    update: Prisma.XOR<Prisma.MascotaUpdateWithoutRecetaInput, Prisma.MascotaUncheckedUpdateWithoutRecetaInput>;
    create: Prisma.XOR<Prisma.MascotaCreateWithoutRecetaInput, Prisma.MascotaUncheckedCreateWithoutRecetaInput>;
    where?: Prisma.MascotaWhereInput;
};
export type MascotaUpdateToOneWithWhereWithoutRecetaInput = {
    where?: Prisma.MascotaWhereInput;
    data: Prisma.XOR<Prisma.MascotaUpdateWithoutRecetaInput, Prisma.MascotaUncheckedUpdateWithoutRecetaInput>;
};
export type MascotaUpdateWithoutRecetaInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_nacimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sexo?: Prisma.EnumSexoFieldUpdateOperationsInput | $Enums.Sexo;
    raza?: Prisma.StringFieldUpdateOperationsInput | string;
    obs_importantes?: Prisma.StringFieldUpdateOperationsInput | string;
    historial_visitas?: Prisma.Historial_visitasUpdateOneWithoutMascotaNestedInput;
};
export type MascotaUncheckedUpdateWithoutRecetaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_nacimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sexo?: Prisma.EnumSexoFieldUpdateOperationsInput | $Enums.Sexo;
    raza?: Prisma.StringFieldUpdateOperationsInput | string;
    obs_importantes?: Prisma.StringFieldUpdateOperationsInput | string;
    historial_visitas?: Prisma.Historial_visitasUncheckedUpdateOneWithoutMascotaNestedInput;
};
export type MascotaCreateWithoutHistorial_visitasInput = {
    nombre: string;
    fecha_nacimiento: Date | string;
    sexo: $Enums.Sexo;
    raza: string;
    obs_importantes: string;
    receta?: Prisma.RecetaCreateNestedManyWithoutMascotaInput;
};
export type MascotaUncheckedCreateWithoutHistorial_visitasInput = {
    id?: number;
    nombre: string;
    fecha_nacimiento: Date | string;
    sexo: $Enums.Sexo;
    raza: string;
    obs_importantes: string;
    receta?: Prisma.RecetaUncheckedCreateNestedManyWithoutMascotaInput;
};
export type MascotaCreateOrConnectWithoutHistorial_visitasInput = {
    where: Prisma.MascotaWhereUniqueInput;
    create: Prisma.XOR<Prisma.MascotaCreateWithoutHistorial_visitasInput, Prisma.MascotaUncheckedCreateWithoutHistorial_visitasInput>;
};
export type MascotaUpsertWithoutHistorial_visitasInput = {
    update: Prisma.XOR<Prisma.MascotaUpdateWithoutHistorial_visitasInput, Prisma.MascotaUncheckedUpdateWithoutHistorial_visitasInput>;
    create: Prisma.XOR<Prisma.MascotaCreateWithoutHistorial_visitasInput, Prisma.MascotaUncheckedCreateWithoutHistorial_visitasInput>;
    where?: Prisma.MascotaWhereInput;
};
export type MascotaUpdateToOneWithWhereWithoutHistorial_visitasInput = {
    where?: Prisma.MascotaWhereInput;
    data: Prisma.XOR<Prisma.MascotaUpdateWithoutHistorial_visitasInput, Prisma.MascotaUncheckedUpdateWithoutHistorial_visitasInput>;
};
export type MascotaUpdateWithoutHistorial_visitasInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_nacimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sexo?: Prisma.EnumSexoFieldUpdateOperationsInput | $Enums.Sexo;
    raza?: Prisma.StringFieldUpdateOperationsInput | string;
    obs_importantes?: Prisma.StringFieldUpdateOperationsInput | string;
    receta?: Prisma.RecetaUpdateManyWithoutMascotaNestedInput;
};
export type MascotaUncheckedUpdateWithoutHistorial_visitasInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_nacimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sexo?: Prisma.EnumSexoFieldUpdateOperationsInput | $Enums.Sexo;
    raza?: Prisma.StringFieldUpdateOperationsInput | string;
    obs_importantes?: Prisma.StringFieldUpdateOperationsInput | string;
    receta?: Prisma.RecetaUncheckedUpdateManyWithoutMascotaNestedInput;
};
export type MascotaCountOutputType = {
    receta: number;
};
export type MascotaCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    receta?: boolean | MascotaCountOutputTypeCountRecetaArgs;
};
export type MascotaCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaCountOutputTypeSelect<ExtArgs> | null;
};
export type MascotaCountOutputTypeCountRecetaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecetaWhereInput;
};
export type MascotaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    fecha_nacimiento?: boolean;
    sexo?: boolean;
    raza?: boolean;
    obs_importantes?: boolean;
    receta?: boolean | Prisma.Mascota$recetaArgs<ExtArgs>;
    historial_visitas?: boolean | Prisma.Mascota$historial_visitasArgs<ExtArgs>;
    _count?: boolean | Prisma.MascotaCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mascota"]>;
export type MascotaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    fecha_nacimiento?: boolean;
    sexo?: boolean;
    raza?: boolean;
    obs_importantes?: boolean;
}, ExtArgs["result"]["mascota"]>;
export type MascotaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    fecha_nacimiento?: boolean;
    sexo?: boolean;
    raza?: boolean;
    obs_importantes?: boolean;
}, ExtArgs["result"]["mascota"]>;
export type MascotaSelectScalar = {
    id?: boolean;
    nombre?: boolean;
    fecha_nacimiento?: boolean;
    sexo?: boolean;
    raza?: boolean;
    obs_importantes?: boolean;
};
export type MascotaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nombre" | "fecha_nacimiento" | "sexo" | "raza" | "obs_importantes", ExtArgs["result"]["mascota"]>;
export type MascotaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    receta?: boolean | Prisma.Mascota$recetaArgs<ExtArgs>;
    historial_visitas?: boolean | Prisma.Mascota$historial_visitasArgs<ExtArgs>;
    _count?: boolean | Prisma.MascotaCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MascotaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type MascotaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $MascotaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Mascota";
    objects: {
        receta: Prisma.$RecetaPayload<ExtArgs>[];
        historial_visitas: Prisma.$Historial_visitasPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        nombre: string;
        fecha_nacimiento: Date;
        sexo: $Enums.Sexo;
        raza: string;
        obs_importantes: string;
    }, ExtArgs["result"]["mascota"]>;
    composites: {};
};
export type MascotaGetPayload<S extends boolean | null | undefined | MascotaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MascotaPayload, S>;
export type MascotaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MascotaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MascotaCountAggregateInputType | true;
};
export interface MascotaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Mascota'];
        meta: {
            name: 'Mascota';
        };
    };
    findUnique<T extends MascotaFindUniqueArgs>(args: Prisma.SelectSubset<T, MascotaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MascotaClient<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MascotaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MascotaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MascotaClient<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MascotaFindFirstArgs>(args?: Prisma.SelectSubset<T, MascotaFindFirstArgs<ExtArgs>>): Prisma.Prisma__MascotaClient<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MascotaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MascotaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MascotaClient<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MascotaFindManyArgs>(args?: Prisma.SelectSubset<T, MascotaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MascotaCreateArgs>(args: Prisma.SelectSubset<T, MascotaCreateArgs<ExtArgs>>): Prisma.Prisma__MascotaClient<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MascotaCreateManyArgs>(args?: Prisma.SelectSubset<T, MascotaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MascotaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MascotaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MascotaDeleteArgs>(args: Prisma.SelectSubset<T, MascotaDeleteArgs<ExtArgs>>): Prisma.Prisma__MascotaClient<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MascotaUpdateArgs>(args: Prisma.SelectSubset<T, MascotaUpdateArgs<ExtArgs>>): Prisma.Prisma__MascotaClient<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MascotaDeleteManyArgs>(args?: Prisma.SelectSubset<T, MascotaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MascotaUpdateManyArgs>(args: Prisma.SelectSubset<T, MascotaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MascotaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MascotaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MascotaUpsertArgs>(args: Prisma.SelectSubset<T, MascotaUpsertArgs<ExtArgs>>): Prisma.Prisma__MascotaClient<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MascotaCountArgs>(args?: Prisma.Subset<T, MascotaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MascotaCountAggregateOutputType> : number>;
    aggregate<T extends MascotaAggregateArgs>(args: Prisma.Subset<T, MascotaAggregateArgs>): Prisma.PrismaPromise<GetMascotaAggregateType<T>>;
    groupBy<T extends MascotaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MascotaGroupByArgs['orderBy'];
    } : {
        orderBy?: MascotaGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MascotaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMascotaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MascotaFieldRefs;
}
export interface Prisma__MascotaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    receta<T extends Prisma.Mascota$recetaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Mascota$recetaArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    historial_visitas<T extends Prisma.Mascota$historial_visitasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Mascota$historial_visitasArgs<ExtArgs>>): Prisma.Prisma__Historial_visitasClient<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MascotaFieldRefs {
    readonly id: Prisma.FieldRef<"Mascota", 'Int'>;
    readonly nombre: Prisma.FieldRef<"Mascota", 'String'>;
    readonly fecha_nacimiento: Prisma.FieldRef<"Mascota", 'DateTime'>;
    readonly sexo: Prisma.FieldRef<"Mascota", 'Sexo'>;
    readonly raza: Prisma.FieldRef<"Mascota", 'String'>;
    readonly obs_importantes: Prisma.FieldRef<"Mascota", 'String'>;
}
export type MascotaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelect<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    include?: Prisma.MascotaInclude<ExtArgs> | null;
    where: Prisma.MascotaWhereUniqueInput;
};
export type MascotaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelect<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    include?: Prisma.MascotaInclude<ExtArgs> | null;
    where: Prisma.MascotaWhereUniqueInput;
};
export type MascotaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelect<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    include?: Prisma.MascotaInclude<ExtArgs> | null;
    where?: Prisma.MascotaWhereInput;
    orderBy?: Prisma.MascotaOrderByWithRelationInput | Prisma.MascotaOrderByWithRelationInput[];
    cursor?: Prisma.MascotaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MascotaScalarFieldEnum | Prisma.MascotaScalarFieldEnum[];
};
export type MascotaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelect<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    include?: Prisma.MascotaInclude<ExtArgs> | null;
    where?: Prisma.MascotaWhereInput;
    orderBy?: Prisma.MascotaOrderByWithRelationInput | Prisma.MascotaOrderByWithRelationInput[];
    cursor?: Prisma.MascotaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MascotaScalarFieldEnum | Prisma.MascotaScalarFieldEnum[];
};
export type MascotaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelect<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    include?: Prisma.MascotaInclude<ExtArgs> | null;
    where?: Prisma.MascotaWhereInput;
    orderBy?: Prisma.MascotaOrderByWithRelationInput | Prisma.MascotaOrderByWithRelationInput[];
    cursor?: Prisma.MascotaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MascotaScalarFieldEnum | Prisma.MascotaScalarFieldEnum[];
};
export type MascotaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelect<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    include?: Prisma.MascotaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MascotaCreateInput, Prisma.MascotaUncheckedCreateInput>;
};
export type MascotaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MascotaCreateManyInput | Prisma.MascotaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MascotaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    data: Prisma.MascotaCreateManyInput | Prisma.MascotaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MascotaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelect<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    include?: Prisma.MascotaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MascotaUpdateInput, Prisma.MascotaUncheckedUpdateInput>;
    where: Prisma.MascotaWhereUniqueInput;
};
export type MascotaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MascotaUpdateManyMutationInput, Prisma.MascotaUncheckedUpdateManyInput>;
    where?: Prisma.MascotaWhereInput;
    limit?: number;
};
export type MascotaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MascotaUpdateManyMutationInput, Prisma.MascotaUncheckedUpdateManyInput>;
    where?: Prisma.MascotaWhereInput;
    limit?: number;
};
export type MascotaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelect<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    include?: Prisma.MascotaInclude<ExtArgs> | null;
    where: Prisma.MascotaWhereUniqueInput;
    create: Prisma.XOR<Prisma.MascotaCreateInput, Prisma.MascotaUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MascotaUpdateInput, Prisma.MascotaUncheckedUpdateInput>;
};
export type MascotaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelect<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    include?: Prisma.MascotaInclude<ExtArgs> | null;
    where: Prisma.MascotaWhereUniqueInput;
};
export type MascotaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MascotaWhereInput;
    limit?: number;
};
export type Mascota$recetaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelect<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    include?: Prisma.RecetaInclude<ExtArgs> | null;
    where?: Prisma.RecetaWhereInput;
    orderBy?: Prisma.RecetaOrderByWithRelationInput | Prisma.RecetaOrderByWithRelationInput[];
    cursor?: Prisma.RecetaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RecetaScalarFieldEnum | Prisma.RecetaScalarFieldEnum[];
};
export type Mascota$historial_visitasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelect<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    include?: Prisma.Historial_visitasInclude<ExtArgs> | null;
    where?: Prisma.Historial_visitasWhereInput;
};
export type MascotaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MascotaSelect<ExtArgs> | null;
    omit?: Prisma.MascotaOmit<ExtArgs> | null;
    include?: Prisma.MascotaInclude<ExtArgs> | null;
};
