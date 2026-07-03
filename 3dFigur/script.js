// Настройка сцены, камеры и рендерера
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

// Устанавливаем белый фон сцены, как на макете
scene.background = new THREE.Color(0xffffff);

const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({ antialias: true }); // antialias убирает лесенки по краям
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// Создаем геометрию Тетраэдра (цельная 3D пирамида)
const geometry = new THREE.TetrahedronGeometry(1.2, 0);

// Передаем точные градиентные цвета прямо в вершины (Vertex Colors), чтобы они идеально переливались
const colors = [];
const positionAttribute = geometry.getAttribute('position');

// Цвета с картинки: Голубой, Фиолетовый, Розово-Малиновый, Желто-Оранжевый
const palette = [
    new THREE.Color(0x00f0ff), // Яркий Cyan
    new THREE.Color(0xaa00ff), // Насыщенный Фиолетовый
    new THREE.Color(0xff007f), // Розовый неон
    new THREE.Color(0xffaa00)  // Солнечный желтый
];

for (let i = 0; i < positionAttribute.count; i++) {
    // Распределяем цвета по вершинам
    const color = palette[i % palette.length];
    colors.push(color.r, color.g, color.b);
}

geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

// Материал, который поддерживает перелив цветов вершин и выглядит гладко
const material = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.DoubleSide
});

// Собираем финальный меш (фигуру)
const pyramid = new THREE.Mesh(geometry, material);
scene.add(pyramid);

// Функция анимации (вращение во всех направлениях)
function animate() {
    requestAnimationFrame(animate);

    // Вращаем по осям X, Y и Z одновременно с разной скоростью для красивого 3D эффекта
    pyramid.rotation.x += 0.008;
    pyramid.rotation.y += 0.012;
    pyramid.rotation.z += 0.005;

    renderer.render(scene, camera);
}

// Запуск анимации
animate();

// Поддержка адаптивности при изменении размера экрана
window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    
    renderer.setSize(width, height);
});