// 3D Scene Management with Three.js

class ThreeEnvironment {
    constructor() {
        this.canvas = document.getElementById('canvas3d');
        this.enabled = typeof THREE !== 'undefined';

        if (!this.enabled || !this.canvas) {
            console.warn('Three.js is not loaded or canvas missing.');
            return;
        }

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.petals = [];
        
        // Determine petal count based on device
        this.petalCount = this.getOptimalPetalCount();

        // Parallax variables
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetX = 0;
        this.targetY = 0;
        this.windowHalfX = window.innerWidth / 2;
        this.windowHalfY = window.innerHeight / 2;

        this.init();
        this.animate = this.animate.bind(this);
        requestAnimationFrame(this.animate);

        // Event listeners
        window.addEventListener('resize', this.onWindowResize.bind(this));
        document.addEventListener('mousemove', this.onDocumentMouseMove.bind(this));
        document.addEventListener('touchmove', this.onDocumentMouseMove.bind(this));
    }

    getOptimalPetalCount() {
        if (window.innerWidth < 768) return 50;
        if (window.innerWidth < 1024) return 100;
        return 150;
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.background = null;

        // Camera setup
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.z = 100;

        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.canvas.parentElement.replaceChild(this.renderer.domElement, this.canvas);

        // Create Petals
        const geometry = new THREE.PlaneGeometry(4, 4);
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 64;
        const ctx = canvas.getContext('2d');
        
        // Draw a simple petal shape
        ctx.fillStyle = '#FFB6D9';
        ctx.beginPath();
        ctx.ellipse(32, 32, 20, 30, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        
        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: 0.8
        });

        for (let i = 0; i < this.petalCount; i++) {
            const mesh = new THREE.Mesh(geometry, material.clone());

            mesh.position.x = Math.random() * 400 - 200;
            mesh.position.y = Math.random() * 400 - 200;
            mesh.position.z = Math.random() * 400 - 200;

            mesh.rotation.x = Math.random() * 2 * Math.PI;
            mesh.rotation.y = Math.random() * 2 * Math.PI;
            mesh.rotation.z = Math.random() * 2 * Math.PI;

            mesh.userData = {
                speedX: (Math.random() - 0.5) * 0.3,
                speedY: -(Math.random() * 0.3 + 0.1),
                speedZ: (Math.random() - 0.5) * 0.3,
                rotSpeedX: (Math.random() - 0.5) * 0.03,
                rotSpeedY: (Math.random() - 0.5) * 0.03,
                rotSpeedZ: (Math.random() - 0.5) * 0.03,
                initialY: mesh.position.y
            };

            const scale = Math.random() * 1.5 + 0.5;
            mesh.scale.set(scale, scale, scale);

            this.scene.add(mesh);
            this.petals.push(mesh);
        }
    }

    onWindowResize() {
        this.windowHalfX = window.innerWidth / 2;
        this.windowHalfY = window.innerHeight / 2;

        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    onDocumentMouseMove(event) {
        if (event.touches) {
            this.mouseX = (event.touches[0].clientX - this.windowHalfX) * 0.05;
            this.targetY = (event.touches[0].clientY - this.windowHalfY) * 0.05;
        } else {
            this.mouseX = (event.clientX - this.windowHalfX) * 0.05;
            this.targetY = (event.clientY - this.windowHalfY) * 0.05;
        }
    }

    animate() {
        requestAnimationFrame(this.animate);
        this.render();
    }

    render() {
        if (!this.scene) return;

        this.targetX = this.mouseX * 0.5;
        this.camera.position.x += (this.targetX - this.camera.position.x) * 0.05;
        this.camera.position.y += (-this.targetY - this.camera.position.y) * 0.05;
        this.camera.lookAt(this.scene.position);

        for (let i = 0; i < this.petals.length; i++) {
            const petal = this.petals[i];

            petal.position.x += petal.userData.speedX;
            petal.position.y += petal.userData.speedY;
            petal.position.z += petal.userData.speedZ;

            petal.rotation.x += petal.userData.rotSpeedX;
            petal.rotation.y += petal.userData.rotSpeedY;
            petal.rotation.z += petal.userData.rotSpeedZ;

            if (petal.position.y < -200) {
                petal.position.y = 200;
                petal.position.x = Math.random() * 400 - 200;
            }
        }

        this.renderer.render(this.scene, this.camera);
    }
}
