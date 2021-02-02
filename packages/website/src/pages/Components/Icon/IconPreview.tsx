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
    ExternalLinkIcon,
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
                <AddIcon size={SIZE} />
                <p>Add</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ArrowDownIcon size={SIZE} />
                <p>ArrowDown</p>
            </div>
            {/* <div className="cmds-docs-icon-preview__icon">
                <BackIcon size={SIZE} />
                <p>Back</p>
            </div> */}
            <div className="cmds-docs-icon-preview__icon">
                <HorizontalArrowIcon size={SIZE} />
                <p>HorizontalArrowIcon</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CalendarIcon size={SIZE} />
                <p>Calendar</p>
            </div>

            {/* Row 2 */}
            <div className="cmds-docs-icon-preview__icon">
                <CloseCircleIcon size={SIZE} />
                <p>CloseCircle</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CloseDropdownIcon size={SIZE} />
                <p>CloseDropdown</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CautionIcon size={SIZE} />
                <p>Caution</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CheckIcon size={SIZE} />
                <p>Check</p>
            </div>

            {/* Row 3 */}
            <div className="cmds-docs-icon-preview__icon">
                <CloseIcon size={SIZE} />
                <p>Close</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CopyIcon size={SIZE} />
                <p>Copy</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <DeleteIcon size={SIZE} />
                <p>Delete</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <DownloadIcon size={SIZE} />
                <p>Download</p>
            </div>

            {/* Row 4 */}
            <div className="cmds-docs-icon-preview__icon">
                <EditIcon size={SIZE} />
                <p>Edit</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ExternalLinkIcon size={SIZE} />
                <p>ExternalLink</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <HideIcon size={SIZE} />
                <p>Hide</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <InfoIcon size={SIZE} />
                <p>Info</p>
            </div>

            {/* Row 5 */}
            <div className="cmds-docs-icon-preview__icon">
                <ListIcon size={SIZE} />
                <p>List</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <OpenDropdownIcon size={SIZE} />
                <p>OpenDropdown</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <OverflowIcon size={SIZE} />
                <p>Overflow</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <PreviewIcon size={SIZE} />
                <p>Preview</p>
            </div>

            {/* Row 6 */}
            <div className="cmds-docs-icon-preview__icon">
                <RemoveIcon size={SIZE} />
                <p>Remove</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ResetIcon size={SIZE} />
                <p>Reset</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <SearchIcon size={SIZE} />
                <p>Search</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <StarIcon size={SIZE} />
                <p>Star</p>
            </div>

            {/* Row 7 */}
            <div className="cmds-docs-icon-preview__icon">
                <TagIcon size={SIZE} />
                <p>Tag</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ThumbnailIcon size={SIZE} />
                <p>ThumbnailIcon</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <TickIcon size={SIZE} isActive={true} />
                <p>TickIcon</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <UserCheckIcon size={SIZE} />
                <p>UserCheckIcon</p>
            </div>

            {/* Row 8 */}
            <div className="cmds-docs-icon-preview__icon">
                <UserCrossIcon size={SIZE} />
                <p>UserCrossIcon</p>
            </div>
        </div>
    );
};

export {IconPreview};
