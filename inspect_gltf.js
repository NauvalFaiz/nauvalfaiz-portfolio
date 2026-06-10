const fs = require('fs');
const path = require('path');

const glbPath = path.join(__dirname, 'public', 'card.glb');
if (!fs.existsSync(glbPath)) {
    console.error('File not found:', glbPath);
    process.exit(1);
}

const buffer = fs.readFileSync(glbPath);

// Verify header
const magic = buffer.readUInt32LE(0);
if (magic !== 0x46546C67) {
    console.error('Invalid GLB file');
    process.exit(1);
}

const chunkLength = buffer.readUInt32LE(12);
const jsonBuffer = buffer.subarray(20, 20 + chunkLength);
const jsonString = jsonBuffer.toString('utf8');

try {
    const gltf = JSON.parse(jsonString);
    console.log('\n--- GLTF METADATA ---');

    // Map mesh index to bounding box
    const meshBounds = {};
    if (gltf.meshes) {
        gltf.meshes.forEach((mesh, index) => {
            console.log(`Mesh [${index}]: name="${mesh.name}"`);
            mesh.primitives.forEach((primitive, pIndex) => {
                const posAccessorIndex = primitive.attributes.POSITION;
                if (posAccessorIndex !== undefined && gltf.accessors) {
                    const accessor = gltf.accessors[posAccessorIndex];
                    meshBounds[index] = {
                        min: accessor.min,
                        max: accessor.max
                    };
                    console.log(`  Primitive [${pIndex}]: POSITION accessor [${posAccessorIndex}] min=${JSON.stringify(accessor.min)}, max=${JSON.stringify(accessor.max)}`);
                }
            });
        });
    }

    console.log('\n--- NODES WITH MESH BOUNDS ---');
    if (gltf.nodes) {
        gltf.nodes.forEach((node, index) => {
            let boundsInfo = '';
            if (node.mesh !== undefined && meshBounds[node.mesh]) {
                const bounds = meshBounds[node.mesh];
                boundsInfo = ` | meshBounds: min=${JSON.stringify(bounds.min)}, max=${JSON.stringify(bounds.max)}`;
            }
            console.log(`Node [${index}]: name="${node.name}", mesh=${node.mesh}${boundsInfo}`);
        });
    }

} catch (e) {
    console.error('Failed to parse GLTF:', e);
}
