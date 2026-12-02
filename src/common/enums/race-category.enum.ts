export enum RaceCategory {
    K_3 = '3K',
    K_5 = '5K',
    K_8 = '8K',
}

export enum RaceAmount {
    K_3 = 399,
    K_5 = 499,
    K_8 = 599,
}

export const RaceCategoryDisplayMap: Record<string, string> = {
    [RaceCategory.K_3]: '3K Run',
    [RaceCategory.K_5]: '5K Run',
    [RaceCategory.K_8]: '8K Run',
};

export const RaceCategoryAmountMap: Record<string, number> = {
    [RaceCategory.K_3]: RaceAmount.K_3,
    [RaceCategory.K_5]: RaceAmount.K_5,
    [RaceCategory.K_8]: RaceAmount.K_8,
    '3K RUN': RaceAmount.K_3,
    '5K RUN': RaceAmount.K_5,
    '8K RUN': RaceAmount.K_8,
};
