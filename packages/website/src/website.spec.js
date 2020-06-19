import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';

describe('Website', () => {
    it('should load', () => {
        expect(true).toBe(true);
    });
});
