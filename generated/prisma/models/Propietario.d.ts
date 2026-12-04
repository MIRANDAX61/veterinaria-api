import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PropietarioModel = runtime.Types.Result.DefaultSelection<Prisma.$PropietarioPayload>;
export type AggregatePropietario = {
    _count: PropietarioCountAggregateOutputType | null;
    _avg: PropietarioAvgAggregateOutputType | null;
    _sum: PropietarioSumAggregateOutputType | null;
    _min: PropietarioMinAggregateOutputType | null;
    _max: PropietarioMaxAggregateOutputType | null;
};
export type PropietarioAvgAggregateOutputType = {
    id: number | null;
};
export type PropietarioSumAggregateOutputType = {
    id: number | null;
};
export type PropietarioMinAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    telefono: string | null;
    correo: string | null;
};
export type PropietarioMaxAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    telefono: string | null;
    correo: string | null;
};
export type PropietarioCountAggregateOutputType = {
    id: number;
    nombre: number;
    telefono: number;
    correo: number;
    _all: number;
};
export type PropietarioAvgAggregateInputType = {
    id?: true;
};
export type PropietarioSumAggregateInputType = {
    id?: true;
};
export type PropietarioMinAggregateInputType = {
    id?: true;
    nombre?: true;
    telefono?: true;
    correo?: true;
};
export type PropietarioMaxAggregateInputType = {
    id?: true;
    nombre?: true;
    telefono?: true;
    correo?: true;
};
export type PropietarioCountAggregateInputType = {
    id?: true;
    nombre?: true;
    telefono?: true;
    correo?: true;
    _all?: true;
};
export type PropietarioAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PropietarioWhereInput;
    orderBy?: Prisma.PropietarioOrderByWithRelationInput | Prisma.PropietarioOrderByWithRelationInput[];
    cursor?: Prisma.PropietarioWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PropietarioCountAggregateInputType;
    _avg?: PropietarioAvgAggregateInputType;
    _sum?: PropietarioSumAggregateInputType;
    _min?: PropietarioMinAggregateInputType;
    _max?: PropietarioMaxAggregateInputType;
};
export type GetPropietarioAggregateType<T extends PropietarioAggregateArgs> = {
    [P in keyof T & keyof AggregatePropietario]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePropietario[P]> : Prisma.GetScalarType<T[P], AggregatePropietario[P]>;
};
export type PropietarioGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PropietarioWhereInput;
    orderBy?: Prisma.PropietarioOrderByWithAggregationInput | Prisma.PropietarioOrderByWithAggregationInput[];
    by: Prisma.PropietarioScalarFieldEnum[] | Prisma.PropietarioScalarFieldEnum;
    having?: Prisma.PropietarioScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PropietarioCountAggregateInputType | true;
    _avg?: PropietarioAvgAggregateInputType;
    _sum?: PropietarioSumAggregateInputType;
    _min?: PropietarioMinAggregateInputType;
    _max?: PropietarioMaxAggregateInputType;
};
export type PropietarioGroupByOutputType = {
    id: number;
    nombre: string;
    telefono: string | null;
    correo: string | null;
    _count: PropietarioCountAggregateOutputType | null;
    _avg: PropietarioAvgAggregateOutputType | null;
    _sum: PropietarioSumAggregateOutputType | null;
    _min: PropietarioMinAggregateOutputType | null;
    _max: PropietarioMaxAggregateOutputType | null;
};
export type GetPropietarioGroupByPayload<T extends PropietarioGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PropietarioGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PropietarioGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PropietarioGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PropietarioGroupByOutputType[P]>;
}>>;
export type PropietarioWhereInput = {
    AND?: Prisma.PropietarioWhereInput | Prisma.PropietarioWhereInput[];
    OR?: Prisma.PropietarioWhereInput[];
    NOT?: Prisma.PropietarioWhereInput | Prisma.PropietarioWhereInput[];
    id?: Prisma.IntFilter<"Propietario"> | number;
    nombre?: Prisma.StringFilter<"Propietario"> | string;
    telefono?: Prisma.StringNullableFilter<"Propietario"> | string | null;
    correo?: Prisma.StringNullableFilter<"Propietario"> | string | null;
};
export type PropietarioOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    telefono?: Prisma.SortOrderInput | Prisma.SortOrder;
    correo?: Prisma.SortOrderInput | Prisma.SortOrder;
};
export type PropietarioWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    correo?: string;
    AND?: Prisma.PropietarioWhereInput | Prisma.PropietarioWhereInput[];
    OR?: Prisma.PropietarioWhereInput[];
    NOT?: Prisma.PropietarioWhereInput | Prisma.PropietarioWhereInput[];
    nombre?: Prisma.StringFilter<"Propietario"> | string;
    telefono?: Prisma.StringNullableFilter<"Propietario"> | string | null;
}, "id" | "correo">;
export type PropietarioOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    telefono?: Prisma.SortOrderInput | Prisma.SortOrder;
    correo?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PropietarioCountOrderByAggregateInput;
    _avg?: Prisma.PropietarioAvgOrderByAggregateInput;
    _max?: Prisma.PropietarioMaxOrderByAggregateInput;
    _min?: Prisma.PropietarioMinOrderByAggregateInput;
    _sum?: Prisma.PropietarioSumOrderByAggregateInput;
};
export type PropietarioScalarWhereWithAggregatesInput = {
    AND?: Prisma.PropietarioScalarWhereWithAggregatesInput | Prisma.PropietarioScalarWhereWithAggregatesInput[];
    OR?: Prisma.PropietarioScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PropietarioScalarWhereWithAggregatesInput | Prisma.PropietarioScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Propietario"> | number;
    nombre?: Prisma.StringWithAggregatesFilter<"Propietario"> | string;
    telefono?: Prisma.StringNullableWithAggregatesFilter<"Propietario"> | string | null;
    correo?: Prisma.StringNullableWithAggregatesFilter<"Propietario"> | string | null;
};
export type PropietarioCreateInput = {
    nombre: string;
    telefono?: string | null;
    correo?: string | null;
};
export type PropietarioUncheckedCreateInput = {
    id?: number;
    nombre: string;
    telefono?: string | null;
    correo?: string | null;
};
export type PropietarioUpdateInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    telefono?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PropietarioUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    telefono?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PropietarioCreateManyInput = {
    id?: number;
    nombre: string;
    telefono?: string | null;
    correo?: string | null;
};
export type PropietarioUpdateManyMutationInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    telefono?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PropietarioUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    telefono?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PropietarioCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    telefono?: Prisma.SortOrder;
    correo?: Prisma.SortOrder;
};
export type PropietarioAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type PropietarioMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    telefono?: Prisma.SortOrder;
    correo?: Prisma.SortOrder;
};
export type PropietarioMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    telefono?: Prisma.SortOrder;
    correo?: Prisma.SortOrder;
};
export type PropietarioSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type PropietarioSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    telefono?: boolean;
    correo?: boolean;
}, ExtArgs["result"]["propietario"]>;
export type PropietarioSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    telefono?: boolean;
    correo?: boolean;
}, ExtArgs["result"]["propietario"]>;
export type PropietarioSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    telefono?: boolean;
    correo?: boolean;
}, ExtArgs["result"]["propietario"]>;
export type PropietarioSelectScalar = {
    id?: boolean;
    nombre?: boolean;
    telefono?: boolean;
    correo?: boolean;
};
export type PropietarioOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nombre" | "telefono" | "correo", ExtArgs["result"]["propietario"]>;
export type $PropietarioPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Propietario";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        nombre: string;
        telefono: string | null;
        correo: string | null;
    }, ExtArgs["result"]["propietario"]>;
    composites: {};
};
export type PropietarioGetPayload<S extends boolean | null | undefined | PropietarioDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PropietarioPayload, S>;
export type PropietarioCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PropietarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PropietarioCountAggregateInputType | true;
};
export interface PropietarioDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Propietario'];
        meta: {
            name: 'Propietario';
        };
    };
    findUnique<T extends PropietarioFindUniqueArgs>(args: Prisma.SelectSubset<T, PropietarioFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PropietarioClient<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PropietarioFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PropietarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PropietarioClient<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PropietarioFindFirstArgs>(args?: Prisma.SelectSubset<T, PropietarioFindFirstArgs<ExtArgs>>): Prisma.Prisma__PropietarioClient<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PropietarioFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PropietarioFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PropietarioClient<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PropietarioFindManyArgs>(args?: Prisma.SelectSubset<T, PropietarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PropietarioCreateArgs>(args: Prisma.SelectSubset<T, PropietarioCreateArgs<ExtArgs>>): Prisma.Prisma__PropietarioClient<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PropietarioCreateManyArgs>(args?: Prisma.SelectSubset<T, PropietarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PropietarioCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PropietarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PropietarioDeleteArgs>(args: Prisma.SelectSubset<T, PropietarioDeleteArgs<ExtArgs>>): Prisma.Prisma__PropietarioClient<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PropietarioUpdateArgs>(args: Prisma.SelectSubset<T, PropietarioUpdateArgs<ExtArgs>>): Prisma.Prisma__PropietarioClient<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PropietarioDeleteManyArgs>(args?: Prisma.SelectSubset<T, PropietarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PropietarioUpdateManyArgs>(args: Prisma.SelectSubset<T, PropietarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PropietarioUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PropietarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PropietarioUpsertArgs>(args: Prisma.SelectSubset<T, PropietarioUpsertArgs<ExtArgs>>): Prisma.Prisma__PropietarioClient<runtime.Types.Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PropietarioCountArgs>(args?: Prisma.Subset<T, PropietarioCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PropietarioCountAggregateOutputType> : number>;
    aggregate<T extends PropietarioAggregateArgs>(args: Prisma.Subset<T, PropietarioAggregateArgs>): Prisma.PrismaPromise<GetPropietarioAggregateType<T>>;
    groupBy<T extends PropietarioGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PropietarioGroupByArgs['orderBy'];
    } : {
        orderBy?: PropietarioGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PropietarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPropietarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PropietarioFieldRefs;
}
export interface Prisma__PropietarioClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PropietarioFieldRefs {
    readonly id: Prisma.FieldRef<"Propietario", 'Int'>;
    readonly nombre: Prisma.FieldRef<"Propietario", 'String'>;
    readonly telefono: Prisma.FieldRef<"Propietario", 'String'>;
    readonly correo: Prisma.FieldRef<"Propietario", 'String'>;
}
export type PropietarioFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelect<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    where: Prisma.PropietarioWhereUniqueInput;
};
export type PropietarioFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelect<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    where: Prisma.PropietarioWhereUniqueInput;
};
export type PropietarioFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelect<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    where?: Prisma.PropietarioWhereInput;
    orderBy?: Prisma.PropietarioOrderByWithRelationInput | Prisma.PropietarioOrderByWithRelationInput[];
    cursor?: Prisma.PropietarioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PropietarioScalarFieldEnum | Prisma.PropietarioScalarFieldEnum[];
};
export type PropietarioFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelect<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    where?: Prisma.PropietarioWhereInput;
    orderBy?: Prisma.PropietarioOrderByWithRelationInput | Prisma.PropietarioOrderByWithRelationInput[];
    cursor?: Prisma.PropietarioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PropietarioScalarFieldEnum | Prisma.PropietarioScalarFieldEnum[];
};
export type PropietarioFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelect<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    where?: Prisma.PropietarioWhereInput;
    orderBy?: Prisma.PropietarioOrderByWithRelationInput | Prisma.PropietarioOrderByWithRelationInput[];
    cursor?: Prisma.PropietarioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PropietarioScalarFieldEnum | Prisma.PropietarioScalarFieldEnum[];
};
export type PropietarioCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelect<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PropietarioCreateInput, Prisma.PropietarioUncheckedCreateInput>;
};
export type PropietarioCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PropietarioCreateManyInput | Prisma.PropietarioCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PropietarioCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    data: Prisma.PropietarioCreateManyInput | Prisma.PropietarioCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PropietarioUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelect<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PropietarioUpdateInput, Prisma.PropietarioUncheckedUpdateInput>;
    where: Prisma.PropietarioWhereUniqueInput;
};
export type PropietarioUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PropietarioUpdateManyMutationInput, Prisma.PropietarioUncheckedUpdateManyInput>;
    where?: Prisma.PropietarioWhereInput;
    limit?: number;
};
export type PropietarioUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PropietarioUpdateManyMutationInput, Prisma.PropietarioUncheckedUpdateManyInput>;
    where?: Prisma.PropietarioWhereInput;
    limit?: number;
};
export type PropietarioUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelect<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    where: Prisma.PropietarioWhereUniqueInput;
    create: Prisma.XOR<Prisma.PropietarioCreateInput, Prisma.PropietarioUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PropietarioUpdateInput, Prisma.PropietarioUncheckedUpdateInput>;
};
export type PropietarioDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelect<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
    where: Prisma.PropietarioWhereUniqueInput;
};
export type PropietarioDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PropietarioWhereInput;
    limit?: number;
};
export type PropietarioDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PropietarioSelect<ExtArgs> | null;
    omit?: Prisma.PropietarioOmit<ExtArgs> | null;
};
