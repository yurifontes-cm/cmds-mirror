/**
 * Hello pilgrim.
 *
 * In our endeavours to banish PureComponent from the Icons,
 * we must leave these tests behind until the moment we conquer
 * the icon conversion.
 *
 * After defeating the PureComponent, we must update these
 * tests accordingly. Notably, the use of snapshots does not
 * satisfy our dexterity levels.
 *
 * Modern English version:
 * We need to improve these tests after converting the Icons
 * from being PureComponents. In particular, the use of `color`
 * was broken and not fixed until 23/04/2021, so these tests
 * didn’t even work effectively because they all passed. 😳
 */

import React from 'react';
import {
    MultiStateIcon,
    AddIcon,
    ArrowDownIcon,
    ArrowRightIcon,
    BackIcon,
    CalendarIcon,
    CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseCircleIcon,
    CloseDropdownIcon,
    CloseIcon,
    CopyIcon,
    DeleteIcon,
    DownloadIcon,
    EditIcon,
    ExternalLinkIcon,
    HideIcon,
    HorizontalArrowIcon,
    Icon,
    InfoIcon,
    ListIcon,
    OpenDropdownIcon,
    OverflowIcon,
    PreviewIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    StarIcon,
    StarFilledIcon,
    StepsIcon,
    TagIcon,
    ThumbnailIcon,
    TickIcon,
    UserCheckIcon,
    UserCrossIcon,
    UserIcon,
    LightbulbIcon,
} from './index';

import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

describe('Icon', () => {
    it('should render AddIcon', () => {
        const {container} = render(<AddIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render ArrowDownIcon', () => {
        const {container} = render(<ArrowDownIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render ArrowRightIcon', () => {
        const {container} = render(<ArrowRightIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render BackIcon', () => {
        const {container} = render(<BackIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render CalendarIcon', () => {
        const {container} = render(<CalendarIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render CaretIcon', () => {
        const {container} = render(<CaretIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render CautionIcon', () => {
        const {container} = render(<CautionIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render CheckIcon', () => {
        const {container} = render(<CheckIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render CloseCircleIcon', () => {
        const {container} = render(<CloseCircleIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render CloseDropdownIcon', () => {
        const {container} = render(<CloseDropdownIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render CloseIcon', () => {
        const {container} = render(<CloseIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render CopyIcon', () => {
        const {container} = render(<CopyIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render DeleteIcon', () => {
        const {container} = render(<DeleteIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render DownloadIcon', () => {
        const {container} = render(<DownloadIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render EditIcon', () => {
        const {container} = render(<EditIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render ExternalLinkIcon', () => {
        const {container} = render(<ExternalLinkIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render HideIcon', () => {
        const {container} = render(<HideIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render HorizontalArrowIcon', () => {
        const {container} = render(<HorizontalArrowIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render InfoIcon', () => {
        const {container} = render(<InfoIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render ListIcon', () => {
        const {container} = render(<ListIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render OpenDropdownIcon', () => {
        const {container} = render(<OpenDropdownIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render OverflowIcon', () => {
        const {container} = render(<OverflowIcon size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render PreviewIcon', () => {
        const {container} = render(<PreviewIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render RemoveIcon', () => {
        const {container} = render(<RemoveIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render ResetIcon', () => {
        const {container} = render(<ResetIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render SearchIcon', () => {
        const {container} = render(<SearchIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render StarIcon', () => {
        const {container} = render(<StarIcon size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render StarFilledIcon', () => {
        const {container} = render(<StarFilledIcon size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render StepsIcon', () => {
        const {container} = render(<StepsIcon step={2} />);

        expect(container).toMatchSnapshot();
    });

    it('should render TagIcon', () => {
        const {container} = render(<TagIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render ThumbnailIcon', () => {
        const {container} = render(<ThumbnailIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render TickIcon', () => {
        const {container} = render(<TickIcon color="red" size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render UserCheckIcon', () => {
        const {container} = render(<UserCheckIcon size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render UserCrossIcon', () => {
        const {container} = render(<UserCrossIcon size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render UserIcon', () => {
        const {container} = render(<UserIcon size="16" />);

        expect(container).toMatchSnapshot();
    });

    it('should render LightbulbIcon', () => {
        const {container} = render(<LightbulbIcon size="16" />);

        expect(container).toMatchSnapshot();
    });
});

describe('Icon with custom size', () => {
    it('should render 78px styling', () => {
        const {container} = render(<DownloadIcon size="78px" />);

        expect(container.querySelector('.cmds-icon')).toHaveStyle(`width: 78px`);
        expect(container.querySelector('.cmds-icon')).toHaveStyle(`height: 78px`);
    });

    it('should render 60rem styling', () => {
        const {container} = render(<DownloadIcon size="60rem" />);

        expect(container.querySelector('.cmds-icon')).toHaveStyle(`width: 60rem`);
        expect(container.querySelector('.cmds-icon')).toHaveStyle(`height: 60rem`);
    });
});


describe('MultiStateIcon', () => {
    it('should render correct icon', () => {
        const {container} = render(<MultiStateIcon size="x-large" state="active" symbol="star" size="small" />);

        expect(container).toMatchSnapshot();
    });

    it('should render correct state', () => {
        const {container} = render(<MultiStateIcon size="x-large" symbol="tick" state="inactive" />);

        expect(container).toMatchSnapshot();
        expect(container.querySelector('.cmds-multi-state-icon--state-inactive')).toBeTruthy();
    });

    it('should render correct icon and size', () => {
        const {container} = render(<MultiStateIcon size="x-large" state="active" symbol="tick" size="small" />);

        expect(container).toMatchSnapshot();
        expect(container.querySelector('.cmds-icon--size-small')).toBeTruthy();
    });

    it('should render isInlineBlock and label passed in', () => {
        const {container} = render(<MultiStateIcon size="x-large" state="active" symbol="tick" size="small" isInlineBlock={false} label="Test label" />);

        expect(container).toMatchSnapshot();
        expect(container.querySelector('.cmds-icon--block')).toBeTruthy();
        expect(container.querySelector('.cmds-multi-state-icon .cmds-icon').getAttribute('aria-label')).toEqual('Test label');
    });

    it('should not render colour passed in', () => {
        const {container} = render(<MultiStateIcon size="x-large" state="active" symbol="star" color="pink" />);

        expect(container.querySelector('.cmds-multi-state-icon .cmds-icon').getAttribute('fill')).toEqual('#fb911b');
        expect(container.querySelector('.cmds-multi-state-icon .cmds-icon').getAttribute('fill')).not.toEqual('pink');
    });
});