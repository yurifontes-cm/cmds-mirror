import {mount, shallow} from 'enzyme';
import React from 'react';
import { SkeletonLoader } from './SkeletonLoader';
import { SkeletonLoaderRow } from './SkeletonLoaderRow';
import { SkeletonLoaderItem } from './SkeletonLoaderItem';

/**
 * TESTS
 * it should render correctly
 * it should accept children
 */
describe('SkeletonLoader', () => {
    it('applies pixel width to item', () => {
        const wrapper = mount(
            <SkeletonLoader>
                <SkeletonLoaderItem width="60px" />
            </SkeletonLoader>
        );

        expect(wrapper.find('.cmds-skeleton-loader__row-item').props().style.width).toEqual('60px');
    });

    it('applies percentage width to item', () => {
        const wrapper = mount(
            <SkeletonLoader>
                <SkeletonLoaderItem width="40%" />
            </SkeletonLoader>
        );

        expect(wrapper.find('.cmds-skeleton-loader__row-item').props().style.width).toEqual('40%');
    });
});
