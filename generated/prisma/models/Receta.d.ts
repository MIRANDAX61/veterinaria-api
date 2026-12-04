import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type RecetaModel = runtime.Types.Result.DefaultSelection<Prisma.$RecetaPayload>;
export type AggregateReceta = {
    _count: RecetaCountAggregateOutputType | null;
    _avg: RecetaAvgAggregateOutputType | null;
    _sum: RecetaSumAggregateOutputType | null;
    _min: RecetaMinAggregateOutputType | null;
    _max: RecetaMaxAggregateOutputType | null;
};
export type RecetaAvgAggregateOutputType = {
    id: number | null;
    medicamento_id: number | null;
    mascota_id: number | null;
};
export type RecetaSumAggregateOutputType = {
    id: number | null;
    medicamento_id: number | null;
    mascota_id: number | null;
};
export type RecetaMinAggregateOutputType = {
    id: number | null;
    medicamento_id: number | null;
    mascota_id: number | null;
};
export type RecetaMaxAggregateOutputType = {
    id: number | null;
    medicamento_id: number | null;
    mascota_id: number | null;
};
export type RecetaCountAggregateOutputType = {
    id: number;
    medicamento_id: number;
    mascota_id: number;
    _all: number;
};
export type RecetaAvgAggregateInputType = {
    id?: true;
    medicamento_id?: true;
    mascota_id?: true;
};
export type RecetaSumAggregateInputType = {
    id?: true;
    medicamento_id?: true;
    mascota_id?: true;
};
export type RecetaMinAggregateInputType = {
    id?: true;
    medicamento_id?: true;
    mascota_id?: true;
};
export type RecetaMaxAggregateInputType = {
    id?: true;
    medicamento_id?: true;
    mascota_id?: true;
};
export type RecetaCountAggregateInputType = {
    id?: true;
    medicamento_id?: true;
    mascota_id?: true;
    _all?: true;
};
export type RecetaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecetaWhereInput;
    orderBy?: Prisma.RecetaOrderByWithRelationInput | Prisma.RecetaOrderByWithRelationInput[];
    cursor?: Prisma.RecetaWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RecetaCountAggregateInputType;
    _avg?: RecetaAvgAggregateInputType;
    _sum?: RecetaSumAggregateInputType;
    _min?: RecetaMinAggregateInputType;
    _max?: RecetaMaxAggregateInputType;
};
export type GetRecetaAggregateType<T extends RecetaAggregateArgs> = {
    [P in keyof T & keyof AggregateReceta]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateReceta[P]> : Prisma.GetScalarType<T[P], AggregateReceta[P]>;
};
export type RecetaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecetaWhereInput;
    orderBy?: Prisma.RecetaOrderByWithAggregationInput | Prisma.RecetaOrderByWithAggregationInput[];
    by: Prisma.RecetaScalarFieldEnum[] | Prisma.RecetaScalarFieldEnum;
    having?: Prisma.RecetaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RecetaCountAggregateInputType | true;
    _avg?: RecetaAvgAggregateInputType;
    _sum?: RecetaSumAggregateInputType;
    _min?: RecetaMinAggregateInputType;
    _max?: RecetaMaxAggregateInputType;
};
export type RecetaGroupByOutputType = {
    id: number;
    medicamento_id: number;
    mascota_id: number;
    _count: RecetaCountAggregateOutputType | null;
    _avg: RecetaAvgAggregateOutputType | null;
    _sum: RecetaSumAggregateOutputType | null;
    _min: RecetaMinAggregateOutputType | null;
    _max: RecetaMaxAggregateOutputType | null;
};
export type GetRecetaGroupByPayload<T extends RecetaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RecetaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RecetaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RecetaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RecetaGroupByOutputType[P]>;
}>>;
export type RecetaWhereInput = {
    AND?: Prisma.RecetaWhereInput | Prisma.RecetaWhereInput[];
    OR?: Prisma.RecetaWhereInput[];
    NOT?: Prisma.RecetaWhereInput | Prisma.RecetaWhereInput[];
    id?: Prisma.IntFilter<"Receta"> | number;
    medicamento_id?: Prisma.IntFilter<"Receta"> | number;
    mascota_id?: Prisma.IntFilter<"Receta"> | number;
    medicamento?: Prisma.XOR<Prisma.MedicamentoScalarRelationFilter, Prisma.MedicamentoWhereInput>;
    mascota?: Prisma.XOR<Prisma.MascotaScalarRelationFilter, Prisma.MascotaWhereInput>;
    historial_visitas?: Prisma.Historial_visitasListRelationFilter;
};
export type RecetaOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    medicamento_id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
    medicamento?: Prisma.MedicamentoOrderByWithRelationInput;
    mascota?: Prisma.MascotaOrderByWithRelationInput;
    historial_visitas?: Prisma.Historial_visitasOrderByRelationAggregateInput;
};
export type RecetaWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.RecetaWhereInput | Prisma.RecetaWhereInput[];
    OR?: Prisma.RecetaWhereInput[];
    NOT?: Prisma.RecetaWhereInput | Prisma.RecetaWhereInput[];
    medicamento_id?: Prisma.IntFilter<"Receta"> | number;
    mascota_id?: Prisma.IntFilter<"Receta"> | number;
    medicamento?: Prisma.XOR<Prisma.MedicamentoScalarRelationFilter, Prisma.MedicamentoWhereInput>;
    mascota?: Prisma.XOR<Prisma.MascotaScalarRelationFilter, Prisma.MascotaWhereInput>;
    historial_visitas?: Prisma.Historial_visitasListRelationFilter;
}, "id">;
export type RecetaOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    medicamento_id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
    _count?: Prisma.RecetaCountOrderByAggregateInput;
    _avg?: Prisma.RecetaAvgOrderByAggregateInput;
    _max?: Prisma.RecetaMaxOrderByAggregateInput;
    _min?: Prisma.RecetaMinOrderByAggregateInput;
    _sum?: Prisma.RecetaSumOrderByAggregateInput;
};
export type RecetaScalarWhereWithAggregatesInput = {
    AND?: Prisma.RecetaScalarWhereWithAggregatesInput | Prisma.RecetaScalarWhereWithAggregatesInput[];
    OR?: Prisma.RecetaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RecetaScalarWhereWithAggregatesInput | Prisma.RecetaScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Receta"> | number;
    medicamento_id?: Prisma.IntWithAggregatesFilter<"Receta"> | number;
    mascota_id?: Prisma.IntWithAggregatesFilter<"Receta"> | number;
};
export type RecetaCreateInput = {
    medicamento: Prisma.MedicamentoCreateNestedOneWithoutRecetaInput;
    mascota: Prisma.MascotaCreateNestedOneWithoutRecetaInput;
    historial_visitas?: Prisma.Historial_visitasCreateNestedManyWithoutRecetaInput;
};
export type RecetaUncheckedCreateInput = {
    id?: number;
    medicamento_id: number;
    mascota_id: number;
    historial_visitas?: Prisma.Historial_visitasUncheckedCreateNestedManyWithoutRecetaInput;
};
export type RecetaUpdateInput = {
    medicamento?: Prisma.MedicamentoUpdateOneRequiredWithoutRecetaNestedInput;
    mascota?: Prisma.MascotaUpdateOneRequiredWithoutRecetaNestedInput;
    historial_visitas?: Prisma.Historial_visitasUpdateManyWithoutRecetaNestedInput;
};
export type RecetaUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    medicamento_id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
    historial_visitas?: Prisma.Historial_visitasUncheckedUpdateManyWithoutRecetaNestedInput;
};
export type RecetaCreateManyInput = {
    id?: number;
    medicamento_id: number;
    mascota_id: number;
};
export type RecetaUpdateManyMutationInput = {};
export type RecetaUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    medicamento_id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RecetaListRelationFilter = {
    every?: Prisma.RecetaWhereInput;
    some?: Prisma.RecetaWhereInput;
    none?: Prisma.RecetaWhereInput;
};
export type RecetaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RecetaCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    medicamento_id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
};
export type RecetaAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    medicamento_id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
};
export type RecetaMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    medicamento_id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
};
export type RecetaMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    medicamento_id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
};
export type RecetaSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    medicamento_id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
};
export type RecetaNullableScalarRelationFilter = {
    is?: Prisma.RecetaWhereInput | null;
    isNot?: Prisma.RecetaWhereInput | null;
};
export type RecetaCreateNestedManyWithoutMascotaInput = {
    create?: Prisma.XOR<Prisma.RecetaCreateWithoutMascotaInput, Prisma.RecetaUncheckedCreateWithoutMascotaInput> | Prisma.RecetaCreateWithoutMascotaInput[] | Prisma.RecetaUncheckedCreateWithoutMascotaInput[];
    connectOrCreate?: Prisma.RecetaCreateOrConnectWithoutMascotaInput | Prisma.RecetaCreateOrConnectWithoutMascotaInput[];
    createMany?: Prisma.RecetaCreateManyMascotaInputEnvelope;
    connect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
};
export type RecetaUncheckedCreateNestedManyWithoutMascotaInput = {
    create?: Prisma.XOR<Prisma.RecetaCreateWithoutMascotaInput, Prisma.RecetaUncheckedCreateWithoutMascotaInput> | Prisma.RecetaCreateWithoutMascotaInput[] | Prisma.RecetaUncheckedCreateWithoutMascotaInput[];
    connectOrCreate?: Prisma.RecetaCreateOrConnectWithoutMascotaInput | Prisma.RecetaCreateOrConnectWithoutMascotaInput[];
    createMany?: Prisma.RecetaCreateManyMascotaInputEnvelope;
    connect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
};
export type RecetaUpdateManyWithoutMascotaNestedInput = {
    create?: Prisma.XOR<Prisma.RecetaCreateWithoutMascotaInput, Prisma.RecetaUncheckedCreateWithoutMascotaInput> | Prisma.RecetaCreateWithoutMascotaInput[] | Prisma.RecetaUncheckedCreateWithoutMascotaInput[];
    connectOrCreate?: Prisma.RecetaCreateOrConnectWithoutMascotaInput | Prisma.RecetaCreateOrConnectWithoutMascotaInput[];
    upsert?: Prisma.RecetaUpsertWithWhereUniqueWithoutMascotaInput | Prisma.RecetaUpsertWithWhereUniqueWithoutMascotaInput[];
    createMany?: Prisma.RecetaCreateManyMascotaInputEnvelope;
    set?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    disconnect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    delete?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    connect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    update?: Prisma.RecetaUpdateWithWhereUniqueWithoutMascotaInput | Prisma.RecetaUpdateWithWhereUniqueWithoutMascotaInput[];
    updateMany?: Prisma.RecetaUpdateManyWithWhereWithoutMascotaInput | Prisma.RecetaUpdateManyWithWhereWithoutMascotaInput[];
    deleteMany?: Prisma.RecetaScalarWhereInput | Prisma.RecetaScalarWhereInput[];
};
export type RecetaUncheckedUpdateManyWithoutMascotaNestedInput = {
    create?: Prisma.XOR<Prisma.RecetaCreateWithoutMascotaInput, Prisma.RecetaUncheckedCreateWithoutMascotaInput> | Prisma.RecetaCreateWithoutMascotaInput[] | Prisma.RecetaUncheckedCreateWithoutMascotaInput[];
    connectOrCreate?: Prisma.RecetaCreateOrConnectWithoutMascotaInput | Prisma.RecetaCreateOrConnectWithoutMascotaInput[];
    upsert?: Prisma.RecetaUpsertWithWhereUniqueWithoutMascotaInput | Prisma.RecetaUpsertWithWhereUniqueWithoutMascotaInput[];
    createMany?: Prisma.RecetaCreateManyMascotaInputEnvelope;
    set?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    disconnect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    delete?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    connect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    update?: Prisma.RecetaUpdateWithWhereUniqueWithoutMascotaInput | Prisma.RecetaUpdateWithWhereUniqueWithoutMascotaInput[];
    updateMany?: Prisma.RecetaUpdateManyWithWhereWithoutMascotaInput | Prisma.RecetaUpdateManyWithWhereWithoutMascotaInput[];
    deleteMany?: Prisma.RecetaScalarWhereInput | Prisma.RecetaScalarWhereInput[];
};
export type RecetaCreateNestedManyWithoutMedicamentoInput = {
    create?: Prisma.XOR<Prisma.RecetaCreateWithoutMedicamentoInput, Prisma.RecetaUncheckedCreateWithoutMedicamentoInput> | Prisma.RecetaCreateWithoutMedicamentoInput[] | Prisma.RecetaUncheckedCreateWithoutMedicamentoInput[];
    connectOrCreate?: Prisma.RecetaCreateOrConnectWithoutMedicamentoInput | Prisma.RecetaCreateOrConnectWithoutMedicamentoInput[];
    createMany?: Prisma.RecetaCreateManyMedicamentoInputEnvelope;
    connect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
};
export type RecetaUncheckedCreateNestedManyWithoutMedicamentoInput = {
    create?: Prisma.XOR<Prisma.RecetaCreateWithoutMedicamentoInput, Prisma.RecetaUncheckedCreateWithoutMedicamentoInput> | Prisma.RecetaCreateWithoutMedicamentoInput[] | Prisma.RecetaUncheckedCreateWithoutMedicamentoInput[];
    connectOrCreate?: Prisma.RecetaCreateOrConnectWithoutMedicamentoInput | Prisma.RecetaCreateOrConnectWithoutMedicamentoInput[];
    createMany?: Prisma.RecetaCreateManyMedicamentoInputEnvelope;
    connect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
};
export type RecetaUpdateManyWithoutMedicamentoNestedInput = {
    create?: Prisma.XOR<Prisma.RecetaCreateWithoutMedicamentoInput, Prisma.RecetaUncheckedCreateWithoutMedicamentoInput> | Prisma.RecetaCreateWithoutMedicamentoInput[] | Prisma.RecetaUncheckedCreateWithoutMedicamentoInput[];
    connectOrCreate?: Prisma.RecetaCreateOrConnectWithoutMedicamentoInput | Prisma.RecetaCreateOrConnectWithoutMedicamentoInput[];
    upsert?: Prisma.RecetaUpsertWithWhereUniqueWithoutMedicamentoInput | Prisma.RecetaUpsertWithWhereUniqueWithoutMedicamentoInput[];
    createMany?: Prisma.RecetaCreateManyMedicamentoInputEnvelope;
    set?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    disconnect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    delete?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    connect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    update?: Prisma.RecetaUpdateWithWhereUniqueWithoutMedicamentoInput | Prisma.RecetaUpdateWithWhereUniqueWithoutMedicamentoInput[];
    updateMany?: Prisma.RecetaUpdateManyWithWhereWithoutMedicamentoInput | Prisma.RecetaUpdateManyWithWhereWithoutMedicamentoInput[];
    deleteMany?: Prisma.RecetaScalarWhereInput | Prisma.RecetaScalarWhereInput[];
};
export type RecetaUncheckedUpdateManyWithoutMedicamentoNestedInput = {
    create?: Prisma.XOR<Prisma.RecetaCreateWithoutMedicamentoInput, Prisma.RecetaUncheckedCreateWithoutMedicamentoInput> | Prisma.RecetaCreateWithoutMedicamentoInput[] | Prisma.RecetaUncheckedCreateWithoutMedicamentoInput[];
    connectOrCreate?: Prisma.RecetaCreateOrConnectWithoutMedicamentoInput | Prisma.RecetaCreateOrConnectWithoutMedicamentoInput[];
    upsert?: Prisma.RecetaUpsertWithWhereUniqueWithoutMedicamentoInput | Prisma.RecetaUpsertWithWhereUniqueWithoutMedicamentoInput[];
    createMany?: Prisma.RecetaCreateManyMedicamentoInputEnvelope;
    set?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    disconnect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    delete?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    connect?: Prisma.RecetaWhereUniqueInput | Prisma.RecetaWhereUniqueInput[];
    update?: Prisma.RecetaUpdateWithWhereUniqueWithoutMedicamentoInput | Prisma.RecetaUpdateWithWhereUniqueWithoutMedicamentoInput[];
    updateMany?: Prisma.RecetaUpdateManyWithWhereWithoutMedicamentoInput | Prisma.RecetaUpdateManyWithWhereWithoutMedicamentoInput[];
    deleteMany?: Prisma.RecetaScalarWhereInput | Prisma.RecetaScalarWhereInput[];
};
export type RecetaCreateNestedOneWithoutHistorial_visitasInput = {
    create?: Prisma.XOR<Prisma.RecetaCreateWithoutHistorial_visitasInput, Prisma.RecetaUncheckedCreateWithoutHistorial_visitasInput>;
    connectOrCreate?: Prisma.RecetaCreateOrConnectWithoutHistorial_visitasInput;
    connect?: Prisma.RecetaWhereUniqueInput;
};
export type RecetaUpdateOneWithoutHistorial_visitasNestedInput = {
    create?: Prisma.XOR<Prisma.RecetaCreateWithoutHistorial_visitasInput, Prisma.RecetaUncheckedCreateWithoutHistorial_visitasInput>;
    connectOrCreate?: Prisma.RecetaCreateOrConnectWithoutHistorial_visitasInput;
    upsert?: Prisma.RecetaUpsertWithoutHistorial_visitasInput;
    disconnect?: Prisma.RecetaWhereInput | boolean;
    delete?: Prisma.RecetaWhereInput | boolean;
    connect?: Prisma.RecetaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RecetaUpdateToOneWithWhereWithoutHistorial_visitasInput, Prisma.RecetaUpdateWithoutHistorial_visitasInput>, Prisma.RecetaUncheckedUpdateWithoutHistorial_visitasInput>;
};
export type RecetaCreateWithoutMascotaInput = {
    medicamento: Prisma.MedicamentoCreateNestedOneWithoutRecetaInput;
    historial_visitas?: Prisma.Historial_visitasCreateNestedManyWithoutRecetaInput;
};
export type RecetaUncheckedCreateWithoutMascotaInput = {
    id?: number;
    medicamento_id: number;
    historial_visitas?: Prisma.Historial_visitasUncheckedCreateNestedManyWithoutRecetaInput;
};
export type RecetaCreateOrConnectWithoutMascotaInput = {
    where: Prisma.RecetaWhereUniqueInput;
    create: Prisma.XOR<Prisma.RecetaCreateWithoutMascotaInput, Prisma.RecetaUncheckedCreateWithoutMascotaInput>;
};
export type RecetaCreateManyMascotaInputEnvelope = {
    data: Prisma.RecetaCreateManyMascotaInput | Prisma.RecetaCreateManyMascotaInput[];
    skipDuplicates?: boolean;
};
export type RecetaUpsertWithWhereUniqueWithoutMascotaInput = {
    where: Prisma.RecetaWhereUniqueInput;
    update: Prisma.XOR<Prisma.RecetaUpdateWithoutMascotaInput, Prisma.RecetaUncheckedUpdateWithoutMascotaInput>;
    create: Prisma.XOR<Prisma.RecetaCreateWithoutMascotaInput, Prisma.RecetaUncheckedCreateWithoutMascotaInput>;
};
export type RecetaUpdateWithWhereUniqueWithoutMascotaInput = {
    where: Prisma.RecetaWhereUniqueInput;
    data: Prisma.XOR<Prisma.RecetaUpdateWithoutMascotaInput, Prisma.RecetaUncheckedUpdateWithoutMascotaInput>;
};
export type RecetaUpdateManyWithWhereWithoutMascotaInput = {
    where: Prisma.RecetaScalarWhereInput;
    data: Prisma.XOR<Prisma.RecetaUpdateManyMutationInput, Prisma.RecetaUncheckedUpdateManyWithoutMascotaInput>;
};
export type RecetaScalarWhereInput = {
    AND?: Prisma.RecetaScalarWhereInput | Prisma.RecetaScalarWhereInput[];
    OR?: Prisma.RecetaScalarWhereInput[];
    NOT?: Prisma.RecetaScalarWhereInput | Prisma.RecetaScalarWhereInput[];
    id?: Prisma.IntFilter<"Receta"> | number;
    medicamento_id?: Prisma.IntFilter<"Receta"> | number;
    mascota_id?: Prisma.IntFilter<"Receta"> | number;
};
export type RecetaCreateWithoutMedicamentoInput = {
    mascota: Prisma.MascotaCreateNestedOneWithoutRecetaInput;
    historial_visitas?: Prisma.Historial_visitasCreateNestedManyWithoutRecetaInput;
};
export type RecetaUncheckedCreateWithoutMedicamentoInput = {
    id?: number;
    mascota_id: number;
    historial_visitas?: Prisma.Historial_visitasUncheckedCreateNestedManyWithoutRecetaInput;
};
export type RecetaCreateOrConnectWithoutMedicamentoInput = {
    where: Prisma.RecetaWhereUniqueInput;
    create: Prisma.XOR<Prisma.RecetaCreateWithoutMedicamentoInput, Prisma.RecetaUncheckedCreateWithoutMedicamentoInput>;
};
export type RecetaCreateManyMedicamentoInputEnvelope = {
    data: Prisma.RecetaCreateManyMedicamentoInput | Prisma.RecetaCreateManyMedicamentoInput[];
    skipDuplicates?: boolean;
};
export type RecetaUpsertWithWhereUniqueWithoutMedicamentoInput = {
    where: Prisma.RecetaWhereUniqueInput;
    update: Prisma.XOR<Prisma.RecetaUpdateWithoutMedicamentoInput, Prisma.RecetaUncheckedUpdateWithoutMedicamentoInput>;
    create: Prisma.XOR<Prisma.RecetaCreateWithoutMedicamentoInput, Prisma.RecetaUncheckedCreateWithoutMedicamentoInput>;
};
export type RecetaUpdateWithWhereUniqueWithoutMedicamentoInput = {
    where: Prisma.RecetaWhereUniqueInput;
    data: Prisma.XOR<Prisma.RecetaUpdateWithoutMedicamentoInput, Prisma.RecetaUncheckedUpdateWithoutMedicamentoInput>;
};
export type RecetaUpdateManyWithWhereWithoutMedicamentoInput = {
    where: Prisma.RecetaScalarWhereInput;
    data: Prisma.XOR<Prisma.RecetaUpdateManyMutationInput, Prisma.RecetaUncheckedUpdateManyWithoutMedicamentoInput>;
};
export type RecetaCreateWithoutHistorial_visitasInput = {
    medicamento: Prisma.MedicamentoCreateNestedOneWithoutRecetaInput;
    mascota: Prisma.MascotaCreateNestedOneWithoutRecetaInput;
};
export type RecetaUncheckedCreateWithoutHistorial_visitasInput = {
    id?: number;
    medicamento_id: number;
    mascota_id: number;
};
export type RecetaCreateOrConnectWithoutHistorial_visitasInput = {
    where: Prisma.RecetaWhereUniqueInput;
    create: Prisma.XOR<Prisma.RecetaCreateWithoutHistorial_visitasInput, Prisma.RecetaUncheckedCreateWithoutHistorial_visitasInput>;
};
export type RecetaUpsertWithoutHistorial_visitasInput = {
    update: Prisma.XOR<Prisma.RecetaUpdateWithoutHistorial_visitasInput, Prisma.RecetaUncheckedUpdateWithoutHistorial_visitasInput>;
    create: Prisma.XOR<Prisma.RecetaCreateWithoutHistorial_visitasInput, Prisma.RecetaUncheckedCreateWithoutHistorial_visitasInput>;
    where?: Prisma.RecetaWhereInput;
};
export type RecetaUpdateToOneWithWhereWithoutHistorial_visitasInput = {
    where?: Prisma.RecetaWhereInput;
    data: Prisma.XOR<Prisma.RecetaUpdateWithoutHistorial_visitasInput, Prisma.RecetaUncheckedUpdateWithoutHistorial_visitasInput>;
};
export type RecetaUpdateWithoutHistorial_visitasInput = {
    medicamento?: Prisma.MedicamentoUpdateOneRequiredWithoutRecetaNestedInput;
    mascota?: Prisma.MascotaUpdateOneRequiredWithoutRecetaNestedInput;
};
export type RecetaUncheckedUpdateWithoutHistorial_visitasInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    medicamento_id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RecetaCreateManyMascotaInput = {
    id?: number;
    medicamento_id: number;
};
export type RecetaUpdateWithoutMascotaInput = {
    medicamento?: Prisma.MedicamentoUpdateOneRequiredWithoutRecetaNestedInput;
    historial_visitas?: Prisma.Historial_visitasUpdateManyWithoutRecetaNestedInput;
};
export type RecetaUncheckedUpdateWithoutMascotaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    medicamento_id?: Prisma.IntFieldUpdateOperationsInput | number;
    historial_visitas?: Prisma.Historial_visitasUncheckedUpdateManyWithoutRecetaNestedInput;
};
export type RecetaUncheckedUpdateManyWithoutMascotaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    medicamento_id?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RecetaCreateManyMedicamentoInput = {
    id?: number;
    mascota_id: number;
};
export type RecetaUpdateWithoutMedicamentoInput = {
    mascota?: Prisma.MascotaUpdateOneRequiredWithoutRecetaNestedInput;
    historial_visitas?: Prisma.Historial_visitasUpdateManyWithoutRecetaNestedInput;
};
export type RecetaUncheckedUpdateWithoutMedicamentoInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
    historial_visitas?: Prisma.Historial_visitasUncheckedUpdateManyWithoutRecetaNestedInput;
};
export type RecetaUncheckedUpdateManyWithoutMedicamentoInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RecetaCountOutputType = {
    historial_visitas: number;
};
export type RecetaCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    historial_visitas?: boolean | RecetaCountOutputTypeCountHistorial_visitasArgs;
};
export type RecetaCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaCountOutputTypeSelect<ExtArgs> | null;
};
export type RecetaCountOutputTypeCountHistorial_visitasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.Historial_visitasWhereInput;
};
export type RecetaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    medicamento_id?: boolean;
    mascota_id?: boolean;
    medicamento?: boolean | Prisma.MedicamentoDefaultArgs<ExtArgs>;
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
    historial_visitas?: boolean | Prisma.Receta$historial_visitasArgs<ExtArgs>;
    _count?: boolean | Prisma.RecetaCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["receta"]>;
