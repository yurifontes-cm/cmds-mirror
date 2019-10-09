import {BannerPreview} from './BannerPreview';
import {ButtonPreview} from './ButtonPreview';
import {ChoicePreview} from './ChoicePreview';
import {InputPreview} from './InputPreview';
import {SelectPreview} from './SelectPreview';
import {TextareaPreview} from './TextareaPreview';
import {TogglePreview} from './TogglePreview';
import {TypeaheadPreview} from './TypeaheadPreview';

export const componentPreviewRegister = {
    Banner: BannerPreview,
    Button: ButtonPreview,
    Choice: ChoicePreview,
    Input: InputPreview,
    Select: SelectPreview,
    Textarea: TextareaPreview,
    Toggle: TogglePreview,
    Typeahead: TypeaheadPreview,
};
