export const SortOrderType = {
    ASC: 'A-Z',
    DESC: 'Z-A',
    PRICE_ASC: 'Price ASC',
    PRICE_DESC: 'Price Desc'
} as const;

export type SortOrderType = typeof SortOrderType[keyof typeof SortOrderType];