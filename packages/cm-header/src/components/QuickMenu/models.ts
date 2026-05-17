export interface CmGlobalPathResult {
    id: string;
    displayText: string;
    keywords: string[];
    path: string;
    searchKey: string;
}

export enum GlobalSearchType {
    GlobalPath = 'Global Path',
    Searchable = 'Searchable',
}

export interface GlobalSearchResult {
    id: string;
    displayText: string;
    keywords: string[];
    path: string;
    searchKey: string;
    searchType: string;
}

export const ToGlobalSearchResult = (
    globalPathResult: CmGlobalPathResult,
    globalSearchType?: GlobalSearchType
): GlobalSearchResult => {
    return {
        id: globalPathResult.id,
        displayText: globalPathResult.displayText,
        keywords: globalPathResult.keywords,
        path: globalPathResult.path,
        searchKey: globalPathResult.searchKey,
        searchType: globalSearchType ?? GlobalSearchType.GlobalPath,
    };
};
