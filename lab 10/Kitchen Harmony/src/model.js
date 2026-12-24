export const categories = ['Завтраки', 'Салаты', 'Горячее', 'Десерты', 'Напитки', 'Закуски'];

export function normalize(text) {
    return text.toLowerCase().trim().replaceAll('ё', 'е').replace(/\s+/g, ' ');
}

export function matchRecipes(recipes, selected, category, exact, fast) {
    const have = new Set(selected.map(normalize));
    const matches = [];
    for (const recipe of recipes) {
        if (category && recipe.category !== category) continue;
        const names = recipe.ingredients.map(pair => pair[0]);
        const missing = names.filter(name => !have.has(normalize(name)));
        const count = names.length - missing.length;
        if (have.size && (!count || (exact && missing.length))) continue;
        matches.push({ recipe, count, missing });
    }
    return matches.sort((a, b) => {
        if (fast) return a.recipe.minutes - b.recipe.minutes;
        if (!have.size) return 0;
        return a.missing.length - b.missing.length || b.count - a.count;
    });
}

export function read(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem('pinch.' + key)) ?? fallback;
    } catch {
        return fallback;
    }
}

export function save(key, value) {
    try {
        localStorage.setItem('pinch.' + key, JSON.stringify(value));
        return true;
    } catch {
        return false;
    }
}

export async function passwordHash(password, salt) {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({
        name: 'PBKDF2', salt: enc.encode(salt), iterations: 600000, hash: 'SHA-256'
    }, key, 256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
}

export const demo = {
    id: 'admin', name: 'Администратор', email: 'admin@pinch.test',
    role: 'admin', favorites: [], salt: 'pinch-demo-local-admin',
    hash: 'US+LKle9rMh+LVr30NqFk38/zO3QQE2Kh8POhg7/EUI='
};
