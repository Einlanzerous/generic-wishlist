declare module 'sortablejs' {
  export interface SortableEvent extends Event {
    to: HTMLElement;
    from: HTMLElement;
    item: HTMLElement;
    clone: HTMLElement;
    oldIndex: number | undefined;
    newIndex: number | undefined;
    oldDraggableIndex: number | undefined;
    newDraggableIndex: number | undefined;
    pullMode: 'clone' | boolean | undefined;
  }

  export interface SortableOptions {
    group?: string | {
      name: string;
      pull?: boolean | 'clone' | ((to: Sortable, from: Sortable, dragEl: HTMLElement, evt: SortableEvent) => boolean | 'clone');
      put?: boolean | string[] | ((to: Sortable, from: Sortable, dragEl: HTMLElement, evt: SortableEvent) => boolean);
    };
    sort?: boolean;
    delay?: number;
    delayOnTouchOnly?: boolean;
    touchStartThreshold?: number;
    disabled?: boolean;
    store?: {
      get: (sortable: Sortable) => string[];
      set: (sortable: Sortable) => void;
    };
    animation?: number;
    easing?: string;
    handle?: string;
    filter?: string;
    draggable?: string;
    dataIdAttr?: string;
    ghostClass?: string;
    chosenClass?: string;
    dragClass?: string;
    swapThreshold?: number;
    invertSwap?: boolean;
    invertedSwapThreshold?: number;
    direction?: 'vertical' | 'horizontal';
    forceFallback?: boolean;
    fallbackClass?: string;
    fallbackOnBody?: boolean;
    fallbackTolerance?: number;
    dragoverBubble?: boolean;
    removeCloneOnHide?: boolean;
    emptyInsertThreshold?: number;
    onStart?: (event: SortableEvent) => void;
    onEnd?: (event: SortableEvent) => void;
    onAdd?: (event: SortableEvent) => void;
    onUpdate?: (event: SortableEvent) => void;
    onSort?: (event: SortableEvent) => void;
    onRemove?: (event: SortableEvent) => void;
    onFilter?: (event: SortableEvent) => void;
    onMove?: (event: SortableEvent, originalEvent: Event) => boolean | -1 | 1;
    onClone?: (event: SortableEvent) => void;
    onChange?: (event: SortableEvent) => void;
  }

  export default class Sortable {
    constructor(el: HTMLElement, options?: SortableOptions);
    option<K extends keyof SortableOptions>(name: K, value?: SortableOptions[K]): SortableOptions[K] | void;
    closest(el: HTMLElement, selector?: string): HTMLElement | null;
    toArray(): string[];
    sort(order: string[]): void;
    save(): void;
    destroy(): void;
  }
}
