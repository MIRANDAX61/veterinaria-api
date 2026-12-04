import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type VeterinarioModel = runtime.Types.Result.DefaultSelection<Prisma.$VeterinarioPayload>;
export type AggregateVeterinario = {
    _count: VeterinarioCountAggregateOutputType | null;
    _avg: VeterinarioAvgAggregateOutputType | null;
    _sum: VeterinarioSumAggregateOutputType | null;
    _min: VeterinarioMinAggregateOutputType | null;
    _max: VeterinarioMaxAggregateOutputType | null;
};
export type VeterinarioAvgAggregateOutputType = {
    id: number | null;
};
export type VeterinarioSumAggregateOutputType = {
    id: number | null;
};
export type VeterinarioMinAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    telefono: string | null;
    correo: string | null;
    password: string | null;
    role: $Enums.Role | null;
};
export type VeterinarioMaxAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    telefono: string | null;
    correo: string | null;
    password: string | null;
    role: $Enums.Role | null;
};
export type VeterinarioCountAggregateOutputType = {
    id: number;
    nombre: number;
    telefono: number;
    correo: number;
    password: number;
    role: number;
    _all: number;
};
export type VeterinarioAvgAggregateInputType = {
    id?: true;
};
export type VeterinarioSumAggregateInputType = {
    id?: true;
};
export type VeterinarioMinAggregateInputType = {
    id?: true;
    nombre?: true;
    telefono?: true;
    correo?: true;
    password?: true;
    role?: true;
};
export type VeterinarioMaxAggregateInputType = {
    id?: true;
    nombre?: true;
    telefono?: true;
    correo?: true;
    password?: true;
    role?: true;
};
export type VeterinarioCountAggregateInputType = {
    id?: true;
    nombre?: true;
    telefono?: true;
    correo?: true;
    password?: true;
    role?: true;
    _all?: true;
};
export type VeterinarioAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VeterinarioWhereInput;
    orderBy?: Prisma.VeterinarioOrderByWithRelationInput | Prisma.VeterinarioOrderByWithRelationInput[];
    cursor?: Prisma.VeterinarioWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | VeterinarioCountAggregateInputType;
    _avg?: VeterinarioAvgAggregateInputType;
    _sum?: VeterinarioSumAggregateInputType;
    _min?: VeterinarioMinAggregateInputType;
    _max?: VeterinarioMaxAggregateInputType;
};
export type GetVeterinarioAggregateType<T extends VeterinarioAggregateArgs> = {
    [P in keyof T & keyof AggregateVeterinario]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateVeterinario[P]> : Prisma.GetScalarType<T[P], AggregateVeterinario[P]>;
};
export type VeterinarioGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VeterinarioWhereInput;
    orderBy?: Prisma.VeterinarioOrderByWithAggregationInput | Prisma.VeterinarioOrderByWithAggregationInput[];
    by: Prisma.VeterinarioScalarFieldEnum[] | Prisma.VeterinarioScalarFieldEnum;
    having?: Prisma.VeterinarioScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: VeterinarioCountAggregateInputType | true;
    _avg?: VeterinarioAvgAggregateInputType;
    _sum?: VeterinarioSumAggregateInputType;
    _min?: VeterinarioMinAggregateInputType;
    _max?: VeterinarioMaxAggregateInputType;
};
export type VeterinarioGroupByOutputType = {
    id: number;
    nombre: string;
    telefono: string;
    correo: string;
    password: string;
    role: $Enums.Role;
    _count: VeterinarioCountAggregateOutputType | null;
    _avg: VeterinarioAvgAggregateOutputType | null;
    _sum: VeterinarioSumAggregateOutputType | null;
    _min: VeterinarioMinAggregateOutputType | null;
    _max: VeterinarioMaxAggregateOutputType | null;
};
export type GetVeterinarioGroupByPayload<T extends VeterinarioGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<VeterinarioGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof VeterinarioGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], VeterinarioGroupByOutputType[P]> : Prisma.GetScalarType<T[P], VeterinarioGroupByOutputType[P]>;
}>>;
export type VeterinarioWhereInput = {
    AND?: Prisma.VeterinarioWhereInput | Prisma.VeterinarioWhereInput[];
    OR?: Prisma.VeterinarioWhereInput[];
    NOT?: Prisma.VeterinarioWhereInput | Prisma.VeterinarioWhereInput[];
    id?: Prisma.IntFilter<"Veterinario"> | number;
    nombre?: Prisma.StringFilter<"Veterinario"> | string;
    telefono?: Prisma.StringFilter<"Veterinario"> | string;
    correo?: Prisma.StringFilter<"Veterinario"> | string;
    password?: Prisma.StringFilter<"Veterinario"> | string;
    role?: Prisma.EnumRoleFilter<"Veterinario"> | $Enums.Role;
    historial_visitas?: Prisma.Historial_visitasListRelationFilter;
};
export type VeterinarioOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    telefono?: Prisma.SortOrder;
    correo?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    historial_visitas?: Prisma.Historial_visitasOrderByRelationAggregateInput;
};
export type VeterinarioWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    correo?: string;
    AND?: Prisma.VeterinarioWhereInput | Prisma.VeterinarioWhereInput[];
    OR?: Prisma.VeterinarioWhereInput[];
    NOT?: Prisma.VeterinarioWhereInput | Prisma.VeterinarioWhereInput[];
    nombre?: Prisma.StringFilter<"Veterinario"> | string;
    telefono?: Prisma.StringFilter<"Veterinario"> | string;
    password?: Prisma.StringFilter<"Veterinario"> | string;
    role?: Prisma.EnumRoleFilter<"Veterinario"> | $Enums.Role;
    historial_visitas?: Prisma.Historial_visitasListRelationFilter;
}, "id" | "correo">;
export type VeterinarioOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    telefono?: Prisma.SortOrder;
    correo?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    _count?: Prisma.VeterinarioCountOrderByAggregateInput;
    _avg?: Prisma.VeterinarioAvgOrderByAggregateInput;
    _max?: Prisma.VeterinarioMaxOrderByAggregateInput;
    _min?: Prisma.VeterinarioMinOrderByAggregateInput;
    _sum?: Prisma.VeterinarioSumOrderByAggregateInput;
};
export type VeterinarioScalarWhereWithAggregatesInput = {
    AND?: Prisma.VeterinarioScalarWhereWithAggregatesInput | Prisma.VeterinarioScalarWhereWithAggregatesInput[];
    OR?: Prisma.VeterinarioScalarWhereWithAggregatesInput[];
    NOT?: Prisma.VeterinarioScalarWhereWithAggregatesInput | Prisma.VeterinarioScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Veterinario"> | number;
    nombre?: Prisma.StringWithAggregatesFilter<"Veterinario"> | string;
    telefono?: Prisma.StringWithAggregatesFilter<"Veterinario"> | string;
    correo?: Prisma.StringWithAggregatesFilter<"Veterinario"> | string;
    password?: Prisma.StringWithAggregatesFilter<"Veterinario"> | string;
    role?: Prisma.EnumRoleWithAggregatesFilter<"Veterinario"> | $Enums.Role;
};
export type VeterinarioCreateInput = {
    nombre: string;
    telefono: string;
    correo: string;
    password: string;
    role?: $Enums.Role;
    historial_visitas?: Prisma.Historial_visitasCreateNestedManyWithoutVeterinarioInput;
};
export type VeterinarioUncheckedCreateInput = {
    id?: number;
    nombre: string;
    telefono: string;
    correo: string;
    password: string;
    role?: $Enums.Role;
    historial_visitas?: Prisma.Historial_visitasUncheckedCreateNestedManyWithoutVeterinarioInput;
};
export type VeterinarioUpdateInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    telefono?: Prisma.StringFieldUpdateOperationsInput | string;
    correo?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    historial_visitas?: Prisma.Historial_visitasUpdateManyWithoutVeterinarioNestedInput;
};
export type VeterinarioUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    telefono?: Prisma.StringFieldUpdateOperationsInput | string;
    correo?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    historial_visitas?: Prisma.Historial_visitasUncheckedUpdateManyWithoutVeterinarioNestedInput;
};
export type VeterinarioCreateManyInput = {
    id?: number;
    nombre: string;
    telefono: string;
    correo: string;
    password: string;
    role?: $Enums.Role;
};
export type VeterinarioUpdateManyMutationInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    telefono?: Prisma.StringFieldUpdateOperationsInput | string;
    correo?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
};
export type VeterinarioUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    telefono?: Prisma.StringFieldUpdateOperationsInput | string;
    correo?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
};
export type VeterinarioCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    telefono?: Prisma.SortOrder;
    correo?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
};
export type VeterinarioAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type VeterinarioMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    telefono?: Prisma.SortOrder;
    correo?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
};
export type VeterinarioMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    telefono?: Prisma.SortOrder;
    correo?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
};
export type VeterinarioSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type VeterinarioScalarRelationFilter = {
    is?: Prisma.VeterinarioWhereInput;
    isNot?: Prisma.VeterinarioWhereInput;
};
export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role;
};
export type VeterinarioCreateNestedOneWithoutHistorial_visitasInput = {
    create?: Prisma.XOR<Prisma.VeterinarioCreateWithoutHistorial_visitasInput, Prisma.VeterinarioUncheckedCreateWithoutHistorial_visitasInput>;
    connectOrCreate?: Prisma.VeterinarioCreateOrConnectWithoutHistorial_visitasInput;
    connect?: Prisma.VeterinarioWhereUniqueInput;
};
export type VeterinarioUpdateOneRequiredWithoutHistorial_visitasNestedInput = {
    create?: Prisma.XOR<Prisma.VeterinarioCreateWithoutHistorial_visitasInput, Prisma.VeterinarioUncheckedCreateWithoutHistorial_visitasInput>;
    connectOrCreate?: Prisma.VeterinarioCreateOrConnectWithoutHistorial_visitasInput;
    upsert?: Prisma.VeterinarioUpsertWithoutHistorial_visitasInput;
    connect?: Prisma.VeterinarioWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.VeterinarioUpdateToOneWithWhereWithoutHistorial_visitasInput, Prisma.VeterinarioUpdateWithoutHistorial_visitasInput>, Prisma.VeterinarioUncheckedUpdateWithoutHistorial_visitasInput>;
};
export type VeterinarioCreateWithoutHistorial_visitasInput = {
    nombre: string;
    telefono: string;
    correo: string;
    password: string;
    role?: $Enums.Role;
};
export type VeterinarioUncheckedCreateWithoutHistorial_visitasInput = {
    id?: number;
    nombre: string;
    telefono: string;
    correo: string;
    password: string;
    role?: $Enums.Role;
};
export type VeterinarioCreateOrConnectWithoutHistorial_visitasInput = {
    where: Prisma.VeterinarioWhereUniqueInput;
    create: Prisma.XOR<Prisma.VeterinarioCreateWithoutHistorial_visitasInput, Prisma.VeterinarioUncheckedCreateWithoutHistorial_visitasInput>;
};
export type VeterinarioUpsertWithoutHistorial_visitasInput = {
    update: Prisma.XOR<Prisma.VeterinarioUpdateWithoutHistorial_visitasInput, Prisma.VeterinarioUncheckedUpdateWithoutHistorial_visitasInput>;
    create: Prisma.XOR<Prisma.VeterinarioCreateWithoutHistorial_visitasInput, Prisma.VeterinarioUncheckedCreateWithoutHistorial_visitasInput>;
    where?: Prisma.VeterinarioWhereInput;
};
export type VeterinarioUpdateToOneWithWhereWithoutHistorial_visitasInput = {
    where?: Prisma.VeterinarioWhereInput;
    data: Prisma.XOR<Prisma.VeterinarioUpdateWithoutHistorial_visitasInput, Prisma.VeterinarioUncheckedUpdateWithoutHistorial_visitasInput>;
};
export type VeterinarioUpdateWithoutHistorial_visitasInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    telefono?: Prisma.StringFieldUpdateOperationsInput | string;
    correo?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
};
export type VeterinarioUncheckedUpdateWithoutHistorial_visitasInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    telefono?: Prisma.StringFieldUpdateOperationsInput | string;
    correo?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
};
export type VeterinarioCountOutputType = {
    historial_visitas: number;
};
export type VeterinarioCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    historial_visitas?: boolean | VeterinarioCountOutputTypeCountHistorial_visitasArgs;
};
export type VeterinarioCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioCountOutputTypeSelect<ExtArgs> | null;
};
export type VeterinarioCountOutputTypeCountHistorial_visitasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.Historial_visitasWhereInput;
};
export type VeterinarioSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    telefono?: boolean;
    correo?: boolean;
    password?: boolean;
    role?: boolean;
    historial_visitas?: boolean | Prisma.Veterinario$historial_visitasArgs<ExtArgs>;
    _count?: boolean | Prisma.VeterinarioCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["veterinario"]>;
