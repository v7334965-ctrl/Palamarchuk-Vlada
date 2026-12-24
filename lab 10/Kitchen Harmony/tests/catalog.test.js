import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { matchRecipes } from '../src/model.js';

const recipes = JSON.parse(readFileSync(new URL('../src/recipes.json', import.meta.url), 'utf8')).filter(recipe => !recipe.winter);
const cocoa = ['Молоко', 'Какао', 'Сахар', 'Маршмеллоу'];

test('Без фильтров сохраняется порядок каталога', () => {
    const list = matchRecipes(recipes, []);
    assert.deepEqual(list.map(item => item.recipe), recipes);
});

test('Для молока и яиц сначала идут рецепты с тремя недостающими продуктами', () => {
    const list = matchRecipes(recipes, ['Молоко', 'Яйца']);
    assert.deepEqual(list.map(item => item.missing.length), [3, 3, 4, 4, 5, 6]);
    assert.deepEqual(list[0].missing, ['Какао', 'Сахар', 'Маршмеллоу']);
});

test('При полном совпадении дополнительный продукт не мешает приготовить какао', () => {
    const list = matchRecipes(recipes, [...cocoa, 'Яблоки'], '', true);
    assert.deepEqual(list.map(item => item.recipe.id), ['cocoa']);
});

test('Один продукт не позволяет приготовить целое блюдо из каталога', () => {
    assert.equal(matchRecipes(recipes, ['Яйца'], '', true).length, 0);
});

test('Регистр, пробелы, повторный выбор и буква ё не меняют результат', () => {
    const expected = matchRecipes(recipes, ['Мёд', 'Сливочное масло']);
    assert.deepEqual(matchRecipes(recipes, [' МЕД ', 'мёд', 'сливочное  масло']), expected);
});

test('Фильтр по категории и сортировка по времени работают вместе', () => {
    const list = matchRecipes(recipes, ['Молоко', 'Яйца'], 'Завтраки', false, true);
    assert.deepEqual(list.map(item => item.recipe.minutes), [15, 15, 20, 25]);
    assert(list.every(item => item.recipe.category === 'Завтраки'));
});
