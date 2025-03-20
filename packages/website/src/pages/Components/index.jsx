import React, {useEffect, useState} from 'react';
import {ActionBarDocument} from './ActionBar';
import {BannerDocument} from './Banner';
import {BoxDocument} from './Box';
import {ButtonDocument} from './Button';
import {CardDocument} from './Card';
import {CalendarDocument} from './Calendar';
import {ChoiceDocument} from './Choice';
import {CmHeaderDocument} from './CmHeader';
import {CodeblockDocument} from './Codeblock';
import {ColorpickerDocument} from './Colorpicker';
import {DatepickerDocument} from './Datepicker';
import {InputDocument} from './Input';
import {DividerDocument} from './Divider';
import {InlineDialogDocument} from './InlineDialog';
import {LozengeDocument} from './Lozenge';
import {OverflowMenuDocument} from './OverflowMenu';
import {ProgressDocument} from './Progress';
import {SelectDocument} from './Select';
import {SkeletonLoaderDocument} from './SkeletonLoader';
import {SpacingDocument} from './Spacing';
import {SpinnerDocument} from './Spinner';
import {TableDocument} from './Table';
import {TabsDocument} from './Tabs';
import {TextareaDocument} from './Textarea';
import {ToastDocument} from './Toast';
import {ToggleDocument} from './Toggle';
import {TooltipDocument} from './Tooltip';
import {TypeaheadDocument} from './Typeahead';
import {DialogDocument} from './Dialog';
import {IconDocument} from './Icon';
import {FormLabelDocument} from './FormLabel';
import {TagDocument} from './Tag';
import {DrinksMenuDocument} from './DrinksMenu';
import {SnackbarDocument} from './Snackbar';
import {AvatarDocument} from './Avatar';
import {SubNavigationDocument} from './SubNavigation/SubNavigationDocument';
import {RadioDocument} from './Radio/RadioDocument';
import {CheckboxDocument} from './Checkbox';
import {FileInputDocument} from './FileInput';

export const componentDocumentRegister = {
    ActionBar: ActionBarDocument,
    Avatar: AvatarDocument,
    Banner: BannerDocument,
    Box: BoxDocument,
    Button: ButtonDocument,
    Card: CardDocument,
    Calendar: CalendarDocument,
    Choice: ChoiceDocument,
    CmHeader: CmHeaderDocument,
    Codeblock: CodeblockDocument,
    Colorpicker: ColorpickerDocument,
    Datepicker: DatepickerDocument,
    Divider: DividerDocument,
    DrinksMenu: DrinksMenuDocument,
    Input: InputDocument,
    InlineDialog: InlineDialogDocument,
    Lozenge: LozengeDocument,
    OverflowMenu: OverflowMenuDocument,
    Progress: ProgressDocument,
    Select: SelectDocument,
    SkeletonLoader: SkeletonLoaderDocument,
    Snackbar: SnackbarDocument,
    Spacing: SpacingDocument,
    Spinner: SpinnerDocument,
    Table: TableDocument,
    Tabs: TabsDocument,
    Textarea: TextareaDocument,
    Toast: ToastDocument,
    Toggle: ToggleDocument,
    Tooltip: TooltipDocument,
    Typeahead: TypeaheadDocument,
    Dialog: DialogDocument,
    Icon: IconDocument,
    FormLabel: FormLabelDocument,
    Tag: TagDocument,
    SubNavigation: SubNavigationDocument,
    Radio: RadioDocument,
    Checkbox: CheckboxDocument,
    FileInput: FileInputDocument,
};

export const LoadingComponent = ({name, routeProps}) => {
    const ComponentDocument = componentDocumentRegister[name];

    return (
        <div>
            <ComponentDocument routeProps={routeProps} />
        </div>
    );
};
