import React from 'react';
import {
  useState,
  useLayoutEffect
} from 'react';
import { Bezier } from "bezier-js";
import styles from './styles.module.scss';


export const Clipper = ( props ) => {
  let { } = props;
  const size = 666;

  const [y2, sety2] = useState( 0 );
  const y1 = .25;

  let curve = new Bezier(
    { x: 0.1, y: .25 },
    { x: .25, y: y1 },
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

  let p1 = curve.points;
  let p2 = curve2.points;
  let p3 = curve3.points;
  let p4 = curve4.points;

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
          S ${p2[2].x} ${p2[2].y}, ${p2[3].x} ${p2[3].y}
          Q 1 0.25, 1 .5
          Q 1 0.75, 0.9 0.75
          C ${p3[1].x} ${p3[1].y}, ${p3[2].x} ${p3[2].y}, ${p3[3].x} ${p3[3].y} 
          S ${p4[2].x} ${p4[2].y}, ${p4[3].x} ${p4[3].y}
          Q 0 0.75, 0 0.5
          Q 0 0.25, 0.1 .25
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
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        color: 'white'
      }}
    >
      <label htmlFor="y2">Control Point y2</label>
      <input
        type="range"
        id="y2"
        name="y2"
        min={-1}
        max={1}
        step={.025}
        value={y2}
        onChange={( ev ) => {
          sety2( Number( ev.target.value ) );
        }}
      />
      <span>{y2}</span>
    </div>
  </div>;
};