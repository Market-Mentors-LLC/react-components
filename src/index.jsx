import React from 'react';
import { render } from 'react-dom';
import { EditorBlockContainer } from './components/EditorBlockContainer/index';
import { BlockSettingsContainer } from './components/BlockSettingsContainer/index';
import * as Icons from './components/Icon/index';
import { ToggleControl } from './components/ToggleControl';
import { useState } from 'react';

import { MMLogo } from './../build/MMLogo';

import { Clipper } from './components/Clipper/index';

import { Bezier } from 'bezier-js';
import { Canvas } from './Canvas';
import { HTMLElementWrapper } from './utils';

import './styles.css';



const EditorBlock = ( props ) => {
    const { children } = props;
    const [active, setActive] = useState( false );
    const toggleSettings = () => {
        setActive( !active );
    };

    const blockSettings = <BlockSettingsContainer onClick={toggleSettings} active={active} >
        <div>TEST!</div>
        <ToggleControl
            tag={'test'}
            initialState={true}
            onChange={( x ) => { console.log( x ); }}
        />
    </BlockSettingsContainer>;

    return <EditorBlockContainer blockName={'TEST'} blockSettings={blockSettings} >
        <div>TESTTESTTEST!DIVTEST</div>
        <Icons.Icons8CloudLightning color={'#11d'} />
    </EditorBlockContainer>;
};

const EditorBlock2 = ( props ) => {
    const { children } = props;
    const [active, setActive] = useState( false );
    const toggleSettings = () => {
        setActive( !active );
    };

    const blockSettings = <BlockSettingsContainer onClick={toggleSettings} active={active} >
        <div>TEST!</div>
        <ToggleControl
            tag={'test2'}
            initialState={true}
            onChange={( x ) => { console.log( x ); }}
        />
    </BlockSettingsContainer>;

    return <EditorBlockContainer blockName={'TEST'} blockSettings={blockSettings} >
        <div>TESTTESTTEST!DIVTEST</div>
        <Icons.Icons8CloudLightning color={'#11d'} />
    </EditorBlockContainer>;
};

class Main extends React.Component {
    constructor( props ) {
        super( props );
    }
    render () {
        const { children } = this.props;
        return <main>
            {children}
        </main>;
    }
}

let curve = new Bezier( 100, 25, 10, 90, 110, 100, 150, 195 );
const canvas = new Canvas();
canvas.handleInteraction( curve ).onupdate = evt => {
    canvas.reset();
    canvas.draw( curve );
};
canvas.draw( curve );

render( <Main>
    <Clipper />
    <HTMLElementWrapper
        dataElement={canvas.getCanvas()}
    />
</Main>, document.getElementById( 'root' ) );
