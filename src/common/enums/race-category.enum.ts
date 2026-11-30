export enum RaceCategory {
    KM_10 = '10 KM',
    KM_5 = '5 KM',
    KM_3 = '3 KM',
    KM_1_5 = '1.5 KM', // Retained for backwards compatibility with existing database records
}

export enum RaceAmount {
    KM_10 = 600,
    KM_5 = 400,
    KM_3 = 350,
    KM_1_5 = 350, // Retained for backwards compatibility
}

export const RaceCategoryAmountMap: Record<string, number> = {
    [RaceCategory.KM_10]: RaceAmount.KM_10,
    [RaceCategory.KM_5]: RaceAmount.KM_5,
    [RaceCategory.KM_3]: RaceAmount.KM_3,
    [RaceCategory.KM_1_5]: RaceAmount.KM_1_5,
    // Mapping for raw inputs provided in the request
    '10KM': RaceAmount.KM_10,
    '5KM': RaceAmount.KM_5,
    '3KM': RaceAmount.KM_3,
    '1.5KM': RaceAmount.KM_1_5,
    '10': RaceAmount.KM_10,
    '5': RaceAmount.KM_5,
    '3': RaceAmount.KM_3,
    '1.5': RaceAmount.KM_1_5,
};
