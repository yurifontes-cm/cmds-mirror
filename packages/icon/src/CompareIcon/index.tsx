import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}
/* eslint-disable max-len */
class CompareIcon extends PureComponent<Props, {}> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon viewBox="0 0 512 512" {...this.props} fill="none">
                <path
                    d="M346 111c80.081 0 145 64.919 145 145s-64.919 145-145 145c-33.45 0-64.254-11.326-88.787-30.353l-.709.353h-.01l-1.313-.66C230.584 389.552 199.63 401 166 401c-80.081 0-145-64.919-145-145s64.919-145 145-145c34.005 0 65.276 11.705 90.003 31.307C280.725 122.705 311.996 111 346 111zm-.383 35.5c-21.169 0-40.934 6.007-57.686 16.41C322.871 188.283 344 221.344 344 257.5c0 35.377-20.229 67.79-53.828 92.94 16.26 9.572 35.212 15.06 55.445 15.06 60.475 0 109.5-49.025 109.5-109.5s-49.025-109.5-109.5-109.5zm-179.734-.383c-60.475 0-109.5 49.025-109.5 109.5s49.025 109.5 109.5 109.5c20.465 0 39.618-5.614 56.005-15.386C188.85 324.681 169 292.544 169 257.5c0-36.012 20.962-68.954 55.652-94.289-16.979-10.824-37.142-17.094-58.77-17.094z"
                    fill="currentColor"
                    fillRule="evenodd"
            />
            </Icon>
        );
    }
}

export {CompareIcon};
/* eslint-disable max-len */
