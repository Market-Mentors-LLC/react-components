import React from 'react';
import { render } from 'react-dom';
import Example from './components/Example';
import { BlockSettingsContainer } from './components/BlockSettingsContainer/index.js';
import * as Icons from './components/Icon/index.js';
import { ToggleControl } from './components/ToggleControl';

render(<div>
    <ToggleControl 
    tag={ 'test' } 
    initialState={true}
    onChange={(x)=>{console.log(x)}}
    />
    <Icons.Icons8CloudLightning color={ '#11d' } />
    <Example />
    <BlockSettingsContainer>
        <div>TEST!</div>
    </BlockSettingsContainer>
</div>, document.getElementById('root'));
