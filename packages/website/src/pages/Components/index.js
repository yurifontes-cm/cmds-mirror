import React, {useEffect, useState} from 'react';
import {ActionBarDocument} from './ActionBar';
import {ActivityGaugeDocument} from './ActivityGauge';
import {BannerDocument} from './Banner';
import {BarChartDocument} from './BarChart';
import {BoxDocument} from './Box';
import {ButtonDocument} from './Button';
import {CardDocument} from './Card';
import {CalendarDocument} from './Calendar';
import {ChartLegendDocument} from './ChartLegend';
import {ChoiceDocument} from './Choice';
import {CmHeaderDocument} from './CmHeader';
import {CodeblockDocument} from './Codeblock';
import {ColorpickerDocument} from './Colorpicker';
import {DatepickerDocument} from './Datepicker';
import {EditInlineDocument} from './EditInline';
import {InputDocument} from './Input';
import {DividerDocument} from './Divider';
import {InlineDialogDocument} from './InlineDialog';
import {LozengeDocument} from './Lozenge';
import {ModalDocument} from './Modal';
import {OverflowMenuDocument} from './OverflowMenu';
import {ProgressDocument} from './Progress';
import {SelectDocument} from './Select';
import {SkeletonLoaderDocument} from './SkeletonLoader';
import {SpacingDocument} from './Spacing';
import {SpinnerDocument} from './Spinner';
import {StatisticDocument} from './Statistic';
import {StatusBadgeDocument} from './StatusBadge';
import {StatusBarDocument} from './StatusBar';
import {StepsDocument} from './Steps';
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
import {BrowserSupportDocument} from './BrowserSupport';
import {SnackbarDocument} from './Snackbar';
import {AvatarDocument} from './Avatar';
import {SubNavigationDocument} from './SubNavigation/SubNavigationDocument';
import {RadioDocument} from './Radio/RadioDocument';
import {CheckboxDocument} from './Checkbox';
import {FileInputDocument} from './FileInput';

export const componentDocumentRegister = {
    ActionBar: ActionBarDocument,
    ActivityGauge: ActivityGaugeDocument,
    Avatar: AvatarDocument,
    BrowserSupport: BrowserSupportDocument,
    Banner: BannerDocument,
    BarChart: BarChartDocument,
    Box: BoxDocument,
    Button: ButtonDocument,
    Card: CardDocument,
    Calendar: CalendarDocument,
    ChartLegend: ChartLegendDocument,
    Choice: ChoiceDocument,
    CmHeader: CmHeaderDocument,
    Codeblock: CodeblockDocument,
    Colorpicker: ColorpickerDocument,
    Datepicker: DatepickerDocument,
    EditInline: EditInlineDocument,
    Divider: DividerDocument,
    DrinksMenu: DrinksMenuDocument,
    Input: InputDocument,
    InlineDialog: InlineDialogDocument,
    Lozenge: LozengeDocument,
    Modal: ModalDocument,
    OverflowMenu: OverflowMenuDocument,
    Progress: ProgressDocument,
    Select: SelectDocument,
    SkeletonLoader: SkeletonLoaderDocument,
    Snackbar: SnackbarDocument,
    Spacing: SpacingDocument,
    Spinner: SpinnerDocument,
    Statistic: StatisticDocument,
    StatusBadge: StatusBadgeDocument,
    StatusBar: StatusBarDocument,
    Steps: StepsDocument,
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
