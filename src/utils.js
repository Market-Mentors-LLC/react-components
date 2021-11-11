import React from "react";
import { findDOMNode } from "react-dom";

export function find ( qs ) {
    return Array.from( document.querySelectorAll( qs ) );
}

export class HTMLElementWrapper extends React.Component {
    componentDidMount () {
        const container = findDOMNode( this );
        container.appendChild( this.props.dataElement );
    }

    render () {
        return <div {...this.props} />;
    }
}