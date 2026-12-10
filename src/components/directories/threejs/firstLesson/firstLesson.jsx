import { Canvas } from '@react-three/fiber';
import { Plane, OrthographicCamera, DragControls } from '@react-three/drei';
import { Suspense, useRef, useEffect } from 'react';
import { Physics, RigidBody, RapierRigidBody } from "@react-three/rapier";


const sceneSizes = { width: 800, height: 800 };
const rectSizes = { width: 100, height: 100 };
const rectOnePosition = { width: 50, height: 50 }
const rectTwoPosition = { width: -350, height: 350 }

function CalculateLimits(objSizeWidth, objSizeHeight, objPositionWidth, objPositionHeight, sceneWidth, sceneHeight) {
    const w1 = - (objPositionWidth + sceneWidth / 2) + objSizeWidth / 2
    const w2 = w1 + sceneWidth - objSizeWidth;
    const h1 = - (objPositionHeight + sceneHeight / 2) + objSizeHeight / 2
    const h2 = h1 + sceneHeight - objSizeHeight

    return [
        [w1, w2],
        [h1, h2]
    ]
}

export function FirstLessonThreeJS() {

    const rigidBody = useRef(null);

    useEffect(() => {
        if (rigidBody.current) {
            // A one-off "push"
            rigidBody.current.applyImpulse({ x: 0, y: 10, z: 0 }, true);

            // A continuous force
            rigidBody.current.addForce({ x: 0, y: 10, z: 0 }, true);

            // A one-off torque rotation
            rigidBody.current.applyTorqueImpulse({ x: 0, y: 10, z: 0 }, true);

            // A continuous torque
            rigidBody.current.addTorque({ x: 0, y: 10, z: 0 }, true);
        }
    }, []);

    return (
        <Canvas style={{ ...sceneSizes, background: "grey" }}>
            <OrthographicCamera makeDefault position={[0, 0, 1]} />
            <Suspense>
                <Physics gravity={[0, 1, 0]} interpolation={false}>
                    <RigidBody ref={rigidBody}>
                        <DragControls dragLimits={CalculateLimits(rectSizes.width, rectSizes.height, rectOnePosition.width, rectOnePosition.height, sceneSizes.width, sceneSizes.height)}>
                            <Plane args={[rectSizes.width, rectSizes.height]} material-color='red'
                                position={[rectOnePosition.width, rectOnePosition.height, 0]} />
                        </DragControls>
                    </RigidBody>
                    <RigidBody>
                        <DragControls dragLimits={CalculateLimits(rectSizes.width, rectSizes.height, rectTwoPosition.width, rectTwoPosition.height, sceneSizes.width, sceneSizes.height)}>
                            <Plane args={[rectSizes.width, rectSizes.height]} material-color='blue'
                                position={[rectTwoPosition.width, rectTwoPosition.height, 0]} />
                        </DragControls>
                    </RigidBody>
                </Physics>
            </Suspense>
        </Canvas>
    )
}
