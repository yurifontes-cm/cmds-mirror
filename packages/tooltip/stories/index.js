import React from 'react';

import {storiesOf} from '@storybook/react';

import {Tooltip} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Tooltip', module)
    .add('default (CSS controlled)', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>The Maine</strong></p>
                <Tooltip>Hey I’m just a little tooltip! 👋</Tooltip>
            </div>
        </div>
    ))
    .add('inline text', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>
                Hover over <div className="cmds-tooltip-wrapper">
                    <strong>this text here</strong>
                    <Tooltip>Hey I’m just a little tooltip! 👋</Tooltip>
                </div> please
            </h2>
        </div>
    ))
    .add('always visible', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <div className="cmds-tooltip-wrapper">
                <p>The Maine</p>
                <Tooltip
                    cssControlled={false}
                    isActive={true}
                >
                    Lovely Little Lonely
                </Tooltip>
            </div>
        </div>
    ))
    .add('always hidden', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <p>There is no tooltip here.</p>
            <Tooltip
                cssControlled={false}
                isActive={false}
            >
                You should not see me, otherwise something is wrong.
            </Tooltip>
        </div>
    ));

storiesOf('tooltip positions', module)
    .add('default (bottom-center)', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip>Good morning hello! 😸</Tooltip>
            </div>
        </div>
    ))
    .add('bottom-left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="bottom-left">Woah, can you see me? 😅</Tooltip>
            </div>
        </div>
    ))
    .add('bottom-right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="bottom-right">IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘</Tooltip>
            </div>
        </div>
    ))
    .add('left-middle', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="left-middle">Do you remember? 💭</Tooltip>
            </div>
        </div>
    ))
    .add('right-middle', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="right-middle">Happy new year 🎉</Tooltip>
            </div>
        </div>
    ))
    .add('top-center', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="top-center">You are the dancing queen / king 👑</Tooltip>
            </div>
        </div>
    ))
    .add('top-left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="top-left">wake me up before you go-go 🌞</Tooltip>
            </div>
        </div>
    ))
    .add('top-right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="top-right">here comes the sun dudududu ⛅️</Tooltip>
            </div>
        </div>
    ));


storiesOf('text amount', module)
    .add('one string', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip>Good morning hello! 😸</Tooltip>
            </div>
        </div>
    ))
    .add('two paragraphs', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip>
                    <p>Good morning hello! 😸</p>
                    <p>Good evening goodbye! 😽</p>
                </Tooltip>
            </div>
        </div>
    ));


storiesOf('width specified', module)
    .add('50 pixels', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip width="50">Hi. 😸</Tooltip>
            </div>
        </div>
    ))
    .add('400 pixels', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip width="400">
                    <p>Coraline discovered the door a little while after they moved into the house.</p>
                    <p>It was a very old house -- it had an attic under the roof and a cellar under the ground and an overgrown garden with huge old trees in it.</p>
                    <p>Coraline’s family didn’t own all of the house, it was too big for that. Instead they owned part of it.</p>
                    <p>There were other people who lived in the old house.</p>
                </Tooltip>
            </div>
        </div>
    ))
    .add('just being an idiot', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip
                    position="bottom-left"
                    width="1000"
                >
                    <p style={{fontSize: '10rem', textAlign: 'center'}}>PRO TIP</p>
                </Tooltip>
            </div>
        </div>
    ));
