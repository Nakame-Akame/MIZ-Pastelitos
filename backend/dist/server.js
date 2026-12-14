"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
const allowedOrigin = process.env.FRONTEND_URL || "http://localhost:5173";
const products = [
    {
        id: 1,
        name: "Galleta Choco Pistacho",
        description: "Galleta de chocolate con pistacho.",
        price: 5,
        image: "/images/products/galleta-choco-pistacho.png",
        category: "Galletas",
        featured: true,
        available: true,
    },
    {
        id: 2,
        name: "Galleta Chips",
        description: "Galleta con chips de chocolate.",
        price: 5,
        image: "/images/products/galleta-chips.png",
        category: "Galletas",
        featured: false,
        available: true,
    },
    {
        id: 3,
        name: "Galleta Red Velvet",
        description: "Galleta red velvet con crema.",
        price: 5,
        image: "/images/products/galleta-red-velvet.png",
        category: "Galletas",
        featured: false,
        available: true,
    },
    {
        id: 4,
        name: "Mini galletas",
        description: "Caja surtida de mini galletas.",
        price: 5,
        image: "/images/products/mini-galletas.png",
        category: "Galletas",
        featured: false,
        available: true,
    },
    {
        id: 5,
        name: "Rollo de canela Oreo",
        description: "Rollo de canela cubierto con Oreo.",
        price: 8,
        image: "/images/products/rollo-oreo.png",
        category: "Rollos de canela",
        featured: true,
        available: true,
    },
    {
        id: 6,
        name: "Rollo de canela Arándanos",
        description: "Rollo de canela con arándanos.",
        price: 8,
        image: "/images/products/rollo-arandanos.png",
        category: "Rollos de canela",
        featured: false,
        available: true,
    },
    {
        id: 7,
        name: "Rollo de canela Pistacho con arándanos",
        description: "Rollo de canela con pistacho y arándanos.",
        price: 8,
        image: "/images/products/rollo-pistacho-arandanos.png",
        category: "Rollos de canela",
        featured: false,
        available: true,
    },
    {
        id: 8,
        name: "Rollo de canela Nutella",
        description: "Rollo de canela cubierto con Nutella.",
        price: 8,
        image: "/images/products/rollo-nutella.png",
        category: "Rollos de canela",
        featured: false,
        available: true,
    },
    {
        id: 9,
        name: "Queque fit",
        description: "Queque de avena, frutos secos y estevia.",
        price: 7,
        image: "/images/products/queque-fit.png",
        category: "Queque fit",
        featured: true,
        available: true,
    },
    {
        id: 10,
        name: "Cuchareable Choco Pistacho",
        description: "Cuchareable clásico de chocolate y pistacho.",
        price: 8,
        image: "/images/products/cuchareable-choco-pistacho.png",
        category: "Cuchareables clásicos",
        featured: false,
        available: true,
    },
    {
        id: 11,
        name: "Cuchareable Chocolate",
        description: "Cuchareable clásico de chocolate.",
        price: 8,
        image: "/images/products/cuchareable-chocolate.png",
        category: "Cuchareables clásicos",
        featured: false,
        available: true,
    },
    {
        id: 12,
        name: "Cuchareable Choco Lúcuma",
        description: "Cuchareable clásico de chocolate y lúcuma.",
        price: 8,
        image: "/images/products/cuchareable-choco-lucuma.png",
        category: "Cuchareables clásicos",
        featured: false,
        available: true,
    },
    {
        id: 13,
        name: "Cuchareable 3 leches",
        description: "Cuchareable clásico de tres leches.",
        price: 8,
        image: "/images/products/cuchareable-3-leches.png",
        category: "Cuchareables clásicos",
        featured: false,
        available: true,
    },
    {
        id: 14,
        name: "Cuchareable Pecanas",
        description: "Cuchareable especial con pecanas.",
        price: 10,
        image: "/images/products/cuchareable-pecanas.png",
        category: "Cuchareables especiales",
        featured: false,
        available: true,
    },
    {
        id: 15,
        name: "Cuchareable Sublime",
        description: "Cuchareable especial Sublime.",
        price: 10,
        image: "/images/products/cuchareable-sublime.png",
        category: "Cuchareables especiales",
        featured: false,
        available: true,
    },
    {
        id: 16,
        name: "Tiramisú de arándanos",
        description: "Cuchareable especial de tiramisú de arándanos.",
        price: 10,
        image: "/images/products/tiramisu-arandanos.png",
        category: "Cuchareables especiales",
        featured: false,
        available: true,
    },
    {
        id: 17,
        name: "Tiramisú de mango",
        description: "Cuchareable especial de tiramisú de mango.",
        price: 10,
        image: "/images/products/tiramisu-mango.png",
        category: "Cuchareables especiales",
        featured: false,
        available: true,
    },
    {
        id: 18,
        name: "Tiramisú de café",
        description: "Cuchareable especial de tiramisú de café.",
        price: 10,
        image: "/images/products/tiramisu-cafe.png",
        category: "Cuchareables especiales",
        featured: false,
        available: true,
    },
    {
        id: 19,
        name: "Dúo Pistacho / Lúcuma",
        description: "Cuchareable dúo de pistacho y lúcuma.",
        price: 10,
        image: "/images/products/duo-pistacho-lucuma.png",
        category: "Dúos",
        featured: false,
        available: true,
    },
    {
        id: 20,
        name: "Dúo Choco / Pistacho",
        description: "Cuchareable dúo de chocolate y pistacho.",
        price: 10,
        image: "/images/products/duo-choco-pistacho.png",
        category: "Dúos",
        featured: false,
        available: true,
    },
    {
        id: 21,
        name: "Dúo Choco / Lúcuma",
        description: "Cuchareable dúo de chocolate y lúcuma.",
        price: 10,
        image: "/images/products/duo-choco-lucuma.png",
        category: "Dúos",
        featured: false,
        available: true,
    },
];
app.use((0, cors_1.default)({
    origin: allowedOrigin,
}));
app.use(express_1.default.json());
const inventory = new Map(products.map((product) => [product.id, 100]));
let orderSequence = 1;
app.get("/api", (_req, res) => {
    res.json({
        message: "API de MIZ Pastelitos funcionando",
    });
});
app.listen(PORT, () => {
    console.log(`MIZ Pastelitos API ejecutándose en http://localhost:${PORT}`);
});
app.get("/api/products", (_req, res) => {
    res.json(products);
});
app.get("/api/storefront/products", (_req, res) => {
    res.json({
        ok: true,
        data: products.map((product) => ({
            ...product,
            available: product.available && (inventory.get(product.id) ?? 0) > 0,
        })),
    });
});
app.post("/api/storefront/orders", (req, res) => {
    const requestBody = req.body;
    if (typeof requestBody !== "object" ||
        requestBody === null ||
        Array.isArray(requestBody)) {
        res.status(400).json({ error: "El pedido no es válido." });
        return;
    }
    const body = requestBody;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const deliveryMethod = body.deliveryMethod;
    const address = typeof body.address === "string" ? body.address.trim() : "";
    if (name.length < 2) {
        res.status(400).json({ error: "Escribe tu nombre completo." });
        return;
    }
    if (phone.length < 7) {
        res.status(400).json({ error: "Ingresa un teléfono válido." });
        return;
    }
    if (deliveryMethod !== "delivery" && deliveryMethod !== "pickup") {
        res.status(400).json({ error: "Selecciona un método de entrega válido." });
        return;
    }
    if (deliveryMethod === "delivery" && address.length === 0) {
        res.status(400).json({ error: "Indica una dirección de entrega." });
        return;
    }
    if (!Array.isArray(body.items) || body.items.length === 0) {
        res.status(400).json({ error: "El carrito está vacío." });
        return;
    }
    const quantities = new Map();
    for (const rawItem of body.items) {
        if (typeof rawItem !== "object" || rawItem === null) {
            res.status(400).json({ error: "Hay un producto inválido en el carrito." });
            return;
        }
        const item = rawItem;
        if (!Number.isInteger(item.productId) || !Number.isInteger(item.quantity)) {
            res.status(400).json({ error: "Hay un producto inválido en el carrito." });
            return;
        }
        const productId = item.productId;
        const quantity = item.quantity;
        if (productId <= 0 || quantity <= 0) {
            res.status(400).json({ error: "Hay una cantidad inválida en el carrito." });
            return;
        }
        quantities.set(productId, (quantities.get(productId) ?? 0) + quantity);
    }
    let totalCents = 0;
    for (const [productId, quantity] of quantities) {
        const product = products.find((candidate) => candidate.id === productId);
        if (!product || !product.available) {
            res.status(404).json({ error: "Uno de los productos ya no está disponible." });
            return;
        }
        const stock = inventory.get(productId) ?? 0;
        if (stock < quantity) {
            res.status(409).json({ error: `Stock insuficiente para ${product.name}.` });
            return;
        }
        totalCents += Math.round(product.price * 100) * quantity;
    }
    if (!Number.isFinite(body.expectedTotal) || typeof body.expectedTotal !== "number") {
        res.status(400).json({ error: "El total del pedido no es válido." });
        return;
    }
    if (Math.round(body.expectedTotal * 100) !== totalCents) {
        res.status(409).json({ error: "El total del pedido cambió. Actualiza el carrito e inténtalo nuevamente." });
        return;
    }
    for (const [productId, quantity] of quantities) {
        inventory.set(productId, (inventory.get(productId) ?? 0) - quantity);
    }
    const numero = `MIZ-${String(orderSequence).padStart(6, "0")}`;
    orderSequence += 1;
    res.status(201).json({
        ok: true,
        numero,
        total: totalCents / 100,
    });
});
