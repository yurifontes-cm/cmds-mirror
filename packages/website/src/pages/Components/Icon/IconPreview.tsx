import React, {useEffect, useState} from 'react';
import {
    Icon,
    AddIcon,
    ArrowDownIcon,
    BackIcon,
    CalendarIcon,
    CloseCircleIcon,
    CloseDropdownIcon,
    // CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseIcon,
    CopyIcon,
    DownloadIcon,
    DeleteIcon,
    EditIcon,
    HideIcon,
    HorizontalArrowIcon,
    InfoIcon,
    ListIcon,
    OpenDropdownIcon,
    OverflowIcon,
    PreviewIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    StarIcon,
    StepsIcon,
    TagIcon,
    ThumbnailIcon,
    TickIcon,
    UserCheckIcon,
    UserCrossIcon,
} from '@cmds/icon';
import './IconPreview.css';

const SIZE = 'medium';

const IconPreview = () => {
    return (
        <div className="cmds-docs-icon-preview">
            <div className="cmds-docs-icon-preview__icon">
                <AddIcon size={SIZE} isInlineBlock={true} />
                <p>Add</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ArrowDownIcon size={SIZE} isInlineBlock={true} />
                <p>ArrowDown</p>
            </div>
            {/* <div className="cmds-docs-icon-preview__icon">
                <BackIcon size={SIZE} isInlineBlock={true} />
                <p>Back</p>
            </div> */}
            <div className="cmds-docs-icon-preview__icon">
                <HorizontalArrowIcon size={SIZE} isInlineBlock={true} />
                <p>HorizontalArrowIcon</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CalendarIcon size={SIZE} isInlineBlock={true} />
                <p>Calendar</p>
            </div>

            {/* Row 2 */}
            <div className="cmds-docs-icon-preview__icon">
                <CloseCircleIcon size={SIZE} isInlineBlock={true} />
                <p>CloseCircle</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CloseDropdownIcon size={SIZE} isInlineBlock={true} />
                <p>CloseDropdown</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CautionIcon size={SIZE} isInlineBlock={true} />
                <p>Caution</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CheckIcon size={SIZE} isInlineBlock={true} />
                <p>Check</p>
            </div>

            {/* Row 3 */}
            <div className="cmds-docs-icon-preview__icon">
                <CloseIcon size={SIZE} isInlineBlock={true} />
                <p>Close</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CopyIcon size={SIZE} isInlineBlock={true} />
                <p>Copy</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <DeleteIcon size={SIZE} isInlineBlock={true} />
                <p>Delete</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <DownloadIcon size={SIZE} isInlineBlock={true} />
                <p>Download</p>
            </div>

            {/* Row 4 */}
            <div className="cmds-docs-icon-preview__icon">
                <EditIcon size={SIZE} isInlineBlock={true} />
                <p>Edit</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <HideIcon size={SIZE} isInlineBlock={true} />
                <p>Hide</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <InfoIcon size={SIZE} isInlineBlock={true} />
                <p>Info</p>
            </div>

            {/* Row 5 */}
            <div className="cmds-docs-icon-preview__icon">
                <ListIcon size={SIZE} isInlineBlock={true} />
                <p>List</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <OpenDropdownIcon size={SIZE} isInlineBlock={true} />
                <p>OpenDropdown</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <OverflowIcon size={SIZE} isInlineBlock={true} />
                <p>Overflow</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <PreviewIcon size={SIZE} isInlineBlock={true} />
                <p>Preview</p>
            </div>

            {/* Row 6 */}
            <div className="cmds-docs-icon-preview__icon">
                <RemoveIcon size={SIZE} isInlineBlock={true} />
                <p>Remove</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ResetIcon size={SIZE} isInlineBlock={true} />
                <p>Reset</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <SearchIcon size={SIZE} isInlineBlock={true} />
                <p>Search</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <StarIcon size={SIZE} isInlineBlock={true} />
                <p>Star</p>
            </div>

            {/* Row 7 */}
            <div className="cmds-docs-icon-preview__icon">
                <TagIcon size={SIZE} isInlineBlock={true} />
                <p>Tag</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ThumbnailIcon size={SIZE} isInlineBlock={true} />
                <p>Thumbnail</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <TickIcon size={SIZE} isInlineBlock={true} isActive={true} />
                <p>Tick</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <UserCheckIcon size={SIZE} isInlineBlock={true} />
                <p>UserCheck</p>
            </div>

            {/* Row 8 */}
            <div className="cmds-docs-icon-preview__icon">
                <UserCrossIcon size={SIZE} isInlineBlock={true} />
                <p>UserCross</p>
            </div>
        </div>
    );
};

export {IconPreview};
