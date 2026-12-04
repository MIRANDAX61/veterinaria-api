import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type Historial_visitasModel = runtime.Types.Result.DefaultSelection<Prisma.$Historial_visitasPayload>;
export type AggregateHistorial_visitas = {
    _count: Historial_visitasCountAggregateOutputType | null;
    _avg: Historial_visitasAvgAggregateOutputType | null;
    _sum: Historial_visitasSumAggregateOutputType | null;
    _min: Historial_visitasMinAggregateOutputType | null;
    _max: Historial_visitasMaxAggregateOutputType | null;
};
export type Historial_visitasAvgAggregateOutputType = {
    id: number | null;
    mascota_id: number | null;
    veterinario_id: number | null;
    receta_id: number | null;
};
export type Historial_visitasSumAggregateOutputType = {
    id: number | null;
    mascota_id: number | null;
    veterinario_id: number | null;
    receta_id: number | null;
};
export type Historial_visitasMinAggregateOutputType = {
    id: number | null;
    mascota_id: number | null;
    fecha: Date | null;
    veterinario_id: number | null;
    receta_id: number | null;
    motivo: string | null;
    diagnostico: string | null;
    tratamiento: string | null;
};
export type Historial_visitasMaxAggregateOutputType = {
    id: number | null;
    mascota_id: number | null;
    fecha: Date | null;
    veterinario_id: number | null;
    receta_id: number | null;
    motivo: string | null;
    diagnostico: string | null;
    tratamiento: string | null;
};
export type Historial_visitasCountAggregateOutputType = {
    id: number;
    mascota_id: number;
    fecha: number;
    veterinario_id: number;
    receta_id: number;
    motivo: number;
    diagnostico: number;
    tratamiento: number;
    _all: number;
};
export type Historial_visitasAvgAggregateInputType = {
    id?: true;
    mascota_id?: true;
    veterinario_id?: true;
    receta_id?: true;
};
export type Historial_visitasSumAggregateInputType = {
    id?: true;
    mascota_id?: true;
    veterinario_id?: true;
    receta_id?: true;
};
export type Historial_visitasMinAggregateInputType = {
    id?: true;
    mascota_id?: true;
    fecha?: true;
    veterinario_id?: true;
    receta_id?: true;
    motivo?: true;
    diagnostico?: true;
    tratamiento?: true;
};
export type Historial_visitasMaxAggregateInputType = {
    id?: true;
    mascota_id?: true;
    fecha?: true;
    veterinario_id?: true;
    receta_id?: true;
    motivo?: true;
    diagnostico?: true;
    tratamiento?: true;
};
export type Historial_visitasCountAggregateInputType = {
    id?: true;
    mascota_id?: true;
    fecha?: true;
    veterinario_id?: true;
    receta_id?: true;
    motivo?: true;
    diagnostico?: true;
    tratamiento?: true;
    _all?: true;
};
export type Historial_visitasAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.Historial_visitasWhereInput;
    orderBy?: Prisma.Historial_visitasOrderByWithRelationInput | Prisma.Historial_visitasOrderByWithRelationInput[];
    cursor?: Prisma.Historial_visitasWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Historial_visitasCountAggregateInputType;
    _avg?: Historial_visitasAvgAggregateInputType;
    _sum?: Historial_visitasSumAggregateInputType;
    _min?: Historial_visitasMinAggregateInputType;
    _max?: Historial_visitasMaxAggregateInputType;
};
export type GetHistorial_visitasAggregateType<T extends Historial_visitasAggregateArgs> = {
    [P in keyof T & keyof AggregateHistorial_visitas]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateHistorial_visitas[P]> : Prisma.GetScalarType<T[P], AggregateHistorial_visitas[P]>;
};
export type Historial_visitasGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.Historial_visitasWhereInput;
    orderBy?: Prisma.Historial_visitasOrderByWithAggregationInput | Prisma.Historial_visitasOrderByWithAggregationInput[];
    by: Prisma.Historial_visitasScalarFieldEnum[] | Prisma.Historial_visitasScalarFieldEnum;
    having?: Prisma.Historial_visitasScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Historial_visitasCountAggregateInputType | true;
    _avg?: Historial_visitasAvgAggregateInputType;
    _sum?: Historial_visitasSumAggregateInputType;
    _min?: Historial_visitasMinAggregateInputType;
    _max?: Historial_visitasMaxAggregateInputType;
};
export type Historial_visitasGroupByOutputType = {
    id: number;
    mascota_id: number;
    fecha: Date;
    veterinario_id: number;
    receta_id: number | null;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
    _count: Historial_visitasCountAggregateOutputType | null;
    _avg: Historial_visitasAvgAggregateOutputType | null;
    _sum: Historial_visitasSumAggregateOutputType | null;
    _min: Historial_visitasMinAggregateOutputType | null;
    _max: Historial_visitasMaxAggregateOutputType | null;
};
export type GetHistorial_visitasGroupByPayload<T extends Historial_visitasGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Historial_visitasGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Historial_visitasGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Historial_visitasGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Historial_visitasGroupByOutputType[P]>;
}>>;
export type Historial_visitasWhereInput = {
    AND?: Prisma.Historial_visitasWhereInput | Prisma.Historial_visitasWhereInput[];
    OR?: Prisma.Historial_visitasWhereInput[];
    NOT?: Prisma.Historial_visitasWhereInput | Prisma.Historial_visitasWhereInput[];
    id?: Prisma.IntFilter<"Historial_visitas"> | number;
    mascota_id?: Prisma.IntFilter<"Historial_visitas"> | number;
    fecha?: Prisma.DateTimeFilter<"Historial_visitas"> | Date | string;
    veterinario_id?: Prisma.IntFilter<"Historial_visitas"> | number;
    receta_id?: Prisma.IntNullableFilter<"Historial_visitas"> | number | null;
    motivo?: Prisma.StringFilter<"Historial_visitas"> | string;
    diagnostico?: Prisma.StringFilter<"Historial_visitas"> | string;
    tratamiento?: Prisma.StringFilter<"Historial_visitas"> | string;
    mascota?: Prisma.XOR<Prisma.MascotaScalarRelationFilter, Prisma.MascotaWhereInput>;
    veterinario?: Prisma.XOR<Prisma.VeterinarioScalarRelationFilter, Prisma.VeterinarioWhereInput>;
    receta?: Prisma.XOR<Prisma.RecetaNullableScalarRelationFilter, Prisma.RecetaWhereInput> | null;
};
export type Historial_visitasOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    veterinario_id?: Prisma.SortOrder;
    receta_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    motivo?: Prisma.SortOrder;
    diagnostico?: Prisma.SortOrder;
    tratamiento?: Prisma.SortOrder;
    mascota?: Prisma.MascotaOrderByWithRelationInput;
    veterinario?: Prisma.VeterinarioOrderByWithRelationInput;
    receta?: Prisma.RecetaOrderByWithRelationInput;
};
export type Historial_visitasWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    mascota_id?: number;
    AND?: Prisma.Historial_visitasWhereInput | Prisma.Historial_visitasWhereInput[];
    OR?: Prisma.Historial_visitasWhereInput[];
    NOT?: Prisma.Historial_visitasWhereInput | Prisma.Historial_visitasWhereInput[];
    fecha?: Prisma.DateTimeFilter<"Historial_visitas"> | Date | string;
    veterinario_id?: Prisma.IntFilter<"Historial_visitas"> | number;
    receta_id?: Prisma.IntNullableFilter<"Historial_visitas"> | number | null;
    motivo?: Prisma.StringFilter<"Historial_visitas"> | string;
    diagnostico?: Prisma.StringFilter<"Historial_visitas"> | string;
    tratamiento?: Prisma.StringFilter<"Historial_visitas"> | string;
    mascota?: Prisma.XOR<Prisma.MascotaScalarRelationFilter, Prisma.MascotaWhereInput>;
    veterinario?: Prisma.XOR<Prisma.VeterinarioScalarRelationFilter, Prisma.VeterinarioWhereInput>;
    receta?: Prisma.XOR<Prisma.RecetaNullableScalarRelationFilter, Prisma.RecetaWhereInput> | null;
}, "id" | "mascota_id">;
export type Historial_visitasOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    veterinario_id?: Prisma.SortOrder;
    receta_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    motivo?: Prisma.SortOrder;
    diagnostico?: Prisma.SortOrder;
    tratamiento?: Prisma.SortOrder;
    _count?: Prisma.Historial_visitasCountOrderByAggregateInput;
    _avg?: Prisma.Historial_visitasAvgOrderByAggregateInput;
    _max?: Prisma.Historial_visitasMaxOrderByAggregateInput;
    _min?: Prisma.Historial_visitasMinOrderByAggregateInput;
    _sum?: Prisma.Historial_visitasSumOrderByAggregateInput;
};
export type Historial_visitasScalarWhereWithAggregatesInput = {
    AND?: Prisma.Historial_visitasScalarWhereWithAggregatesInput | Prisma.Historial_visitasScalarWhereWithAggregatesInput[];
    OR?: Prisma.Historial_visitasScalarWhereWithAggregatesInput[];
    NOT?: Prisma.Historial_visitasScalarWhereWithAggregatesInput | Prisma.Historial_visitasScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Historial_visitas"> | number;
    mascota_id?: Prisma.IntWithAggregatesFilter<"Historial_visitas"> | number;
    fecha?: Prisma.DateTimeWithAggregatesFilter<"Historial_visitas"> | Date | string;
    veterinario_id?: Prisma.IntWithAggregatesFilter<"Historial_visitas"> | number;
    receta_id?: Prisma.IntNullableWithAggregatesFilter<"Historial_visitas"> | number | null;
    motivo?: Prisma.StringWithAggregatesFilter<"Historial_visitas"> | string;
    diagnostico?: Prisma.StringWithAggregatesFilter<"Historial_visitas"> | string;
    tratamiento?: Prisma.StringWithAggregatesFilter<"Historial_visitas"> | string;
};
export type Historial_visitasCreateInput = {
    fecha: Date | string;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
    mascota: Prisma.MascotaCreateNestedOneWithoutHistorial_visitasInput;
    veterinario: Prisma.VeterinarioCreateNestedOneWithoutHistorial_visitasInput;
    receta?: Prisma.RecetaCreateNestedOneWithoutHistorial_visitasInput;
};
export type Historial_visitasUncheckedCreateInput = {
    id?: number;
    mascota_id: number;
    fecha: Date | string;
    veterinario_id: number;
    receta_id?: number | null;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
};
export type Historial_visitasUpdateInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
    mascota?: Prisma.MascotaUpdateOneRequiredWithoutHistorial_visitasNestedInput;
    veterinario?: Prisma.VeterinarioUpdateOneRequiredWithoutHistorial_visitasNestedInput;
    receta?: Prisma.RecetaUpdateOneWithoutHistorial_visitasNestedInput;
};
export type Historial_visitasUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    veterinario_id?: Prisma.IntFieldUpdateOperationsInput | number;
    receta_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Historial_visitasCreateManyInput = {
    id?: number;
    mascota_id: number;
    fecha: Date | string;
    veterinario_id: number;
    receta_id?: number | null;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
};
export type Historial_visitasUpdateManyMutationInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Historial_visitasUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    veterinario_id?: Prisma.IntFieldUpdateOperationsInput | number;
    receta_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Historial_visitasNullableScalarRelationFilter = {
    is?: Prisma.Historial_visitasWhereInput | null;
    isNot?: Prisma.Historial_visitasWhereInput | null;
};
export type Historial_visitasListRelationFilter = {
    every?: Prisma.Historial_visitasWhereInput;
    some?: Prisma.Historial_visitasWhereInput;
    none?: Prisma.Historial_visitasWhereInput;
};
export type Historial_visitasOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type Historial_visitasCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    veterinario_id?: Prisma.SortOrder;
    receta_id?: Prisma.SortOrder;
    motivo?: Prisma.SortOrder;
    diagnostico?: Prisma.SortOrder;
    tratamiento?: Prisma.SortOrder;
};
export type Historial_visitasAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
    veterinario_id?: Prisma.SortOrder;
    receta_id?: Prisma.SortOrder;
};
export type Historial_visitasMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    veterinario_id?: Prisma.SortOrder;
    receta_id?: Prisma.SortOrder;
    motivo?: Prisma.SortOrder;
    diagnostico?: Prisma.SortOrder;
    tratamiento?: Prisma.SortOrder;
};
export type Historial_visitasMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    veterinario_id?: Prisma.SortOrder;
    receta_id?: Prisma.SortOrder;
    motivo?: Prisma.SortOrder;
    diagnostico?: Prisma.SortOrder;
    tratamiento?: Prisma.SortOrder;
};
export type Historial_visitasSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    mascota_id?: Prisma.SortOrder;
    veterinario_id?: Prisma.SortOrder;
    receta_id?: Prisma.SortOrder;
};
export type Historial_visitasCreateNestedOneWithoutMascotaInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutMascotaInput, Prisma.Historial_visitasUncheckedCreateWithoutMascotaInput>;
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutMascotaInput;
    connect?: Prisma.Historial_visitasWhereUniqueInput;
};
export type Historial_visitasUncheckedCreateNestedOneWithoutMascotaInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutMascotaInput, Prisma.Historial_visitasUncheckedCreateWithoutMascotaInput>;
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutMascotaInput;
    connect?: Prisma.Historial_visitasWhereUniqueInput;
};
export type Historial_visitasUpdateOneWithoutMascotaNestedInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutMascotaInput, Prisma.Historial_visitasUncheckedCreateWithoutMascotaInput>;
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutMascotaInput;
    upsert?: Prisma.Historial_visitasUpsertWithoutMascotaInput;
    disconnect?: Prisma.Historial_visitasWhereInput | boolean;
    delete?: Prisma.Historial_visitasWhereInput | boolean;
    connect?: Prisma.Historial_visitasWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.Historial_visitasUpdateToOneWithWhereWithoutMascotaInput, Prisma.Historial_visitasUpdateWithoutMascotaInput>, Prisma.Historial_visitasUncheckedUpdateWithoutMascotaInput>;
};
export type Historial_visitasUncheckedUpdateOneWithoutMascotaNestedInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutMascotaInput, Prisma.Historial_visitasUncheckedCreateWithoutMascotaInput>;
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutMascotaInput;
    upsert?: Prisma.Historial_visitasUpsertWithoutMascotaInput;
    disconnect?: Prisma.Historial_visitasWhereInput | boolean;
    delete?: Prisma.Historial_visitasWhereInput | boolean;
    connect?: Prisma.Historial_visitasWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.Historial_visitasUpdateToOneWithWhereWithoutMascotaInput, Prisma.Historial_visitasUpdateWithoutMascotaInput>, Prisma.Historial_visitasUncheckedUpdateWithoutMascotaInput>;
};
export type Historial_visitasCreateNestedManyWithoutVeterinarioInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutVeterinarioInput, Prisma.Historial_visitasUncheckedCreateWithoutVeterinarioInput> | Prisma.Historial_visitasCreateWithoutVeterinarioInput[] | Prisma.Historial_visitasUncheckedCreateWithoutVeterinarioInput[];
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutVeterinarioInput | Prisma.Historial_visitasCreateOrConnectWithoutVeterinarioInput[];
    createMany?: Prisma.Historial_visitasCreateManyVeterinarioInputEnvelope;
    connect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
};
export type Historial_visitasUncheckedCreateNestedManyWithoutVeterinarioInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutVeterinarioInput, Prisma.Historial_visitasUncheckedCreateWithoutVeterinarioInput> | Prisma.Historial_visitasCreateWithoutVeterinarioInput[] | Prisma.Historial_visitasUncheckedCreateWithoutVeterinarioInput[];
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutVeterinarioInput | Prisma.Historial_visitasCreateOrConnectWithoutVeterinarioInput[];
    createMany?: Prisma.Historial_visitasCreateManyVeterinarioInputEnvelope;
    connect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
};
export type Historial_visitasUpdateManyWithoutVeterinarioNestedInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutVeterinarioInput, Prisma.Historial_visitasUncheckedCreateWithoutVeterinarioInput> | Prisma.Historial_visitasCreateWithoutVeterinarioInput[] | Prisma.Historial_visitasUncheckedCreateWithoutVeterinarioInput[];
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutVeterinarioInput | Prisma.Historial_visitasCreateOrConnectWithoutVeterinarioInput[];
    upsert?: Prisma.Historial_visitasUpsertWithWhereUniqueWithoutVeterinarioInput | Prisma.Historial_visitasUpsertWithWhereUniqueWithoutVeterinarioInput[];
    createMany?: Prisma.Historial_visitasCreateManyVeterinarioInputEnvelope;
    set?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    disconnect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    delete?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    connect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    update?: Prisma.Historial_visitasUpdateWithWhereUniqueWithoutVeterinarioInput | Prisma.Historial_visitasUpdateWithWhereUniqueWithoutVeterinarioInput[];
    updateMany?: Prisma.Historial_visitasUpdateManyWithWhereWithoutVeterinarioInput | Prisma.Historial_visitasUpdateManyWithWhereWithoutVeterinarioInput[];
    deleteMany?: Prisma.Historial_visitasScalarWhereInput | Prisma.Historial_visitasScalarWhereInput[];
};
export type Historial_visitasUncheckedUpdateManyWithoutVeterinarioNestedInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutVeterinarioInput, Prisma.Historial_visitasUncheckedCreateWithoutVeterinarioInput> | Prisma.Historial_visitasCreateWithoutVeterinarioInput[] | Prisma.Historial_visitasUncheckedCreateWithoutVeterinarioInput[];
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutVeterinarioInput | Prisma.Historial_visitasCreateOrConnectWithoutVeterinarioInput[];
    upsert?: Prisma.Historial_visitasUpsertWithWhereUniqueWithoutVeterinarioInput | Prisma.Historial_visitasUpsertWithWhereUniqueWithoutVeterinarioInput[];
    createMany?: Prisma.Historial_visitasCreateManyVeterinarioInputEnvelope;
    set?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    disconnect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    delete?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    connect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    update?: Prisma.Historial_visitasUpdateWithWhereUniqueWithoutVeterinarioInput | Prisma.Historial_visitasUpdateWithWhereUniqueWithoutVeterinarioInput[];
    updateMany?: Prisma.Historial_visitasUpdateManyWithWhereWithoutVeterinarioInput | Prisma.Historial_visitasUpdateManyWithWhereWithoutVeterinarioInput[];
    deleteMany?: Prisma.Historial_visitasScalarWhereInput | Prisma.Historial_visitasScalarWhereInput[];
};
export type Historial_visitasCreateNestedManyWithoutRecetaInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutRecetaInput, Prisma.Historial_visitasUncheckedCreateWithoutRecetaInput> | Prisma.Historial_visitasCreateWithoutRecetaInput[] | Prisma.Historial_visitasUncheckedCreateWithoutRecetaInput[];
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutRecetaInput | Prisma.Historial_visitasCreateOrConnectWithoutRecetaInput[];
    createMany?: Prisma.Historial_visitasCreateManyRecetaInputEnvelope;
    connect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
};
export type Historial_visitasUncheckedCreateNestedManyWithoutRecetaInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutRecetaInput, Prisma.Historial_visitasUncheckedCreateWithoutRecetaInput> | Prisma.Historial_visitasCreateWithoutRecetaInput[] | Prisma.Historial_visitasUncheckedCreateWithoutRecetaInput[];
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutRecetaInput | Prisma.Historial_visitasCreateOrConnectWithoutRecetaInput[];
    createMany?: Prisma.Historial_visitasCreateManyRecetaInputEnvelope;
    connect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
};
export type Historial_visitasUpdateManyWithoutRecetaNestedInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutRecetaInput, Prisma.Historial_visitasUncheckedCreateWithoutRecetaInput> | Prisma.Historial_visitasCreateWithoutRecetaInput[] | Prisma.Historial_visitasUncheckedCreateWithoutRecetaInput[];
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutRecetaInput | Prisma.Historial_visitasCreateOrConnectWithoutRecetaInput[];
    upsert?: Prisma.Historial_visitasUpsertWithWhereUniqueWithoutRecetaInput | Prisma.Historial_visitasUpsertWithWhereUniqueWithoutRecetaInput[];
    createMany?: Prisma.Historial_visitasCreateManyRecetaInputEnvelope;
    set?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    disconnect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    delete?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    connect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    update?: Prisma.Historial_visitasUpdateWithWhereUniqueWithoutRecetaInput | Prisma.Historial_visitasUpdateWithWhereUniqueWithoutRecetaInput[];
    updateMany?: Prisma.Historial_visitasUpdateManyWithWhereWithoutRecetaInput | Prisma.Historial_visitasUpdateManyWithWhereWithoutRecetaInput[];
    deleteMany?: Prisma.Historial_visitasScalarWhereInput | Prisma.Historial_visitasScalarWhereInput[];
};
export type Historial_visitasUncheckedUpdateManyWithoutRecetaNestedInput = {
    create?: Prisma.XOR<Prisma.Historial_visitasCreateWithoutRecetaInput, Prisma.Historial_visitasUncheckedCreateWithoutRecetaInput> | Prisma.Historial_visitasCreateWithoutRecetaInput[] | Prisma.Historial_visitasUncheckedCreateWithoutRecetaInput[];
    connectOrCreate?: Prisma.Historial_visitasCreateOrConnectWithoutRecetaInput | Prisma.Historial_visitasCreateOrConnectWithoutRecetaInput[];
    upsert?: Prisma.Historial_visitasUpsertWithWhereUniqueWithoutRecetaInput | Prisma.Historial_visitasUpsertWithWhereUniqueWithoutRecetaInput[];
    createMany?: Prisma.Historial_visitasCreateManyRecetaInputEnvelope;
    set?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    disconnect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    delete?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    connect?: Prisma.Historial_visitasWhereUniqueInput | Prisma.Historial_visitasWhereUniqueInput[];
    update?: Prisma.Historial_visitasUpdateWithWhereUniqueWithoutRecetaInput | Prisma.Historial_visitasUpdateWithWhereUniqueWithoutRecetaInput[];
    updateMany?: Prisma.Historial_visitasUpdateManyWithWhereWithoutRecetaInput | Prisma.Historial_visitasUpdateManyWithWhereWithoutRecetaInput[];
    deleteMany?: Prisma.Historial_visitasScalarWhereInput | Prisma.Historial_visitasScalarWhereInput[];
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type Historial_visitasCreateWithoutMascotaInput = {
    fecha: Date | string;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
    veterinario: Prisma.VeterinarioCreateNestedOneWithoutHistorial_visitasInput;
    receta?: Prisma.RecetaCreateNestedOneWithoutHistorial_visitasInput;
};
export type Historial_visitasUncheckedCreateWithoutMascotaInput = {
    id?: number;
    fecha: Date | string;
    veterinario_id: number;
    receta_id?: number | null;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
};
export type Historial_visitasCreateOrConnectWithoutMascotaInput = {
    where: Prisma.Historial_visitasWhereUniqueInput;
    create: Prisma.XOR<Prisma.Historial_visitasCreateWithoutMascotaInput, Prisma.Historial_visitasUncheckedCreateWithoutMascotaInput>;
};
export type Historial_visitasUpsertWithoutMascotaInput = {
    update: Prisma.XOR<Prisma.Historial_visitasUpdateWithoutMascotaInput, Prisma.Historial_visitasUncheckedUpdateWithoutMascotaInput>;
    create: Prisma.XOR<Prisma.Historial_visitasCreateWithoutMascotaInput, Prisma.Historial_visitasUncheckedCreateWithoutMascotaInput>;
    where?: Prisma.Historial_visitasWhereInput;
};
export type Historial_visitasUpdateToOneWithWhereWithoutMascotaInput = {
    where?: Prisma.Historial_visitasWhereInput;
    data: Prisma.XOR<Prisma.Historial_visitasUpdateWithoutMascotaInput, Prisma.Historial_visitasUncheckedUpdateWithoutMascotaInput>;
};
export type Historial_visitasUpdateWithoutMascotaInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
    veterinario?: Prisma.VeterinarioUpdateOneRequiredWithoutHistorial_visitasNestedInput;
    receta?: Prisma.RecetaUpdateOneWithoutHistorial_visitasNestedInput;
};
export type Historial_visitasUncheckedUpdateWithoutMascotaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    veterinario_id?: Prisma.IntFieldUpdateOperationsInput | number;
    receta_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Historial_visitasCreateWithoutVeterinarioInput = {
    fecha: Date | string;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
    mascota: Prisma.MascotaCreateNestedOneWithoutHistorial_visitasInput;
    receta?: Prisma.RecetaCreateNestedOneWithoutHistorial_visitasInput;
};
export type Historial_visitasUncheckedCreateWithoutVeterinarioInput = {
    id?: number;
    mascota_id: number;
    fecha: Date | string;
    receta_id?: number | null;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
};
export type Historial_visitasCreateOrConnectWithoutVeterinarioInput = {
    where: Prisma.Historial_visitasWhereUniqueInput;
    create: Prisma.XOR<Prisma.Historial_visitasCreateWithoutVeterinarioInput, Prisma.Historial_visitasUncheckedCreateWithoutVeterinarioInput>;
};
export type Historial_visitasCreateManyVeterinarioInputEnvelope = {
    data: Prisma.Historial_visitasCreateManyVeterinarioInput | Prisma.Historial_visitasCreateManyVeterinarioInput[];
    skipDuplicates?: boolean;
};
export type Historial_visitasUpsertWithWhereUniqueWithoutVeterinarioInput = {
    where: Prisma.Historial_visitasWhereUniqueInput;
    update: Prisma.XOR<Prisma.Historial_visitasUpdateWithoutVeterinarioInput, Prisma.Historial_visitasUncheckedUpdateWithoutVeterinarioInput>;
    create: Prisma.XOR<Prisma.Historial_visitasCreateWithoutVeterinarioInput, Prisma.Historial_visitasUncheckedCreateWithoutVeterinarioInput>;
};
export type Historial_visitasUpdateWithWhereUniqueWithoutVeterinarioInput = {
    where: Prisma.Historial_visitasWhereUniqueInput;
    data: Prisma.XOR<Prisma.Historial_visitasUpdateWithoutVeterinarioInput, Prisma.Historial_visitasUncheckedUpdateWithoutVeterinarioInput>;
};
export type Historial_visitasUpdateManyWithWhereWithoutVeterinarioInput = {
    where: Prisma.Historial_visitasScalarWhereInput;
    data: Prisma.XOR<Prisma.Historial_visitasUpdateManyMutationInput, Prisma.Historial_visitasUncheckedUpdateManyWithoutVeterinarioInput>;
};
export type Historial_visitasScalarWhereInput = {
    AND?: Prisma.Historial_visitasScalarWhereInput | Prisma.Historial_visitasScalarWhereInput[];
    OR?: Prisma.Historial_visitasScalarWhereInput[];
    NOT?: Prisma.Historial_visitasScalarWhereInput | Prisma.Historial_visitasScalarWhereInput[];
    id?: Prisma.IntFilter<"Historial_visitas"> | number;
    mascota_id?: Prisma.IntFilter<"Historial_visitas"> | number;
    fecha?: Prisma.DateTimeFilter<"Historial_visitas"> | Date | string;
    veterinario_id?: Prisma.IntFilter<"Historial_visitas"> | number;
    receta_id?: Prisma.IntNullableFilter<"Historial_visitas"> | number | null;
    motivo?: Prisma.StringFilter<"Historial_visitas"> | string;
    diagnostico?: Prisma.StringFilter<"Historial_visitas"> | string;
    tratamiento?: Prisma.StringFilter<"Historial_visitas"> | string;
};
export type Historial_visitasCreateWithoutRecetaInput = {
    fecha: Date | string;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
    mascota: Prisma.MascotaCreateNestedOneWithoutHistorial_visitasInput;
    veterinario: Prisma.VeterinarioCreateNestedOneWithoutHistorial_visitasInput;
};
export type Historial_visitasUncheckedCreateWithoutRecetaInput = {
    id?: number;
    mascota_id: number;
    fecha: Date | string;
    veterinario_id: number;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
};
export type Historial_visitasCreateOrConnectWithoutRecetaInput = {
    where: Prisma.Historial_visitasWhereUniqueInput;
    create: Prisma.XOR<Prisma.Historial_visitasCreateWithoutRecetaInput, Prisma.Historial_visitasUncheckedCreateWithoutRecetaInput>;
};
export type Historial_visitasCreateManyRecetaInputEnvelope = {
    data: Prisma.Historial_visitasCreateManyRecetaInput | Prisma.Historial_visitasCreateManyRecetaInput[];
    skipDuplicates?: boolean;
};
export type Historial_visitasUpsertWithWhereUniqueWithoutRecetaInput = {
    where: Prisma.Historial_visitasWhereUniqueInput;
    update: Prisma.XOR<Prisma.Historial_visitasUpdateWithoutRecetaInput, Prisma.Historial_visitasUncheckedUpdateWithoutRecetaInput>;
    create: Prisma.XOR<Prisma.Historial_visitasCreateWithoutRecetaInput, Prisma.Historial_visitasUncheckedCreateWithoutRecetaInput>;
};
export type Historial_visitasUpdateWithWhereUniqueWithoutRecetaInput = {
    where: Prisma.Historial_visitasWhereUniqueInput;
    data: Prisma.XOR<Prisma.Historial_visitasUpdateWithoutRecetaInput, Prisma.Historial_visitasUncheckedUpdateWithoutRecetaInput>;
};
export type Historial_visitasUpdateManyWithWhereWithoutRecetaInput = {
    where: Prisma.Historial_visitasScalarWhereInput;
    data: Prisma.XOR<Prisma.Historial_visitasUpdateManyMutationInput, Prisma.Historial_visitasUncheckedUpdateManyWithoutRecetaInput>;
};
export type Historial_visitasCreateManyVeterinarioInput = {
    id?: number;
    mascota_id: number;
    fecha: Date | string;
    receta_id?: number | null;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
};
export type Historial_visitasUpdateWithoutVeterinarioInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
    mascota?: Prisma.MascotaUpdateOneRequiredWithoutHistorial_visitasNestedInput;
    receta?: Prisma.RecetaUpdateOneWithoutHistorial_visitasNestedInput;
};
export type Historial_visitasUncheckedUpdateWithoutVeterinarioInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    receta_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Historial_visitasUncheckedUpdateManyWithoutVeterinarioInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    receta_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Historial_visitasCreateManyRecetaInput = {
    id?: number;
    mascota_id: number;
    fecha: Date | string;
    veterinario_id: number;
    motivo: string;
    diagnostico: string;
    tratamiento: string;
};
export type Historial_visitasUpdateWithoutRecetaInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
    mascota?: Prisma.MascotaUpdateOneRequiredWithoutHistorial_visitasNestedInput;
    veterinario?: Prisma.VeterinarioUpdateOneRequiredWithoutHistorial_visitasNestedInput;
};
export type Historial_visitasUncheckedUpdateWithoutRecetaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    veterinario_id?: Prisma.IntFieldUpdateOperationsInput | number;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Historial_visitasUncheckedUpdateManyWithoutRecetaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mascota_id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    veterinario_id?: Prisma.IntFieldUpdateOperationsInput | number;
    motivo?: Prisma.StringFieldUpdateOperationsInput | string;
    diagnostico?: Prisma.StringFieldUpdateOperationsInput | string;
    tratamiento?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Historial_visitasSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    mascota_id?: boolean;
    fecha?: boolean;
    veterinario_id?: boolean;
    receta_id?: boolean;
    motivo?: boolean;
    diagnostico?: boolean;
    tratamiento?: boolean;
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
    veterinario?: boolean | Prisma.VeterinarioDefaultArgs<ExtArgs>;
    receta?: boolean | Prisma.Historial_visitas$recetaArgs<ExtArgs>;
}, ExtArgs["result"]["historial_visitas"]>;
export type Historial_visitasSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    mascota_id?: boolean;
    fecha?: boolean;
    veterinario_id?: boolean;
    receta_id?: boolean;
    motivo?: boolean;
    diagnostico?: boolean;
    tratamiento?: boolean;
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
    veterinario?: boolean | Prisma.VeterinarioDefaultArgs<ExtArgs>;
    receta?: boolean | Prisma.Historial_visitas$recetaArgs<ExtArgs>;
}, ExtArgs["result"]["historial_visitas"]>;
export type Historial_visitasSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    mascota_id?: boolean;
    fecha?: boolean;
    veterinario_id?: boolean;
    receta_id?: boolean;
    motivo?: boolean;
    diagnostico?: boolean;
    tratamiento?: boolean;
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
    veterinario?: boolean | Prisma.VeterinarioDefaultArgs<ExtArgs>;
    receta?: boolean | Prisma.Historial_visitas$recetaArgs<ExtArgs>;
}, ExtArgs["result"]["historial_visitas"]>;
export type Historial_visitasSelectScalar = {
    id?: boolean;
    mascota_id?: boolean;
    fecha?: boolean;
    veterinario_id?: boolean;
    receta_id?: boolean;
    motivo?: boolean;
    diagnostico?: boolean;
    tratamiento?: boolean;
};
export type Historial_visitasOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "mascota_id" | "fecha" | "veterinario_id" | "receta_id" | "motivo" | "diagnostico" | "tratamiento", ExtArgs["result"]["historial_visitas"]>;
export type Historial_visitasInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
    veterinario?: boolean | Prisma.VeterinarioDefaultArgs<ExtArgs>;
    receta?: boolean | Prisma.Historial_visitas$recetaArgs<ExtArgs>;
};
export type Historial_visitasIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
    veterinario?: boolean | Prisma.VeterinarioDefaultArgs<ExtArgs>;
    receta?: boolean | Prisma.Historial_visitas$recetaArgs<ExtArgs>;
};
export type Historial_visitasIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    mascota?: boolean | Prisma.MascotaDefaultArgs<ExtArgs>;
    veterinario?: boolean | Prisma.VeterinarioDefaultArgs<ExtArgs>;
    receta?: boolean | Prisma.Historial_visitas$recetaArgs<ExtArgs>;
};
export type $Historial_visitasPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Historial_visitas";
    objects: {
        mascota: Prisma.$MascotaPayload<ExtArgs>;
        veterinario: Prisma.$VeterinarioPayload<ExtArgs>;
        receta: Prisma.$RecetaPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        mascota_id: number;
        fecha: Date;
        veterinario_id: number;
        receta_id: number | null;
        motivo: string;
        diagnostico: string;
        tratamiento: string;
    }, ExtArgs["result"]["historial_visitas"]>;
    composites: {};
};
export type Historial_visitasGetPayload<S extends boolean | null | undefined | Historial_visitasDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload, S>;
export type Historial_visitasCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<Historial_visitasFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Historial_visitasCountAggregateInputType | true;
};
export interface Historial_visitasDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Historial_visitas'];
        meta: {
            name: 'Historial_visitas';
        };
    };
    findUnique<T extends Historial_visitasFindUniqueArgs>(args: Prisma.SelectSubset<T, Historial_visitasFindUniqueArgs<ExtArgs>>): Prisma.Prisma__Historial_visitasClient<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends Historial_visitasFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, Historial_visitasFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__Historial_visitasClient<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends Historial_visitasFindFirstArgs>(args?: Prisma.SelectSubset<T, Historial_visitasFindFirstArgs<ExtArgs>>): Prisma.Prisma__Historial_visitasClient<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends Historial_visitasFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, Historial_visitasFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__Historial_visitasClient<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends Historial_visitasFindManyArgs>(args?: Prisma.SelectSubset<T, Historial_visitasFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends Historial_visitasCreateArgs>(args: Prisma.SelectSubset<T, Historial_visitasCreateArgs<ExtArgs>>): Prisma.Prisma__Historial_visitasClient<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends Historial_visitasCreateManyArgs>(args?: Prisma.SelectSubset<T, Historial_visitasCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends Historial_visitasCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, Historial_visitasCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends Historial_visitasDeleteArgs>(args: Prisma.SelectSubset<T, Historial_visitasDeleteArgs<ExtArgs>>): Prisma.Prisma__Historial_visitasClient<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends Historial_visitasUpdateArgs>(args: Prisma.SelectSubset<T, Historial_visitasUpdateArgs<ExtArgs>>): Prisma.Prisma__Historial_visitasClient<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends Historial_visitasDeleteManyArgs>(args?: Prisma.SelectSubset<T, Historial_visitasDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends Historial_visitasUpdateManyArgs>(args: Prisma.SelectSubset<T, Historial_visitasUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends Historial_visitasUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, Historial_visitasUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends Historial_visitasUpsertArgs>(args: Prisma.SelectSubset<T, Historial_visitasUpsertArgs<ExtArgs>>): Prisma.Prisma__Historial_visitasClient<runtime.Types.Result.GetResult<Prisma.$Historial_visitasPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends Historial_visitasCountArgs>(args?: Prisma.Subset<T, Historial_visitasCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Historial_visitasCountAggregateOutputType> : number>;
    aggregate<T extends Historial_visitasAggregateArgs>(args: Prisma.Subset<T, Historial_visitasAggregateArgs>): Prisma.PrismaPromise<GetHistorial_visitasAggregateType<T>>;
    groupBy<T extends Historial_visitasGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: Historial_visitasGroupByArgs['orderBy'];
    } : {
        orderBy?: Historial_visitasGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, Historial_visitasGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHistorial_visitasGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: Historial_visitasFieldRefs;
}
export interface Prisma__Historial_visitasClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    mascota<T extends Prisma.MascotaDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MascotaDefaultArgs<ExtArgs>>): Prisma.Prisma__MascotaClient<runtime.Types.Result.GetResult<Prisma.$MascotaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    veterinario<T extends Prisma.VeterinarioDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VeterinarioDefaultArgs<ExtArgs>>): Prisma.Prisma__VeterinarioClient<runtime.Types.Result.GetResult<Prisma.$VeterinarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    receta<T extends Prisma.Historial_visitas$recetaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Historial_visitas$recetaArgs<ExtArgs>>): Prisma.Prisma__RecetaClient<runtime.Types.Result.GetResult<Prisma.$RecetaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface Historial_visitasFieldRefs {
    readonly id: Prisma.FieldRef<"Historial_visitas", 'Int'>;
    readonly mascota_id: Prisma.FieldRef<"Historial_visitas", 'Int'>;
    readonly fecha: Prisma.FieldRef<"Historial_visitas", 'DateTime'>;
    readonly veterinario_id: Prisma.FieldRef<"Historial_visitas", 'Int'>;
    readonly receta_id: Prisma.FieldRef<"Historial_visitas", 'Int'>;
    readonly motivo: Prisma.FieldRef<"Historial_visitas", 'String'>;
    readonly diagnostico: Prisma.FieldRef<"Historial_visitas", 'String'>;
    readonly tratamiento: Prisma.FieldRef<"Historial_visitas", 'String'>;
}
export type Historial_visitasFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelect<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    include?: Prisma.Historial_visitasInclude<ExtArgs> | null;
    where: Prisma.Historial_visitasWhereUniqueInput;
};
export type Historial_visitasFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelect<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    include?: Prisma.Historial_visitasInclude<ExtArgs> | null;
    where: Prisma.Historial_visitasWhereUniqueInput;
};
export type Historial_visitasFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Historial_visitasFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Historial_visitasFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Historial_visitasCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelect<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    include?: Prisma.Historial_visitasInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.Historial_visitasCreateInput, Prisma.Historial_visitasUncheckedCreateInput>;
};
export type Historial_visitasCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.Historial_visitasCreateManyInput | Prisma.Historial_visitasCreateManyInput[];
    skipDuplicates?: boolean;
};
export type Historial_visitasCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    data: Prisma.Historial_visitasCreateManyInput | Prisma.Historial_visitasCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.Historial_visitasIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type Historial_visitasUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelect<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    include?: Prisma.Historial_visitasInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.Historial_visitasUpdateInput, Prisma.Historial_visitasUncheckedUpdateInput>;
    where: Prisma.Historial_visitasWhereUniqueInput;
};
export type Historial_visitasUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.Historial_visitasUpdateManyMutationInput, Prisma.Historial_visitasUncheckedUpdateManyInput>;
    where?: Prisma.Historial_visitasWhereInput;
    limit?: number;
};
export type Historial_visitasUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.Historial_visitasUpdateManyMutationInput, Prisma.Historial_visitasUncheckedUpdateManyInput>;
    where?: Prisma.Historial_visitasWhereInput;
    limit?: number;
    include?: Prisma.Historial_visitasIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type Historial_visitasUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelect<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    include?: Prisma.Historial_visitasInclude<ExtArgs> | null;
    where: Prisma.Historial_visitasWhereUniqueInput;
    create: Prisma.XOR<Prisma.Historial_visitasCreateInput, Prisma.Historial_visitasUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.Historial_visitasUpdateInput, Prisma.Historial_visitasUncheckedUpdateInput>;
};
export type Historial_visitasDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelect<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    include?: Prisma.Historial_visitasInclude<ExtArgs> | null;
    where: Prisma.Historial_visitasWhereUniqueInput;
};
export type Historial_visitasDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.Historial_visitasWhereInput;
    limit?: number;
};
export type Historial_visitas$recetaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecetaSelect<ExtArgs> | null;
    omit?: Prisma.RecetaOmit<ExtArgs> | null;
    include?: Prisma.RecetaInclude<ExtArgs> | null;
    where?: Prisma.RecetaWhereInput;
};
export type Historial_visitasDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Historial_visitasSelect<ExtArgs> | null;
    omit?: Prisma.Historial_visitasOmit<ExtArgs> | null;
    include?: Prisma.Historial_visitasInclude<ExtArgs> | null;
};