export type VeterinarioSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    telefono?: boolean;
    correo?: boolean;
    password?: boolean;
    role?: boolean;
}, ExtArgs["result"]["veterinario"]>;
export type VeterinarioSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    telefono?: boolean;
    correo?: boolean;
    password?: boolean;
    role?: boolean;
}, ExtArgs["result"]["veterinario"]>;
export type VeterinarioSelectScalar = {
    id?: boolean;
    nombre?: boolean;
    telefono?: boolean;
    correo?: boolean;
    password?: boolean;
    role?: boolean;
};
export type VeterinarioOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nombre" | "telefono" | "correo" | "password" | "role", ExtArgs["result"]["veterinario"]>;
export type VeterinarioInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    historial_visitas?: boolean | Prisma.Veterinario$historial_visitasArgs<ExtArgs>;
    _count?: boolean | Prisma.VeterinarioCountOutputTypeDefaultArgs<ExtArgs>;
};
export type VeterinarioIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type VeterinarioIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $VeterinarioPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Veterinario";
    objects: {
        historial_visitas: Prisma.$Historial_visitasPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        nombre: string;
        telefono: string;
        correo: string;
        password: string;
        role: $Enums.Role;
    }, ExtArgs["result"]["veterinario"]>;
    composites: {};
};
export type VeterinarioGetPayload<S extends boolean | null | undefined | VeterinarioDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload, S>;
export type VeterinarioCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<VeterinarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: VeterinarioCountAggregateInputType | true;
};
export interface VeterinarioDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Veterinario'];
        meta: {
            name: 'Veterinario';
        };
    };
    findUnique<T extends VeterinarioFindUniqueArgs>(args: Prisma.SelectSubset<T, VeterinarioFindUniqueArgs<ExtArgs>>): Prisma.Prisma__VeterinarioClient<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends VeterinarioFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, VeterinarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__VeterinarioClient<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends VeterinarioFindFirstArgs>(args?: Prisma.SelectSubset<T, VeterinarioFindFirstArgs<ExtArgs>>): Prisma.Prisma__VeterinarioClient<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends VeterinarioFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, VeterinarioFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__VeterinarioClient<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends VeterinarioFindManyArgs>(args?: Prisma.SelectSubset<T, VeterinarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends VeterinarioCreateArgs>(args: Prisma.SelectSubset<T, VeterinarioCreateArgs<ExtArgs>>): Prisma.Prisma__VeterinarioClient<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends VeterinarioCreateManyArgs>(args?: Prisma.SelectSubset<T, VeterinarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends VeterinarioCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, VeterinarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends VeterinarioDeleteArgs>(args: Prisma.SelectSubset<T, VeterinarioDeleteArgs<ExtArgs>>): Prisma.Prisma__VeterinarioClient<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends VeterinarioUpdateArgs>(args: Prisma.SelectSubset<T, VeterinarioUpdateArgs<ExtArgs>>): Prisma.Prisma__VeterinarioClient<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends VeterinarioDeleteManyArgs>(args?: Prisma.SelectSubset<T, VeterinarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends VeterinarioUpdateManyArgs>(args: Prisma.SelectSubset<T, VeterinarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends VeterinarioUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, VeterinarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends VeterinarioUpsertArgs>(args: Prisma.SelectSubset<T, VeterinarioUpsertArgs<ExtArgs>>): Prisma.Prisma__VeterinarioClient<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends VeterinarioCountArgs>(args?: Prisma.Subset<T, VeterinarioCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], VeterinarioCountAggregateOutputType> : number>;
    aggregate<T extends VeterinarioAggregateArgs>(args: Prisma.Subset<T, VeterinarioAggregateArgs>): Prisma.PrismaPromise<GetVeterinarioAggregateType<T>>;
    groupBy<T extends VeterinarioGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: VeterinarioGroupByArgs['orderBy'];
    } : {
        orderBy?: VeterinarioGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, VeterinarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVeterinarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: VeterinarioFieldRefs;
}
export interface Prisma__VeterinarioClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    historial_visitas<T extends Prisma.Veterinario$historial_visitasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Veterinario$historial_visitasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface VeterinarioFieldRefs {
    readonly id: Prisma.FieldRef<"Veterinario", 'Int'>;
    readonly nombre: Prisma.FieldRef<"Veterinario", 'String'>;
    readonly telefono: Prisma.FieldRef<"Veterinario", 'String'>;
    readonly correo: Prisma.FieldRef<"Veterinario", 'String'>;
    readonly password: Prisma.FieldRef<"Veterinario", 'String'>;
    readonly role: Prisma.FieldRef<"Veterinario", 'Role'>;
}
export type VeterinarioFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelect<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    include?: Prisma.VeterinarioInclude<ExtArgs> | null;
    where: Prisma.VeterinarioWhereUniqueInput;
};
export type VeterinarioFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelect<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    include?: Prisma.VeterinarioInclude<ExtArgs> | null;
    where: Prisma.VeterinarioWhereUniqueInput;
};
export type VeterinarioFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelect<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    include?: Prisma.VeterinarioInclude<ExtArgs> | null;
    where?: Prisma.VeterinarioWhereInput;
    orderBy?: Prisma.VeterinarioOrderByWithRelationInput | Prisma.VeterinarioOrderByWithRelationInput[];
    cursor?: Prisma.VeterinarioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VeterinarioScalarFieldEnum | Prisma.VeterinarioScalarFieldEnum[];
};
export type VeterinarioFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelect<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    include?: Prisma.VeterinarioInclude<ExtArgs> | null;
    where?: Prisma.VeterinarioWhereInput;
    orderBy?: Prisma.VeterinarioOrderByWithRelationInput | Prisma.VeterinarioOrderByWithRelationInput[];
    cursor?: Prisma.VeterinarioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VeterinarioScalarFieldEnum | Prisma.VeterinarioScalarFieldEnum[];
};
export type VeterinarioFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelect<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    include?: Prisma.VeterinarioInclude<ExtArgs> | null;
    where?: Prisma.VeterinarioWhereInput;
    orderBy?: Prisma.VeterinarioOrderByWithRelationInput | Prisma.VeterinarioOrderByWithRelationInput[];
    cursor?: Prisma.VeterinarioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VeterinarioScalarFieldEnum | Prisma.VeterinarioScalarFieldEnum[];
};
export type VeterinarioCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelect<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    include?: Prisma.VeterinarioInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.VeterinarioCreateInput, Prisma.VeterinarioUncheckedCreateInput>;
};
export type VeterinarioCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.VeterinarioCreateManyInput | Prisma.VeterinarioCreateManyInput[];
    skipDuplicates?: boolean;
};
export type VeterinarioCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    data: Prisma.VeterinarioCreateManyInput | Prisma.VeterinarioCreateManyInput[];
    skipDuplicates?: boolean;
};
export type VeterinarioUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelect<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    include?: Prisma.VeterinarioInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.VeterinarioUpdateInput, Prisma.VeterinarioUncheckedUpdateInput>;
    where: Prisma.VeterinarioWhereUniqueInput;
};
export type VeterinarioUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.VeterinarioUpdateManyMutationInput, Prisma.VeterinarioUncheckedUpdateManyInput>;
    where?: Prisma.VeterinarioWhereInput;
    limit?: number;
};
export type VeterinarioUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.VeterinarioUpdateManyMutationInput, Prisma.VeterinarioUncheckedUpdateManyInput>;
    where?: Prisma.VeterinarioWhereInput;
    limit?: number;
};
export type VeterinarioUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelect<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    include?: Prisma.VeterinarioInclude<ExtArgs> | null;
    where: Prisma.VeterinarioWhereUniqueInput;
    create: Prisma.XOR<Prisma.VeterinarioCreateInput, Prisma.VeterinarioUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.VeterinarioUpdateInput, Prisma.VeterinarioUncheckedUpdateInput>;
};
export type VeterinarioDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelect<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    include?: Prisma.VeterinarioInclude<ExtArgs> | null;
    where: Prisma.VeterinarioWhereUniqueInput;
};
export type VeterinarioDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VeterinarioWhereInput;
    limit?: number;
};
export type Veterinario$historial_visitasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelect<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    include?: Prisma.Historial_visitasInclude<ExtArgs> | null;
    where?: Prisma.Historial_visitasWhereInput;
    orderBy?: Prisma.Historial_visitasOrderByWithRelationInput | Prisma.Historial_visitasOrderByWithRelationInput[];
    cursor?: Prisma.Historial_visitasWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Historial_visitasScalarFieldEnum | Prisma.Historial_visitasScalarFieldEnum[];
};
export type VeterinarioDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VeterinarioSelect<ExtArgs> | null;
    omit?: Prisma.VeterinarioOmit<ExtArgs> | null;
    include?: Prisma.VeterinarioInclude<ExtArgs> | null;
};
