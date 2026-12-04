import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MedicamentoModel = runtime.Types.Result.DefaultSelection<Prisma.$MedicamentoPayload>;
export type AggregateMedicamento = {
    _count: MedicamentoCountAggregateOutputType | null;
    _avg: MedicamentoAvgAggregateOutputType | null;
    _sum: MedicamentoSumAggregateOutputType | null;
    _min: MedicamentoMinAggregateOutputType | null;
    _max: MedicamentoMaxAggregateOutputType | null;
};
export type MedicamentoAvgAggregateOutputType = {
    id: number | null;
};
export type MedicamentoSumAggregateOutputType = {
    id: number | null;
};
export type MedicamentoMinAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    fecha_vencimiento: Date | null;
    marca: string | null;
    lote: string | null;
};
export type MedicamentoMaxAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    fecha_vencimiento: Date | null;
    marca: string | null;
    lote: string | null;
};
export type MedicamentoCountAggregateOutputType = {
    id: number;
    nombre: number;
    fecha_vencimiento: number;
    marca: number;
    lote: number;
    _all: number;
};
export type MedicamentoAvgAggregateInputType = {
    id?: true;
};
export type MedicamentoSumAggregateInputType = {
    id?: true;
};
export type MedicamentoMinAggregateInputType = {
    id?: true;
    nombre?: true;
    fecha_vencimiento?: true;
    marca?: true;
    lote?: true;
};
export type MedicamentoMaxAggregateInputType = {
    id?: true;
    nombre?: true;
    fecha_vencimiento?: true;
    marca?: true;
    lote?: true;
};
export type MedicamentoCountAggregateInputType = {
    id?: true;
    nombre?: true;
    fecha_vencimiento?: true;
    marca?: true;
    lote?: true;
    _all?: true;
};
export type MedicamentoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MedicamentoWhereInput;
    orderBy?: Prisma.MedicamentoOrderByWithRelationInput | Prisma.MedicamentoOrderByWithRelationInput[];
    cursor?: Prisma.MedicamentoWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MedicamentoCountAggregateInputType;
    _avg?: MedicamentoAvgAggregateInputType;
    _sum?: MedicamentoSumAggregateInputType;
    _min?: MedicamentoMinAggregateInputType;
    _max?: MedicamentoMaxAggregateInputType;
};
export type GetMedicamentoAggregateType<T extends MedicamentoAggregateArgs> = {
    [P in keyof T & keyof AggregateMedicamento]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMedicamento[P]> : Prisma.GetScalarType<T[P], AggregateMedicamento[P]>;
};
export type MedicamentoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MedicamentoWhereInput;
    orderBy?: Prisma.MedicamentoOrderByWithAggregationInput | Prisma.MedicamentoOrderByWithAggregationInput[];
    by: Prisma.MedicamentoScalarFieldEnum[] | Prisma.MedicamentoScalarFieldEnum;
    having?: Prisma.MedicamentoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MedicamentoCountAggregateInputType | true;
    _avg?: MedicamentoAvgAggregateInputType;
    _sum?: MedicamentoSumAggregateInputType;
    _min?: MedicamentoMinAggregateInputType;
    _max?: MedicamentoMaxAggregateInputType;
};
export type MedicamentoGroupByOutputType = {
    id: number;
    nombre: string;
    fecha_vencimiento: Date;
    marca: string;
    lote: string;
    _count: MedicamentoCountAggregateOutputType | null;
    _avg: MedicamentoAvgAggregateOutputType | null;
    _sum: MedicamentoSumAggregateOutputType | null;
    _min: MedicamentoMinAggregateOutputType | null;
    _max: MedicamentoMaxAggregateOutputType | null;
};
export type GetMedicamentoGroupByPayload<T extends MedicamentoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MedicamentoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MedicamentoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MedicamentoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MedicamentoGroupByOutputType[P]>;
}>>;
export type MedicamentoWhereInput = {
    AND?: Prisma.MedicamentoWhereInput | Prisma.MedicamentoWhereInput[];
    OR?: Prisma.MedicamentoWhereInput[];
    NOT?: Prisma.MedicamentoWhereInput | Prisma.MedicamentoWhereInput[];
    id?: Prisma.IntFilter<"Medicamento"> | number;
    nombre?: Prisma.StringFilter<"Medicamento"> | string;
    fecha_vencimiento?: Prisma.DateTimeFilter<"Medicamento"> | Date | string;
    marca?: Prisma.StringFilter<"Medicamento"> | string;
    lote?: Prisma.StringFilter<"Medicamento"> | string;
    receta?: Prisma.RecetaListRelationFilter;
};
export type MedicamentoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    fecha_vencimiento?: Prisma.SortOrder;
    marca?: Prisma.SortOrder;
    lote?: Prisma.SortOrder;
    receta?: Prisma.RecetaOrderByRelationAggregateInput;
};
export type MedicamentoWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.MedicamentoWhereInput | Prisma.MedicamentoWhereInput[];
    OR?: Prisma.MedicamentoWhereInput[];
    NOT?: Prisma.MedicamentoWhereInput | Prisma.MedicamentoWhereInput[];
    nombre?: Prisma.StringFilter<"Medicamento"> | string;
    fecha_vencimiento?: Prisma.DateTimeFilter<"Medicamento"> | Date | string;
    marca?: Prisma.StringFilter<"Medicamento"> | string;
    lote?: Prisma.StringFilter<"Medicamento"> | string;
    receta?: Prisma.RecetaListRelationFilter;
}, "id">;
export type MedicamentoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    fecha_vencimiento?: Prisma.SortOrder;
    marca?: Prisma.SortOrder;
    lote?: Prisma.SortOrder;
    _count?: Prisma.MedicamentoCountOrderByAggregateInput;
    _avg?: Prisma.MedicamentoAvgOrderByAggregateInput;
    _max?: Prisma.MedicamentoMaxOrderByAggregateInput;
    _min?: Prisma.MedicamentoMinOrderByAggregateInput;
    _sum?: Prisma.MedicamentoSumOrderByAggregateInput;
};
export type MedicamentoScalarWhereWithAggregatesInput = {
    AND?: Prisma.MedicamentoScalarWhereWithAggregatesInput | Prisma.MedicamentoScalarWhereWithAggregatesInput[];
    OR?: Prisma.MedicamentoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MedicamentoScalarWhereWithAggregatesInput | Prisma.MedicamentoScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Medicamento"> | number;
    nombre?: Prisma.StringWithAggregatesFilter<"Medicamento"> | string;
    fecha_vencimiento?: Prisma.DateTimeWithAggregatesFilter<"Medicamento"> | Date | string;
    marca?: Prisma.StringWithAggregatesFilter<"Medicamento"> | string;
    lote?: Prisma.StringWithAggregatesFilter<"Medicamento"> | string;
};
export type MedicamentoCreateInput = {
    nombre: string;
    fecha_vencimiento: Date | string;
    marca: string;
    lote: string;
    receta?: Prisma.RecetaCreateNestedManyWithoutMedicamentoInput;
};
export type MedicamentoUncheckedCreateInput = {
    id?: number;
    nombre: string;
    fecha_vencimiento: Date | string;
    marca: string;
    lote: string;
    receta?: Prisma.RecetaUncheckedCreateNestedManyWithoutMedicamentoInput;
};
export type MedicamentoUpdateInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_vencimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    marca?: Prisma.StringFieldUpdateOperationsInput | string;
    lote?: Prisma.StringFieldUpdateOperationsInput | string;
    receta?: Prisma.RecetaUpdateManyWithoutMedicamentoNestedInput;
};
export type MedicamentoUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_vencimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    marca?: Prisma.StringFieldUpdateOperationsInput | string;
    lote?: Prisma.StringFieldUpdateOperationsInput | string;
    receta?: Prisma.RecetaUncheckedUpdateManyWithoutMedicamentoNestedInput;
};
export type MedicamentoCreateManyInput = {
    id?: number;
    nombre: string;
    fecha_vencimiento: Date | string;
    marca: string;
    lote: string;
};
export type MedicamentoUpdateManyMutationInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_vencimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    marca?: Prisma.StringFieldUpdateOperationsInput | string;
    lote?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MedicamentoUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_vencimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    marca?: Prisma.StringFieldUpdateOperationsInput | string;
    lote?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MedicamentoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    fecha_vencimiento?: Prisma.SortOrder;
    marca?: Prisma.SortOrder;
    lote?: Prisma.SortOrder;
};
export type MedicamentoAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type MedicamentoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    fecha_vencimiento?: Prisma.SortOrder;
    marca?: Prisma.SortOrder;
    lote?: Prisma.SortOrder;
};
export type MedicamentoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    fecha_vencimiento?: Prisma.SortOrder;
    marca?: Prisma.SortOrder;
    lote?: Prisma.SortOrder;
};
export type MedicamentoSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type MedicamentoScalarRelationFilter = {
    is?: Prisma.MedicamentoWhereInput;
    isNot?: Prisma.MedicamentoWhereInput;
};
export type MedicamentoCreateNestedOneWithoutRecetaInput = {
    create?: Prisma.XOR<Prisma.MedicamentoCreateWithoutRecetaInput, Prisma.MedicamentoUncheckedCreateWithoutRecetaInput>;
    connectOrCreate?: Prisma.MedicamentoCreateOrConnectWithoutRecetaInput;
    connect?: Prisma.MedicamentoWhereUniqueInput;
};
export type MedicamentoUpdateOneRequiredWithoutRecetaNestedInput = {
    create?: Prisma.XOR<Prisma.MedicamentoCreateWithoutRecetaInput, Prisma.MedicamentoUncheckedCreateWithoutRecetaInput>;
    connectOrCreate?: Prisma.MedicamentoCreateOrConnectWithoutRecetaInput;
    upsert?: Prisma.MedicamentoUpsertWithoutRecetaInput;
    connect?: Prisma.MedicamentoWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MedicamentoUpdateToOneWithWhereWithoutRecetaInput, Prisma.MedicamentoUpdateWithoutRecetaInput>, Prisma.MedicamentoUncheckedUpdateWithoutRecetaInput>;
};
export type MedicamentoCreateWithoutRecetaInput = {
    nombre: string;
    fecha_vencimiento: Date | string;
    marca: string;
    lote: string;
};
export type MedicamentoUncheckedCreateWithoutRecetaInput = {
    id?: number;
    nombre: string;
    fecha_vencimiento: Date | string;
    marca: string;
    lote: string;
};
export type MedicamentoCreateOrConnectWithoutRecetaInput = {
    where: Prisma.MedicamentoWhereUniqueInput;
    create: Prisma.XOR<Prisma.MedicamentoCreateWithoutRecetaInput, Prisma.MedicamentoUncheckedCreateWithoutRecetaInput>;
};
export type MedicamentoUpsertWithoutRecetaInput = {
    update: Prisma.XOR<Prisma.MedicamentoUpdateWithoutRecetaInput, Prisma.MedicamentoUncheckedUpdateWithoutRecetaInput>;
    create: Prisma.XOR<Prisma.MedicamentoCreateWithoutRecetaInput, Prisma.MedicamentoUncheckedCreateWithoutRecetaInput>;
    where?: Prisma.MedicamentoWhereInput;
};
export type MedicamentoUpdateToOneWithWhereWithoutRecetaInput = {
    where?: Prisma.MedicamentoWhereInput;
    data: Prisma.XOR<Prisma.MedicamentoUpdateWithoutRecetaInput, Prisma.MedicamentoUncheckedUpdateWithoutRecetaInput>;
};
export type MedicamentoUpdateWithoutRecetaInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_vencimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    marca?: Prisma.StringFieldUpdateOperationsInput | string;
    lote?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MedicamentoUncheckedUpdateWithoutRecetaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha_vencimiento?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    marca?: Prisma.StringFieldUpdateOperationsInput | string;
    lote?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MedicamentoCountOutputType = {
    receta: number;
};
export type MedicamentoCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    receta?: boolean | MedicamentoCountOutputTypeCountRecetaArgs;
};
export type MedicamentoCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoCountOutputTypeSelect<ExtArgs> | null;
};
export type MedicamentoCountOutputTypeCountRecetaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecetaWhereInput;
};
export type MedicamentoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    fecha_vencimiento?: boolean;
    marca?: boolean;
    lote?: boolean;
    receta?: boolean | Prisma.Medicamento$recetaArgs<ExtArgs>;
    _count?: boolean | Prisma.MedicamentoCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["medicamento"]>;
