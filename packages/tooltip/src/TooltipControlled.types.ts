export type Position =
    | 'bottom-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'left-middle'
    | 'right-middle'
    | 'top-center'
    | 'top-left'
    | 'top-right';

export interface TooltipOffsetStyle {
    offset?: number;
    position: Position;
}

export interface ArrowDirectionDictionary {
    [key: string]: Position;
}

export interface TooltipDirectionDictionary {
    [key: string]: object;
}
