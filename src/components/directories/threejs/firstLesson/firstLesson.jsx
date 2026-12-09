import {Canvas} from '@react-three/fiber';
import {Plane, OrthographicCamera, DragControls} from '@react-three/drei';
import {useRef} from 'react';

const sceneSizes = {width: 800, height: 800};
const rectSizes = {width: 100, height: 100};
const rectOnePosition = {width: -300, height: -300}
const rectTwoPosition = {width: -350, height: 350}

export function FirstLessonThreeJS() {
    const rectOne = useRef();
    const rectTwo = useRef();
    const w1 = ((Math.abs(rectOnePosition.width) * 2) + rectSizes.width) - sceneSizes.width;
    const w2 = Math.abs(rectOnePosition.width) * 2;

    return (
        <div>
            <div>{w1}</div>
            <div>{w2}</div>
            <Canvas style={{...sceneSizes, background: "grey"}}>

                <OrthographicCamera makeDefault position={[0, 0, 1]}/>
                <DragControls ref={rectOne} dragLimits={[
                    [w1, w2],
                    [-700, 0]
                ]}>
                    <Plane args={[rectSizes.width, rectSizes.height]} material-color='red'
                           position={[rectOnePosition.height, rectOnePosition.height, 0]}/>
                </DragControls>
                <DragControls ref={rectTwo} dragLimits={[
                    [w1, w2],
                    [-700, 0]
                ]}>
                    <Plane args={[rectSizes.width, rectSizes.height]} material-color='blue'
                           position={[rectTwoPosition.width, rectTwoPosition.height, 0]}/>
                </DragControls>
            </Canvas>
        </div>
    )
}