export type MedicamentoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    fecha_vencimiento?: boolean;
    marca?: boolean;
    lote?: boolean;
}, ExtArgs["result"]["medicamento"]>;
export type MedicamentoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    fecha_vencimiento?: boolean;
    marca?: boolean;
    lote?: boolean;
}, ExtArgs["result"]["medicamento"]>;
export type MedicamentoSelectScalar = {
    id?: boolean;
    nombre?: boolean;
    fecha_vencimiento?: boolean;
    marca?: boolean;
    lote?: boolean;
};
export type MedicamentoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nombre" | "fecha_vencimiento" | "marca" | "lote", ExtArgs["result"]["medicamento"]>;
export type MedicamentoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    receta?: boolean | Prisma.Medicamento$recetaArgs<ExtArgs>;
    _count?: boolean | Prisma.MedicamentoCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MedicamentoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type MedicamentoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $MedicamentoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Medicamento";
    objects: {
        receta: Prisma.$RecetaPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        nombre: string;
        fecha_vencimiento: Date;
        marca: string;
        lote: string;
    }, ExtArgs["result"]["medicamento"]>;
    composites: {};
};
export type MedicamentoGetPayload<S extends boolean | null | undefined | MedicamentoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload, S>;
export type MedicamentoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MedicamentoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MedicamentoCountAggregateInputType | true;
};
export interface MedicamentoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Medicamento'];
        meta: {
            name: 'Medicamento';
        };
    };
    findUnique<T extends MedicamentoFindUniqueArgs>(args: Prisma.SelectSubset<T, MedicamentoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MedicamentoClient<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MedicamentoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MedicamentoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MedicamentoClient<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MedicamentoFindFirstArgs>(args?: Prisma.SelectSubset<T, MedicamentoFindFirstArgs<ExtArgs>>): Prisma.Prisma__MedicamentoClient<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MedicamentoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MedicamentoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MedicamentoClient<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MedicamentoFindManyArgs>(args?: Prisma.SelectSubset<T, MedicamentoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MedicamentoCreateArgs>(args: Prisma.SelectSubset<T, MedicamentoCreateArgs<ExtArgs>>): Prisma.Prisma__MedicamentoClient<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MedicamentoCreateManyArgs>(args?: Prisma.SelectSubset<T, MedicamentoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MedicamentoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MedicamentoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MedicamentoDeleteArgs>(args: Prisma.SelectSubset<T, MedicamentoDeleteArgs<ExtArgs>>): Prisma.Prisma__MedicamentoClient<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MedicamentoUpdateArgs>(args: Prisma.SelectSubset<T, MedicamentoUpdateArgs<ExtArgs>>): Prisma.Prisma__MedicamentoClient<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MedicamentoDeleteManyArgs>(args?: Prisma.SelectSubset<T, MedicamentoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MedicamentoUpdateManyArgs>(args: Prisma.SelectSubset<T, MedicamentoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MedicamentoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MedicamentoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MedicamentoUpsertArgs>(args: Prisma.SelectSubset<T, MedicamentoUpsertArgs<ExtArgs>>): Prisma.Prisma__MedicamentoClient<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MedicamentoCountArgs>(args?: Prisma.Subset<T, MedicamentoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MedicamentoCountAggregateOutputType> : number>;
    aggregate<T extends MedicamentoAggregateArgs>(args: Prisma.Subset<T, MedicamentoAggregateArgs>): Prisma.PrismaPromise<GetMedicamentoAggregateType<T>>;
    groupBy<T extends MedicamentoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MedicamentoGroupByArgs['orderBy'];
    } : {
        orderBy?: MedicamentoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MedicamentoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMedicamentoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MedicamentoFieldRefs;
}
export interface Prisma__MedicamentoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    receta<T extends Prisma.Medicamento$recetaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Medicamento$recetaArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MedicamentoFieldRefs {
    readonly id: Prisma.FieldRef<"Medicamento", 'Int'>;
    readonly nombre: Prisma.FieldRef<"Medicamento", 'String'>;
    readonly fecha_vencimiento: Prisma.FieldRef<"Medicamento", 'DateTime'>;
    readonly marca: Prisma.FieldRef<"Medicamento", 'String'>;
    readonly lote: Prisma.FieldRef<"Medicamento", 'String'>;
}
export type MedicamentoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelect<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    include?: Prisma.MedicamentoInclude<ExtArgs> | null;
    where: Prisma.MedicamentoWhereUniqueInput;
};
export type MedicamentoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelect<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    include?: Prisma.MedicamentoInclude<ExtArgs> | null;
    where: Prisma.MedicamentoWhereUniqueInput;
};
export type MedicamentoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelect<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    include?: Prisma.MedicamentoInclude<ExtArgs> | null;
    where?: Prisma.MedicamentoWhereInput;
    orderBy?: Prisma.MedicamentoOrderByWithRelationInput | Prisma.MedicamentoOrderByWithRelationInput[];
    cursor?: Prisma.MedicamentoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MedicamentoScalarFieldEnum | Prisma.MedicamentoScalarFieldEnum[];
};
export type MedicamentoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelect<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    include?: Prisma.MedicamentoInclude<ExtArgs> | null;
    where?: Prisma.MedicamentoWhereInput;
    orderBy?: Prisma.MedicamentoOrderByWithRelationInput | Prisma.MedicamentoOrderByWithRelationInput[];
    cursor?: Prisma.MedicamentoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MedicamentoScalarFieldEnum | Prisma.MedicamentoScalarFieldEnum[];
};
export type MedicamentoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelect<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    include?: Prisma.MedicamentoInclude<ExtArgs> | null;
    where?: Prisma.MedicamentoWhereInput;
    orderBy?: Prisma.MedicamentoOrderByWithRelationInput | Prisma.MedicamentoOrderByWithRelationInput[];
    cursor?: Prisma.MedicamentoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MedicamentoScalarFieldEnum | Prisma.MedicamentoScalarFieldEnum[];
};
export type MedicamentoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelect<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    include?: Prisma.MedicamentoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MedicamentoCreateInput, Prisma.MedicamentoUncheckedCreateInput>;
};
export type MedicamentoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MedicamentoCreateManyInput | Prisma.MedicamentoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MedicamentoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    data: Prisma.MedicamentoCreateManyInput | Prisma.MedicamentoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MedicamentoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelect<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    include?: Prisma.MedicamentoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MedicamentoUpdateInput, Prisma.MedicamentoUncheckedUpdateInput>;
    where: Prisma.MedicamentoWhereUniqueInput;
};
export type MedicamentoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MedicamentoUpdateManyMutationInput, Prisma.MedicamentoUncheckedUpdateManyInput>;
    where?: Prisma.MedicamentoWhereInput;
    limit?: number;
};
export type MedicamentoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MedicamentoUpdateManyMutationInput, Prisma.MedicamentoUncheckedUpdateManyInput>;
    where?: Prisma.MedicamentoWhereInput;
    limit?: number;
};
export type MedicamentoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelect<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    include?: Prisma.MedicamentoInclude<ExtArgs> | null;
    where: Prisma.MedicamentoWhereUniqueInput;
    create: Prisma.XOR<Prisma.MedicamentoCreateInput, Prisma.MedicamentoUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MedicamentoUpdateInput, Prisma.MedicamentoUncheckedUpdateInput>;
};
export type MedicamentoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelect<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    include?: Prisma.MedicamentoInclude<ExtArgs> | null;
    where: Prisma.MedicamentoWhereUniqueInput;
};
export type MedicamentoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MedicamentoWhereInput;
    limit?: number;
};
export type Medicamento$recetaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MedicamentoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MedicamentoSelect<ExtArgs> | null;
    omit?: Prisma.MedicamentoOmit<ExtArgs> | null;
    include?: Prisma.MedicamentoInclude<ExtArgs> | null;
};
