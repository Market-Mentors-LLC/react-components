import React from 'react';
import {
  useState
} from 'react';
import { Bezier } from 'bezier-js';
import { Canvas } from '../../Canvas';
import { HTMLElementWrapper } from '../../utils';
import './styles.module.scss';


export const Clipper = ( props ) => {
  let { } = props;
  const size = 666;

  let curve = new Bezier(
    { x: 0.1 * size, y: .25 * size },
    { x: .30 * size, y: .15 * size },
    { x: .70 * size, y: .35 * size },
    { x: .90 * size, y: .25 * size }
  );
  const [points, setPoints] = useState( [...curve.points] );
  const canvas = new Canvas( size, size );
  canvas.handleInteraction( curve ).onupdate = evt => {
    canvas.reset();

    const m2 = {
      x: evt.offsetX,
      y: evt.offsetY
    };

    const dims = canvas.getDimensions();
    const lineX = {
      p1: {
        x: evt.offsetX,
        y: 0
      },
      p2: {
        x: evt.offsetX,
        y: dims.y
      }
    };
    const lineY = {
      p1: {
        x: 0,
        y: evt.offsetY
      },
      p2: {
        x: dims.x,
        y: evt.offsetY
      }
    };
    let lines = [lineX, lineY];
    let intersections = lines.reduce( ( ints, l ) => [
      ...ints,
      ...curve.lineIntersects( l )
    ], [] );
    const splits = intersections.reduce( ( curves, t ) => {
      let split = curve.split( t );
      return [...curves, split.left, split.right];
    }, [] );
    //intersections = intersections.map( t => curve.split( t ).right.points[0] );
    //canvas.drawIntersections( intersections );
    for ( const s of splits ) {
      canvas.draw( s );
    }
    //canvas.draw( curve );
    canvas.drawAxisAt( m2.x, m2.y );
    setPoints( [...curve.points] );
  };
  canvas.draw( curve );

  const [y2, sety2] = useState( 0 );

  let curve1 = new Bezier(
    { x: 0.1, y: .25 },
    { x: .25, y: .25 },
    { x: .30, y: .25 - .25 * y2 },
    { x: .50, y: .25 }
  );
  let curve2 = new Bezier(
    { x: .50, y: .25 },
    { x: .70, y: .25 + .25 * y2 },
    { x: .75, y: .25 },
    { x: .90, y: .25 }
  );

  let curve3 = new Bezier(
    { x: .90, y: .75 },
    { x: .75, y: .75 },
    { x: .70, y: .75 - .25 * y2 },
    { x: .50, y: .75 }
  );
  let curve4 = new Bezier(
    { x: .50, y: .75 },
    { x: .30, y: .75 + .25 * y2 },
    { x: .25, y: .75 },
    { x: 0.1, y: .75 }
  );


  let p1 = points.map( p => {
    return {
      x: 1 / size * p.x,
      y: 1 / size * p.y
    };
  } );
  let p2 = curve2.points;
  let p3 = curve3.points;
  let p4 = curve4.points;

  /**
   * @TODO write a function to calc the inner bounding box.
   */
  //onChangeOffsetY( Math.max( curve.bbox().y.max, curve2.bbox().y.max ) );

  const svg = <svg
    viewBox="0 0 1 1"
    width={1}
    xmlns="http://www.w3.org/2000/svg"
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      zIndex: -100
    }}
    {...props}
  >
    <clipPath id="clipPath" clipPathUnits="objectBoundingBox">
      <path
        d={`
          M ${p1[0].x} ${p1[0].y} 
          C ${p1[1].x} ${p1[1].y}, ${p1[2].x} ${p1[2].y}, ${p1[3].x} ${p1[3].y} 
          Q 1 0.25, 1 .5
          Q 1 0.75, 0.9 0.75
          C ${p3[1].x} ${p3[1].y}, ${p3[2].x} ${p3[2].y}, ${p3[3].x} ${p3[3].y} 
          S ${p4[2].x} ${p4[2].y}, ${p4[3].x} ${p4[3].y}
          Q 0 0.75, 0 0.5
          Q 0 0.25, ${p1[0].x} ${p1[0].y}
        `}
      />
    </clipPath>
  </svg>;

  return <div
    style={{
      position: 'relative'
    }}
  >
    {svg}
    <HTMLElementWrapper
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        zIndex: 10
      }}
      dataElement={canvas.getCanvas()}
    />
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        width: `${size}px`,
        height: `${size}px`,
        backgroundImage: 'url("/src/assets/_TJS8581.jpg")',
        backgroundSize: 'cover',
        clipPath: 'url(#clipPath)',
        paddingTop: `${.25 * size}px`,
        paddingBottom: `${.25 * size}px`
      }}
    >
      <span style={{ color: 'white' }}>I can clip anything~!</span>
    </div>
  </div>;
};