export type RecetaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    medicamento_id?: boolean;
    mascota_id?: boolean;
    medicamento?: boolean | Prisma.MedicamentoDefaultArgs<ExtArgs>;
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["receta"]>;
export type RecetaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    medicamento_id?: boolean;
    mascota_id?: boolean;
    medicamento?: boolean | Prisma.MedicamentoDefaultArgs<ExtArgs>;
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["receta"]>;
export type RecetaSelectScalar = {
    id?: boolean;
    medicamento_id?: boolean;
    mascota_id?: boolean;
};
export type RecetaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "medicamento_id" | "mascota_id", ExtArgs["result"]["receta"]>;
export type RecetaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    medicamento?: boolean | Prisma.MedicamentoDefaultArgs<ExtArgs>;
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
    historial_visitas?: boolean | Prisma.Receta$historial_visitasArgs<ExtArgs>;
    _count?: boolean | Prisma.RecetaCountOutputTypeDefaultArgs<ExtArgs>;
};
export type RecetaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    medicamento?: boolean | Prisma.MedicamentoDefaultArgs<ExtArgs>;
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
};
export type RecetaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    medicamento?: boolean | Prisma.MedicamentoDefaultArgs<ExtArgs>;
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
};
export type $RecetaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Receta";
    objects: {
        medicamento: Prisma.$MedicamentoPayload<ExtArgs>;
        mascota: Prisma.$MascotaPayload<ExtArgs>;
        historial_visitas: Prisma.$Historial_visitasPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        medicamento_id: number;
        mascota_id: number;
    }, ExtArgs["result"]["receta"]>;
    composites: {};
};
export type RecetaGetPayload<S extends boolean | null | undefined | RecetaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RecetaPayload, S>;
export type RecetaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RecetaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RecetaCountAggregateInputType | true;
};
export interface RecetaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Receta'];
        meta: {
            name: 'Receta';
        };
    };
    findUnique<T extends RecetaFindUniqueArgs>(args: Prisma.SelectSubset<T, RecetaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RecetaClient<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends RecetaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RecetaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RecetaClient<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends RecetaFindFirstArgs>(args?: Prisma.SelectSubset<T, RecetaFindFirstArgs<ExtArgs>>): Prisma.Prisma__RecetaClient<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends RecetaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RecetaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RecetaClient<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends RecetaFindManyArgs>(args?: Prisma.SelectSubset<T, RecetaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends RecetaCreateArgs>(args: Prisma.SelectSubset<T, RecetaCreateArgs<ExtArgs>>): Prisma.Prisma__RecetaClient<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends RecetaCreateManyArgs>(args?: Prisma.SelectSubset<T, RecetaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends RecetaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RecetaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends RecetaDeleteArgs>(args: Prisma.SelectSubset<T, RecetaDeleteArgs<ExtArgs>>): Prisma.Prisma__RecetaClient<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends RecetaUpdateArgs>(args: Prisma.SelectSubset<T, RecetaUpdateArgs<ExtArgs>>): Prisma.Prisma__RecetaClient<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends RecetaDeleteManyArgs>(args?: Prisma.SelectSubset<T, RecetaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends RecetaUpdateManyArgs>(args: Prisma.SelectSubset<T, RecetaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends RecetaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RecetaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends RecetaUpsertArgs>(args: Prisma.SelectSubset<T, RecetaUpsertArgs<ExtArgs>>): Prisma.Prisma__RecetaClient<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends RecetaCountArgs>(args?: Prisma.Subset<T, RecetaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RecetaCountAggregateOutputType> : number>;
    aggregate<T extends RecetaAggregateArgs>(args: Prisma.Subset<T, RecetaAggregateArgs>): Prisma.PrismaPromise<GetRecetaAggregateType<T>>;
    groupBy<T extends RecetaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RecetaGroupByArgs['orderBy'];
    } : {
        orderBy?: RecetaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RecetaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRecetaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: RecetaFieldRefs;
}
export interface Prisma__RecetaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    medicamento<T extends Prisma.MedicamentoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MedicamentoDefaultArgs<ExtArgs>>): Prisma.Prisma__MedicamentoClient<runtime.Types.Result.GetResult<Prisma.$MedicamentoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    mascota<T extends Prisma.MascotaDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MascotaDefaultArgs<ExtArgs>>): Prisma.Prisma__MascotaClient<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    historial_visitas<T extends Prisma.Receta$historial_visitasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Receta$historial_visitasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface RecetaFieldRefs {
    readonly id: Prisma.FieldRef<"Receta", 'Int'>;
    readonly medicamento_id: Prisma.FieldRef<"Receta", 'Int'>;
    readonly mascota_id: Prisma.FieldRef<"Receta", 'Int'>;
}
export type RecetaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelect<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    include?: Prisma.RecetaInclude<ExtArgs> | null;
    where: Prisma.RecetaWhereUniqueInput;
};
export type RecetaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelect<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    include?: Prisma.RecetaInclude<ExtArgs> | null;
    where: Prisma.RecetaWhereUniqueInput;
};
export type RecetaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RecetaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RecetaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RecetaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelect<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    include?: Prisma.RecetaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RecetaCreateInput, Prisma.RecetaUncheckedCreateInput>;
};
export type RecetaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.RecetaCreateManyInput | Prisma.RecetaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RecetaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    data: Prisma.RecetaCreateManyInput | Prisma.RecetaCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.RecetaIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type RecetaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelect<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    include?: Prisma.RecetaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RecetaUpdateInput, Prisma.RecetaUncheckedUpdateInput>;
    where: Prisma.RecetaWhereUniqueInput;
};
export type RecetaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.RecetaUpdateManyMutationInput, Prisma.RecetaUncheckedUpdateManyInput>;
    where?: Prisma.RecetaWhereInput;
    limit?: number;
};
export type RecetaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RecetaUpdateManyMutationInput, Prisma.RecetaUncheckedUpdateManyInput>;
    where?: Prisma.RecetaWhereInput;
    limit?: number;
    include?: Prisma.RecetaIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type RecetaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelect<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    include?: Prisma.RecetaInclude<ExtArgs> | null;
    where: Prisma.RecetaWhereUniqueInput;
    create: Prisma.XOR<Prisma.RecetaCreateInput, Prisma.RecetaUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.RecetaUpdateInput, Prisma.RecetaUncheckedUpdateInput>;
};
export type RecetaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelect<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    include?: Prisma.RecetaInclude<ExtArgs> | null;
    where: Prisma.RecetaWhereUniqueInput;
};
export type RecetaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecetaWhereInput;
    limit?: number;
};
export type Receta$historial_visitasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RecetaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelect<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    include?: Prisma.RecetaInclude<ExtArgs> | null;
};
